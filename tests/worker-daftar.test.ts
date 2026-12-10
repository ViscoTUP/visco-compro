import { describe, expect, it, vi } from 'vitest';
import { createGoogleSheetsGateway } from '@/lib/google-sheets-gateway';
import {
  DuplicateApplicantError,
  type RegistrationGateway,
} from '@/lib/registration';
import {
  handleDaftarRequest,
  type DaftarWorkerEnv,
} from '@/lib/worker-daftar-handler';
import daftarWorker from '@/worker/daftar-worker';

const baseEnv: DaftarWorkerEnv = {
  ASSETS: {
    fetch: vi.fn(async () => new Response('static-ok', { status: 200 })),
  },
  TURNSTILE_SECRET_KEY: 'test-turnstile-secret',
};

function makeFormRequest(extra: Record<string, string | File>): Request {
  const fd = new FormData();
  fd.set('mode', 'peserta');
  fd.set('fullName', 'Budi Santoso');
  fd.set('nim', '2311102001');
  fd.set('cohort', '2023');
  fd.set('email', 'budi@student.telkomuniversity.ac.id');
  fd.set('instagramHandle', 'budi.if');
  fd.set('preferredPath', 'web-development');
  fd.set('cf-turnstile-response', 'tok-ok');
  fd.set(
    'ktmFile',
    new File([new Uint8Array([1, 2])], 'ktm.jpg', { type: 'image/jpeg' }),
  );
  fd.set(
    'igProofFile',
    new File([new Uint8Array([3, 4])], 'ig.png', { type: 'image/png' }),
  );
  for (const [k, v] of Object.entries(extra)) fd.set(k, v);
  return new Request('https://visco.workers.dev/api/daftar', {
    method: 'POST',
    body: fd,
  });
}

describe('AC-CP-REG-02: Worker POST /api/daftar, Turnstile, and Google Drive/Sheets adapter', () => {
  it('AC-CP-REG-02: delegates non-API requests to static ASSETS binding and rejects bad Turnstile tokens', async () => {
    const assetRes = await daftarWorker.fetch(
      new Request('https://visco.workers.dev/'),
      baseEnv,
    );
    expect(assetRes.status).toBe(200);
    expect(await assetRes.text()).toBe('static-ok');

    const gw: RegistrationGateway = {
      submit: vi.fn(async () => ({
        referenceId: 'VSC-1',
        tabName: 'Pendaftar Peserta' as const,
        status: 'Pending' as const,
      })),
    };
    const badTurnstile = await handleDaftarRequest(
      makeFormRequest({}),
      baseEnv,
      gw,
      { verifyTurnstile: async () => false },
    );
    expect(badTurnstile.status).toBe(403);
    expect(gw.submit).not.toHaveBeenCalled();
  });

  it('AC-CP-REG-02: returns 409 on duplicate NIM/email and 201 on valid submission', async () => {
    const dupGw: RegistrationGateway = {
      submit: async () => {
        throw new DuplicateApplicantError();
      },
    };
    const dupRes = await handleDaftarRequest(
      makeFormRequest({}),
      baseEnv,
      dupGw,
      {
        verifyTurnstile: async () => true,
      },
    );
    expect(dupRes.status).toBe(409);

    const okGw: RegistrationGateway = {
      submit: async () => ({
        referenceId: 'VSC-99',
        tabName: 'Pendaftar Peserta',
        status: 'Pending',
      }),
    };
    const okRes = await handleDaftarRequest(
      makeFormRequest({}),
      baseEnv,
      okGw,
      {
        verifyTurnstile: async () => true,
      },
    );
    expect(okRes.status).toBe(201);
    const body = (await okRes.json()) as {
      ok: boolean;
      receipt: { status: string; tabName: string };
    };
    expect(body.ok).toBe(true);
    expect(body.receipt).toMatchObject({
      tabName: 'Pendaftar Peserta',
      status: 'Pending',
    });
  });

  it('AC-CP-REG-02: generates Google OAuth token, checks duplicates, uploads Drive files, and appends Pending row', async () => {
    const keyPair = await crypto.subtle.generateKey(
      {
        name: 'RSASSA-PKCS1-v1_5',
        modulusLength: 2048,
        publicExponent: new Uint8Array([1, 0, 1]),
        hash: 'SHA-256',
      },
      true,
      ['sign', 'verify'],
    );
    const pkcs8 = new Uint8Array(
      await crypto.subtle.exportKey('pkcs8', keyPair.privateKey),
    );
    let b64 = '';
    for (const byte of pkcs8) b64 += String.fromCharCode(byte);
    const pem = `-----BEGIN PRIVATE KEY-----\n${btoa(b64)}\n-----END PRIVATE KEY-----`;

    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('oauth2.googleapis.com/token')) {
        return new Response(JSON.stringify({ access_token: 'mock-tok' }), {
          status: 200,
        });
      }
      if (url.includes('values/') && !url.includes(':append')) {
        return new Response(JSON.stringify({ values: [['NIM']] }), {
          status: 200,
        });
      }
      if (url.includes('upload/drive/v3/files')) {
        return new Response(
          JSON.stringify({ id: 'drv-1', webViewLink: 'https://drive/file/1' }),
          { status: 200 },
        );
      }
      return new Response(JSON.stringify({ updates: { updatedRows: 1 } }), {
        status: 200,
      });
    });

    const gateway = createGoogleSheetsGateway({
      serviceAccountJson: JSON.stringify({
        client_email: 'bot@visco.iam.gserviceaccount.com',
        private_key: pem,
      }),
      spreadsheetId: 'sheet-123',
      driveFolderId: 'folder-456',
      fetchImpl: fetchMock as unknown as typeof fetch,
    });

    const receipt = await gateway.submit({
      mode: 'pengurus',
      fullName: 'Budi Santoso',
      nim: '2311102001',
      cohort: '2023',
      email: 'budi@student.telkomuniversity.ac.id',
      instagramHandle: '@budi.if',
      division: 'ai',
      motivation: 'Ingin mengembangkan kurikulum Applied AI.',
      portfolioUrl: 'https://github.com/budi',
      ktmFile: {
        name: 'ktm.jpg',
        type: 'image/jpeg',
        size: 3,
        bytes: new Uint8Array([1, 2, 3]),
      },
      igProofFile: {
        name: 'ig.png',
        type: 'image/png',
        size: 3,
        bytes: new Uint8Array([4, 5, 6]),
      },
      cvFile: {
        name: 'cv_Budi Santoso.pdf',
        type: 'application/pdf',
        size: 4,
        bytes: new Uint8Array([37, 80, 68, 70]),
      },
      turnstileToken: 'tok',
    });

    expect(receipt.tabName).toBe('Pendaftar Pengurus');
    expect(receipt.status).toBe('Pending');
    expect(fetchMock).toHaveBeenCalled();
  });
});
