import { createGoogleSheetsGateway } from '@/lib/google-sheets-gateway';
import {
  handleDaftarRequest,
  type DaftarWorkerEnv,
} from '@/lib/worker-daftar-handler';

export default {
  async fetch(request: Request, env: DaftarWorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/daftar') {
      const serviceAccountJson = env.GOOGLE_SERVICE_ACCOUNT_JSON ?? '';
      const spreadsheetId = env.GOOGLE_SPREADSHEET_ID ?? '';
      const driveFolderId = env.GOOGLE_DRIVE_FOLDER_ID ?? '';
      if (!serviceAccountJson || !spreadsheetId || !driveFolderId) {
        return new Response(
          JSON.stringify({
            ok: false,
            message: 'Integrasi penyimpanan pendaftaran belum dikonfigurasi.',
          }),
          {
            status: 500,
            headers: { 'content-type': 'application/json; charset=utf-8' },
          },
        );
      }
      const gateway = createGoogleSheetsGateway({
        serviceAccountJson,
        spreadsheetId,
        driveFolderId,
      });
      return handleDaftarRequest(request, env, gateway);
    }

    return env.ASSETS.fetch(request);
  },
};
