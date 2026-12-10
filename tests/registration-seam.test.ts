import { describe, expect, it } from 'vitest';
import {
  ALLOWED_CV_TYPES,
  ALLOWED_IMAGE_TYPES,
  APPLICANT_DIVISIONS,
  COHORT_YEARS,
  DuplicateApplicantError,
  MAX_UPLOAD_BYTES,
  resolveSheetTabName,
  submitRegistration,
  validateRegistrationSubmission,
  type RegistrationGateway,
  type RegistrationReceipt,
  type UploadedAttachment,
  type ValidatedRegistration,
} from '@/lib/registration';

const sampleImage = (name = 'ktm.jpg', size = 1024): UploadedAttachment => ({
  name,
  type: 'image/jpeg',
  size,
  bytes: new Uint8Array([1, 2, 3]),
});

const sampleCv = (
  name = 'cv_Budi Santoso.pdf',
  size = 2048,
): UploadedAttachment => ({
  name,
  type: 'application/pdf',
  size,
  bytes: new Uint8Array([37, 80, 68, 70]),
});

const baseInput = () => ({
  fullName: 'Budi Santoso',
  nim: '2311102001',
  cohort: '2023',
  email: 'budi.santoso@student.telkomuniversity.ac.id',
  instagramHandle: 'budi.if',
  ktmFile: sampleImage('ktm.jpg'),
  igProofFile: sampleImage('follow-ig.png'),
  turnstileToken: 'cf-turnstile-ok',
});

function createFakeGateway(): RegistrationGateway & {
  records: ValidatedRegistration[];
} {
  const records: ValidatedRegistration[] = [];
  return {
    records,
    async submit(input): Promise<RegistrationReceipt> {
      const dup = records.some(
        (r) =>
          r.mode === input.mode &&
          (r.nim === input.nim || r.email === input.email),
      );
      if (dup) {
        throw new DuplicateApplicantError();
      }
      records.push(input);
      return {
        referenceId: `VSC-${records.length}`,
        tabName: resolveSheetTabName(input.mode),
        status: 'Pending',
      };
    },
  };
}

describe('AC-CP-REG-01 & AC-CP-REG-02: Dual-mode registration validation & RegistrationGateway seam', () => {
  it('AC-CP-REG-01: validates peserta mode with @student.telkomuniversity.ac.id, NIM digits, and single initial Path', () => {
    expect(COHORT_YEARS).toEqual(['2022', '2023', '2024', '2025', '2026']);
    expect(APPLICANT_DIVISIONS).toContain('administrasi');
    expect(ALLOWED_IMAGE_TYPES).toContain('image/webp');
    expect(ALLOWED_CV_TYPES).toEqual(['application/pdf']);
    const valid = validateRegistrationSubmission({
      ...baseInput(),
      mode: 'peserta',
      preferredPath: 'web-development',
    });
    expect(valid.ok).toBe(true);
    if (valid.ok) {
      expect(valid.data.instagramHandle).toBe('@budi.if');
    }

    const badEmail = validateRegistrationSubmission({
      ...baseInput(),
      mode: 'peserta',
      preferredPath: 'ai',
      email: 'budi@gmail.com',
    });
    expect(badEmail.ok).toBe(false);
    if (!badEmail.ok) {
      expect(badEmail.fieldErrors['email']).toContain(
        '@student.telkomuniversity.ac.id',
      );
    }

    const badNim = validateRegistrationSubmission({
      ...baseInput(),
      mode: 'peserta',
      preferredPath: 'ai',
      nim: 'ABC123',
    });
    expect(badNim.ok).toBe(false);
    if (!badNim.ok) {
      expect(badNim.fieldErrors['nim']).toContain('8–15');
    }

    const oversizedKtm = validateRegistrationSubmission({
      ...baseInput(),
      mode: 'peserta',
      preferredPath: 'ui-ux',
      ktmFile: sampleImage('ktm.jpg', MAX_UPLOAD_BYTES + 1),
    });
    expect(oversizedKtm.ok).toBe(false);
    if (!oversizedKtm.ok) {
      expect(oversizedKtm.fieldErrors['ktmFile']).toContain('2 MB');
    }
  });

  it('AC-CP-REG-01: validates pengurus mode requiring division, motivation, cv_<nama lengkap>.pdf, and optional portfolio', () => {
    const valid = validateRegistrationSubmission({
      ...baseInput(),
      mode: 'pengurus',
      division: 'web-development',
      motivation: 'Ingin membantu merancang kurikulum Web Dev di Visco.',
      cvFile: sampleCv('cv_Budi Santoso.pdf'),
      portfolioUrl: 'https://github.com/budi-if',
    });
    expect(valid.ok).toBe(true);

    const badCvName = validateRegistrationSubmission({
      ...baseInput(),
      mode: 'pengurus',
      division: 'ai',
      motivation: 'Ingin berkontribusi di divisi Applied AI.',
      cvFile: sampleCv('resume-final.pdf'),
    });
    expect(badCvName.ok).toBe(false);
    if (!badCvName.ok) {
      expect(badCvName.fieldErrors['cvFile']).toContain('cv_nama lengkap.pdf');
    }

    const closed = validateRegistrationSubmission({
      ...baseInput(),
      mode: 'closed',
    });
    expect(closed.ok).toBe(false);
  });

  it('AC-CP-REG-02: routes submissions via RegistrationGateway to separated Sheet tabs with Pending status and blocks duplicates', async () => {
    const gw = createFakeGateway();

    const first = await submitRegistration(
      { ...baseInput(), mode: 'peserta', preferredPath: 'mobile-development' },
      gw,
    );
    expect(first).toEqual({
      ok: true,
      receipt: {
        referenceId: 'VSC-1',
        tabName: 'Pendaftar Peserta',
        status: 'Pending',
      },
    });

    const duplicate = await submitRegistration(
      { ...baseInput(), mode: 'peserta', preferredPath: 'ai' },
      gw,
    );
    expect(duplicate.ok).toBe(false);
    if (!duplicate.ok) {
      expect(duplicate.message).toContain('sudah terdaftar');
    }

    const pengurus = await submitRegistration(
      {
        ...baseInput(),
        mode: 'pengurus',
        division: 'media-creative',
        motivation: 'Siap mengelola dokumentasi dan desain Visco.',
        cvFile: sampleCv('cv_Budi Santoso.pdf'),
      },
      gw,
    );
    expect(pengurus).toEqual({
      ok: true,
      receipt: {
        referenceId: 'VSC-2',
        tabName: 'Pendaftar Pengurus',
        status: 'Pending',
      },
    });
  });
});
