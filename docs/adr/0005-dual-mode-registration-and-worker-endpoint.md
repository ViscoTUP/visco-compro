---
status: accepted
---

# Dual-Mode `/daftar` Page, `RegistrationGateway` Seam, and Lightweight Worker Proxy

Following GitHub Spec `#20`, `visco-compro` introduces an in-site dual-mode registration page (`/daftar`) switchable via CMS (`recruitmentMode: 'closed' | 'peserta' | 'pengurus'`) backed by a single Cloudflare Worker endpoint (`POST /api/daftar`) and Cloudflare Turnstile, storing private uploads in Google Drive and rows in Google Sheets (`Pendaftar Peserta` / `Pendaftar Pengurus` with `Status = Pending`).

## Considered Options

- **Option 1 (Chosen): Static Astro `./dist` + single `POST /api/daftar` Worker endpoint behind `RegistrationGateway` seam.** Preserves 100% static HTML/CSS/JS delivery for all public pages, prevents spam bots with Turnstile, keeps Google Service Account credentials server-side, validates `@student.telkomuniversity.ac.id`, NIM (`8–15` digits), KTM/IG proof, and `cv_<nama lengkap>.pdf` before forwarding to Google Drive/Sheets, and never redirects applicants to the spreadsheet.
- **Option 2 (Rejected): Direct browser `POST` to public Google Apps Script.** Exposes an unauthenticated endpoint to bot spam and leaks payload limits on multi-file image/PDF uploads.

## Consequences

- `wrangler.jsonc` continues serving `./dist` via Cloudflare Workers Static Assets, adding a Worker `main` entrypoint solely for `/api/daftar` while falling back to `env.ASSETS.fetch(request)` for static routes.
- `PRD-compro.md` and `/kebijakan-privasi` explicitly document `/daftar` data handling (no internal database, no tracking cookies; private Google Drive & Google Sheets used solely for Pengurus verification).
- `tests/` tests all registration validation, duplicate rejection, and tab routing through an in-memory `RegistrationGateway` fake adapter without calling external Google APIs.
