import { z } from 'astro/zod';
import { PATH_SLUGS } from '@/lib/paths-content';
import type { RecruitmentMode } from '@/lib/site-content';

export const COHORT_YEARS = ['2022', '2023', '2024', '2025', '2026'] as const;
export const APPLICANT_DIVISIONS = [
  'ui-ux',
  'web-development',
  'mobile-development',
  'ai',
  'partnership',
  'media-creative',
  'funding',
  'administrasi',
] as const;

export const MAX_UPLOAD_BYTES = 2 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;
export const ALLOWED_CV_TYPES = ['application/pdf'] as const;

export interface UploadedAttachment {
  readonly name: string;
  readonly type: string;
  readonly size: number;
  readonly bytes: Uint8Array;
}

const attachmentSchema = (allowedTypes: readonly string[], label: string) =>
  z.object({
    name: z.string().trim().min(1, `${label} wajib dipilih`),
    type: z.string().refine((t) => allowedTypes.includes(t), {
      message: `Format ${label} tidak didukung`,
    }),
    size: z
      .number()
      .int()
      .positive(`${label} tidak boleh kosong`)
      .max(MAX_UPLOAD_BYTES, `Ukuran ${label} maksimal 2 MB`),
    bytes: z.instanceof(Uint8Array),
  });

const baseIdentitySchema = z.object({
  fullName: z.string().trim().min(2, 'Nama lengkap minimal 2 huruf').max(120),
  nim: z
    .string()
    .trim()
    .regex(/^\d{8,15}$/, 'NIM harus berupa 8–15 digit angka'),
  cohort: z.enum(COHORT_YEARS, { message: 'Pilih angkatan yang valid' }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .regex(
      /^[a-z0-9._%+-]+@student\.telkomuniversity\.ac\.id$/,
      'Gunakan email @student.telkomuniversity.ac.id',
    ),
  instagramHandle: z
    .string()
    .trim()
    .transform((v) => (v.startsWith('@') ? v.slice(1) : v))
    .refine((v) => /^[a-zA-Z0-9._]{1,30}$/.test(v), {
      message: 'Username Instagram tidak valid',
    })
    .transform((v) => `@${v}`),
  ktmFile: attachmentSchema(ALLOWED_IMAGE_TYPES, 'Foto KTM'),
  igProofFile: attachmentSchema(ALLOWED_IMAGE_TYPES, 'Bukti follow IG'),
  turnstileToken: z
    .string()
    .trim()
    .min(1, 'Verifikasi keamanan Turnstile wajib diselesaikan'),
});

const pesertaSchema = baseIdentitySchema.extend({
  mode: z.literal('peserta'),
  preferredPath: z.enum(PATH_SLUGS, {
    message: 'Pilih satu minat awal Path',
  }),
});

const pengurusSchema = baseIdentitySchema.extend({
  mode: z.literal('pengurus'),
  division: z.enum(APPLICANT_DIVISIONS, {
    message: 'Pilih divisi yang dilamar',
  }),
  motivation: z
    .string()
    .trim()
    .min(10, 'Motivasi minimal 10 huruf')
    .max(300, 'Motivasi maksimal 300 huruf'),
  portfolioUrl: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined))
    .refine((v) => !v || /^https?:\/\/.+/.test(v), {
      message: 'Link portofolio harus diawali http:// atau https://',
    }),
  cvFile: attachmentSchema(ALLOWED_CV_TYPES, 'CV').refine(
    (f) => /^cv_[^/\\]+\.pdf$/i.test(f.name.trim()),
    { message: 'Nama file CV wajib berformat cv_nama lengkap.pdf' },
  ),
});

export type ValidatedRegistration =
  z.infer<typeof pesertaSchema> | z.infer<typeof pengurusSchema>;

export interface RegistrationReceipt {
  readonly referenceId: string;
  readonly tabName: 'Pendaftar Peserta' | 'Pendaftar Pengurus';
  readonly status: 'Pending';
}

export interface RegistrationGateway {
  submit(input: ValidatedRegistration): Promise<RegistrationReceipt>;
}

export class DuplicateApplicantError extends Error {
  constructor(message = 'NIM atau email ini sudah terdaftar.') {
    super(message);
    this.name = 'DuplicateApplicantError';
  }
}

export type ValidationOutcome =
  | { readonly ok: true; readonly data: ValidatedRegistration }
  | { readonly ok: false; readonly fieldErrors: Record<string, string> };

export function resolveSheetTabName(
  mode: Exclude<RecruitmentMode, 'closed'>,
): RegistrationReceipt['tabName'] {
  return mode === 'peserta' ? 'Pendaftar Peserta' : 'Pendaftar Pengurus';
}

export function validateRegistrationSubmission(
  raw: Record<string, unknown>,
): ValidationOutcome {
  const mode = raw['mode'];
  if (mode !== 'peserta' && mode !== 'pengurus') {
    return {
      ok: false,
      fieldErrors: { mode: 'Pendaftaran sedang ditutup.' },
    };
  }
  const schema = mode === 'peserta' ? pesertaSchema : pengurusSchema;
  const result = schema.safeParse(raw);
  if (result.success) {
    return { ok: true, data: result.data };
  }
  const fieldErrors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return { ok: false, fieldErrors };
}

export async function submitRegistration(
  raw: Record<string, unknown>,
  gateway: RegistrationGateway,
): Promise<
  | { readonly ok: true; readonly receipt: RegistrationReceipt }
  | {
      readonly ok: false;
      readonly fieldErrors?: Record<string, string>;
      readonly message: string;
    }
> {
  const validated = validateRegistrationSubmission(raw);
  if (!validated.ok) {
    return {
      ok: false,
      fieldErrors: validated.fieldErrors,
      message: 'Periksa kembali isian formulir yang ditandai.',
    };
  }
  try {
    const receipt = await gateway.submit(validated.data);
    return { ok: true, receipt };
  } catch (err) {
    if (err instanceof DuplicateApplicantError) {
      return { ok: false, message: err.message };
    }
    throw err;
  }
}
