import {
  submitRegistration,
  type RegistrationGateway,
  type UploadedAttachment,
} from '@/lib/registration';

interface WorkerAssetsBinding {
  fetch(request: Request): Promise<Response>;
}

export interface DaftarWorkerEnv {
  readonly ASSETS: WorkerAssetsBinding;
  readonly TURNSTILE_SECRET_KEY?: string;
  readonly GOOGLE_SERVICE_ACCOUNT_JSON?: string;
  readonly GOOGLE_SPREADSHEET_ID?: string;
  readonly GOOGLE_DRIVE_FOLDER_ID?: string;
}

export interface DaftarHandlerDeps {
  readonly verifyTurnstile?: (
    token: string,
    secret: string,
  ) => Promise<boolean>;
  readonly gateway?: RegistrationGateway;
}

function jsonResponse(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

async function readAttachment(
  entry: FormDataEntryValue | null,
): Promise<UploadedAttachment | undefined> {
  if (!(entry instanceof File) || entry.size === 0) return undefined;
  return {
    name: entry.name,
    type: entry.type,
    size: entry.size,
    bytes: new Uint8Array(await entry.arrayBuffer()),
  };
}

async function defaultVerifyTurnstile(
  token: string,
  secret: string,
): Promise<boolean> {
  const res = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    },
  );
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return data.success === true;
}

async function parseFormPayload(
  form: FormData,
): Promise<Record<string, unknown>> {
  const str = (k: string) => {
    const v = form.get(k);
    return typeof v === 'string' ? v : '';
  };
  return {
    mode: str('mode'),
    fullName: str('fullName'),
    nim: str('nim'),
    cohort: str('cohort'),
    email: str('email'),
    instagramHandle: str('instagramHandle'),
    preferredPath: str('preferredPath'),
    division: str('division'),
    motivation: str('motivation'),
    portfolioUrl: str('portfolioUrl'),
    turnstileToken: str('cf-turnstile-response') || str('turnstileToken'),
    ktmFile: await readAttachment(form.get('ktmFile')),
    igProofFile: await readAttachment(form.get('igProofFile')),
    cvFile: await readAttachment(form.get('cvFile')),
  };
}

async function verifyRequestTurnstile(
  raw: Record<string, unknown>,
  secret: string,
  deps: DaftarHandlerDeps,
): Promise<boolean> {
  const token = String(raw['turnstileToken'] ?? '');
  if (!token) return false;
  const verifyFn = deps.verifyTurnstile ?? defaultVerifyTurnstile;
  return verifyFn(token, secret);
}

export async function handleDaftarRequest(
  request: Request,
  env: DaftarWorkerEnv,
  gateway: RegistrationGateway,
  deps: DaftarHandlerDeps = {},
): Promise<Response> {
  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, message: 'Method Not Allowed' }, 405);
  }
  const secret = env.TURNSTILE_SECRET_KEY ?? '';
  if (!secret) {
    return jsonResponse(
      { ok: false, message: 'Konfigurasi server pendaftaran belum lengkap.' },
      500,
    );
  }
  const raw = await parseFormPayload(await request.formData());
  if (!(await verifyRequestTurnstile(raw, secret, deps))) {
    return jsonResponse(
      { ok: false, message: 'Verifikasi Turnstile gagal. Silakan muat ulang.' },
      403,
    );
  }
  const outcome = await submitRegistration(raw, deps.gateway ?? gateway);
  if (!outcome.ok) {
    return jsonResponse(outcome, outcome.fieldErrors ? 400 : 409);
  }
  return jsonResponse({ ok: true, receipt: outcome.receipt }, 201);
}
