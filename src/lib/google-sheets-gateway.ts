import {
  DuplicateApplicantError,
  resolveSheetTabName,
  type RegistrationGateway,
  type RegistrationReceipt,
  type UploadedAttachment,
  type ValidatedRegistration,
} from '@/lib/registration';

export interface GoogleSheetsConfig {
  readonly serviceAccountJson: string;
  readonly spreadsheetId: string;
  readonly driveFolderId: string;
  readonly fetchImpl?: typeof fetch;
}

interface ServiceAccountCreds {
  readonly client_email: string;
  readonly private_key: string;
}

function base64UrlEncode(data: Uint8Array | string): string {
  const bytes =
    typeof data === 'string' ? new TextEncoder().encode(data) : data;
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function pemToArrayBuffer(pem: string): ArrayBuffer {
  const body = pem
    .replace(/-----BEGIN PRIVATE KEY-----/g, '')
    .replace(/-----END PRIVATE KEY-----/g, '')
    .replace(/\s+/g, '');
  const binary = atob(body);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

async function getAccessToken(
  creds: ServiceAccountCreds,
  fetchFn: typeof fetch,
): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claim = base64UrlEncode(
    JSON.stringify({
      iss: creds.client_email,
      scope:
        'https://www.googleapis.com/auth/spreadsheets https://www.googleapis.com/auth/drive.file',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    }),
  );
  const signingInput = `${header}.${claim}`;
  const key = await crypto.subtle.importKey(
    'pkcs8',
    pemToArrayBuffer(creds.private_key),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    key,
    new TextEncoder().encode(signingInput),
  );
  const assertion = `${signingInput}.${base64UrlEncode(new Uint8Array(sig))}`;
  const res = await fetchFn('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }),
  });
  if (!res.ok) throw new Error('Failed to authenticate Google Service Account');
  const json = (await res.json()) as { access_token?: string };
  if (!json.access_token) throw new Error('Missing Google access_token');
  return json.access_token;
}

async function uploadToDrive(
  file: UploadedAttachment,
  folderId: string,
  token: string,
  fetchFn: typeof fetch,
): Promise<string> {
  const boundary = `visco-${crypto.randomUUID()}`;
  const meta = JSON.stringify({ name: file.name, parents: [folderId] });
  const head = new TextEncoder().encode(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${boundary}\r\nContent-Type: ${file.type}\r\n\r\n`,
  );
  const tail = new TextEncoder().encode(`\r\n--${boundary}--`);
  const body = new Uint8Array(head.length + file.bytes.length + tail.length);
  body.set(head, 0);
  body.set(file.bytes, head.length);
  body.set(tail, head.length + file.bytes.length);
  const res = await fetchFn(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,webViewLink',
    {
      method: 'POST',
      headers: {
        authorization: `Bearer ${token}`,
        'content-type': `multipart/related; boundary=${boundary}`,
      },
      body,
    },
  );
  if (!res.ok) throw new Error('Failed to upload attachment to Google Drive');
  const data = (await res.json()) as { id?: string; webViewLink?: string };
  return (
    data.webViewLink ?? `https://drive.google.com/file/d/${data.id ?? ''}/view`
  );
}

interface DuplicateCheckInput {
  readonly spreadsheetId: string;
  readonly tabName: string;
  readonly nim: string;
  readonly email: string;
  readonly token: string;
  readonly fetchFn: typeof fetch;
}

async function assertNoDuplicate(opts: DuplicateCheckInput): Promise<void> {
  const range = encodeURIComponent(`${opts.tabName}!C:E`);
  const res = await opts.fetchFn(
    `https://sheets.googleapis.com/v4/spreadsheets/${opts.spreadsheetId}/values/${range}`,
    { headers: { authorization: `Bearer ${opts.token}` } },
  );
  if (!res.ok) throw new Error('Failed to inspect existing Google Sheets rows');
  const data = (await res.json()) as { values?: string[][] };
  for (const row of data.values ?? []) {
    const rowNim = (row[0] ?? '').trim();
    const rowEmail = (row[2] ?? '').trim().toLowerCase();
    if (rowNim === opts.nim || rowEmail === opts.email.toLowerCase()) {
      throw new DuplicateApplicantError();
    }
  }
}

async function buildSheetRow(opts: {
  readonly input: ValidatedRegistration;
  readonly referenceId: string;
  readonly driveFolderId: string;
  readonly token: string;
  readonly fetchFn: typeof fetch;
}): Promise<readonly string[]> {
  const { input, referenceId, driveFolderId, token, fetchFn } = opts;
  const [ktmLink, igLink] = await Promise.all([
    uploadToDrive(input.ktmFile, driveFolderId, token, fetchFn),
    uploadToDrive(input.igProofFile, driveFolderId, token, fetchFn),
  ]);
  const baseRow = [
    new Date().toISOString(),
    referenceId,
    input.nim,
    input.fullName,
    input.email,
    input.cohort,
    input.instagramHandle,
    ktmLink,
    igLink,
  ];
  if (input.mode === 'peserta') {
    return [...baseRow, input.preferredPath, 'Pending'];
  }
  const cvLink = await uploadToDrive(
    input.cvFile,
    driveFolderId,
    token,
    fetchFn,
  );
  return [
    ...baseRow,
    input.division,
    input.motivation,
    cvLink,
    input.portfolioUrl ?? '',
    'Pending',
  ];
}

export function createGoogleSheetsGateway(
  config: GoogleSheetsConfig,
): RegistrationGateway {
  const fetchFn = config.fetchImpl ?? fetch;
  return {
    async submit(input: ValidatedRegistration): Promise<RegistrationReceipt> {
      const creds = JSON.parse(
        config.serviceAccountJson,
      ) as ServiceAccountCreds;
      const token = await getAccessToken(creds, fetchFn);
      const tabName = resolveSheetTabName(input.mode);
      await assertNoDuplicate({
        spreadsheetId: config.spreadsheetId,
        tabName,
        nim: input.nim,
        email: input.email,
        token,
        fetchFn,
      });
      const referenceId = `VSC-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
      const row = await buildSheetRow({
        input,
        referenceId,
        driveFolderId: config.driveFolderId,
        token,
        fetchFn,
      });
      const range = encodeURIComponent(`${tabName}!A1`);
      const appendRes = await fetchFn(
        `https://sheets.googleapis.com/v4/spreadsheets/${config.spreadsheetId}/values/${range}:append?valueInputOption=USER_ENTERED`,
        {
          method: 'POST',
          headers: {
            authorization: `Bearer ${token}`,
            'content-type': 'application/json',
          },
          body: JSON.stringify({ values: [row] }),
        },
      );
      if (!appendRes.ok)
        throw new Error('Failed to append row to Google Sheets');
      return { referenceId, tabName, status: 'Pending' };
    },
  };
}
