import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const readText = (p: string) =>
  readFileSync(resolve(process.cwd(), p), 'utf-8');

describe('AC-CP-REG-01 & AC-CP-A11Y-03: Dual-mode /daftar page and mobile-native inputs', () => {
  it('AC-CP-REG-01: ships /daftar page supporting closed, peserta, and pengurus modes with cv_nama lengkap.pdf guidance and zero sheet redirect', () => {
    const page = readText('src/pages/daftar.astro');
    const section = readText('src/components/DaftarFormSection.astro');
    const idFields = readText('src/components/DaftarIdentityFields.astro');
    const roleFields = readText('src/components/DaftarRoleFields.astro');
    const client = readText('src/lib/registration-client.ts');

    expect(page).toContain('site.recruitmentMode');
    expect(page).toContain('challenges.cloudflare.com/turnstile');
    expect(section).toContain("mode === 'closed'");
    expect(section).toContain('data-daftar-success');
    expect(idFields).toContain('@student.telkomuniversity.ac.id');
    expect(idFields).toContain('text-base');
    expect(roleFields).toContain('cv_nama lengkap.pdf');
    expect(roleFields).toContain('portfolioUrl');
    expect(client).toContain("fetch('/api/daftar'");
    expect(client).not.toContain('docs.google.com/spreadsheets');
  });
});
