import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadPaths, PATH_SLUGS } from '@/lib/paths-content';
import {
  buildFooterModel,
  buildHeaderModel,
  buildHeroModel,
} from '@/lib/shell-navigation';
import { loadSiteContent } from '@/lib/site-content';

function readJson(relativePath: string): unknown {
  return JSON.parse(
    readFileSync(resolve(process.cwd(), 'src/content', relativePath), 'utf-8'),
  ) as unknown;
}

describe('App shell navigation, 2026 footer, and 100svh hero view models', () => {
  const site = loadSiteContent(readJson('site.json'));
  const paths = loadPaths(
    PATH_SLUGS.map((slug) => readJson(`paths/${slug}.json`)),
  );

  it('AC-CP-NAV-01: builds navbar links and switches member CTA between closed fallback and Google Form', () => {
    const closedHeader = buildHeaderModel(
      { ...site, memberRecruitmentOpen: false },
      'https://lms.visco.id',
    );
    expect(closedHeader.brandHref).toBe('/');
    expect(closedHeader.navLinks.map((item) => item.label)).toEqual([
      'Cara Belajar',
      'Path',
      'Cara Gabung',
      'Pengurus',
      'FAQ',
    ]);
    expect(
      closedHeader.navLinks.find((item) => item.label === 'Pengurus')?.href,
    ).toBe('/pengurus');
    expect(closedHeader.primaryCta).toEqual({
      label: site.memberClosedLabel,
      href: site.fallbackCtaUrl,
      isExternal: true,
    });

    const openHeader = buildHeaderModel(
      {
        ...site,
        memberRecruitmentOpen: true,
        memberFormUrl: 'https://forms.gle/visco-oprec-2026',
      },
      'https://lms.visco.id',
    );
    expect(openHeader.primaryCta).toEqual({
      label: site.memberFormLabel,
      href: 'https://forms.gle/visco-oprec-2026',
      isExternal: true,
    });
  });

  it('AC-CP-NAV-04: builds 2026 footer columns, blurb, legal/contact links, copyright, and affiliation', () => {
    const footer = buildFooterModel(site, paths);

    expect(footer.blurb).toBe(
      'Vibe Coding Informatics Student Community. Ruang belajar terstruktur mahasiswa S1 Teknik Informatika Telkom University Purwokerto.',
    );
    expect(footer.navigationLinks).toHaveLength(5);
    expect(footer.pathLinks.map((item) => item.href)).toEqual([
      '/path/ui-ux',
      '/path/web-development',
      '/path/mobile-development',
      '/path/ai',
    ]);
    expect(footer.communityLinks).toEqual([
      {
        label: 'Pendaftaran',
        href: '/daftar',
        external: false,
      },
      {
        label: 'Kebijakan Privasi',
        href: '/kebijakan-privasi',
        external: false,
      },
    ]);
    expect(footer.contactIcons).toEqual([
      {
        kind: 'instagram',
        ariaLabel: 'Instagram Visco (@visco.tup)',
        href: 'https://instagram.com/visco.tup',
        external: true,
      },
      {
        kind: 'whatsapp',
        ariaLabel: 'WhatsApp Contact Person Visco (Kahfi)',
        href: 'https://wa.me/6285724064271',
        external: true,
      },
    ]);
    expect(footer.copyright).toBe('© 2026 Visco TUP. All rights reserved.');
    expect(footer.affiliation).toBe(
      'S1 Teknik Informatika · Telkom University Purwokerto',
    );
  });

  it('AC-CP-HOME-01: builds tactile hero view model with campus pill, quick paths, and member recruitment CTA', () => {
    const closedHero = buildHeroModel(
      { ...site, memberRecruitmentOpen: false },
      'https://lms.visco.id',
      paths,
    );
    expect(closedHero.badge).toBe(
      'S1 TEKNIK INFORMATIKA · TELKOM UNIVERSITY PURWOKERTO',
    );
    expect(closedHero.titlePrimary).toBe(site.heroTitlePrimary);
    expect(closedHero.titleAccent).toBe(site.heroTitleAccent);
    expect(closedHero.exploreCta).toEqual({
      label: 'Jelajahi 4 Path',
      href: '/#path',
      external: false,
    });
    expect(closedHero.primaryCta.label).toBe(site.memberClosedLabel);
    expect(closedHero.pathQuickLinks).toHaveLength(4);

    const openHero = buildHeroModel(
      {
        ...site,
        memberRecruitmentOpen: true,
        memberFormUrl: 'https://forms.gle/visco-oprec-2026',
      },
      'https://lms.visco.id/masuk',
      paths,
    );
    expect(openHero.primaryCta).toEqual({
      label: site.memberFormLabel,
      href: 'https://forms.gle/visco-oprec-2026',
      isExternal: true,
    });

    const pengurusHero = buildHeroModel(
      { ...site, recruitmentMode: 'pengurus' },
      'https://lms.visco.id/masuk',
      paths,
    );
    expect(pengurusHero.primaryCta).toEqual({
      label: 'Daftar Pengurus',
      href: '/daftar',
      isExternal: false,
    });
    expect(pengurusHero.statusChip).toEqual({
      open: true,
      label: 'Oprec Pengurus Dibuka',
    });

    const pagesYml = readFileSync(
      resolve(process.cwd(), '.pages.yml'),
      'utf-8',
    );
    expect(pagesYml).toContain('recruitmentMode');
    expect(pagesYml).toContain('peserta');
    expect(pagesYml).toContain('pengurus');
  });

  it('AC-CP-A11Y-03 & AC-CP-UI-01: enforces 100svh hero, hover media guard, and transitions.dev reveal CSS', () => {
    const css = readFileSync(
      resolve(process.cwd(), 'src/styles/global.css'),
      'utf-8',
    );
    const hero = readFileSync(
      resolve(process.cwd(), 'src/components/HeroSection.astro'),
      'utf-8',
    );

    expect(css).toContain('@media (hover: hover) and (pointer: fine)');
    expect(css).toContain('touch-action: manipulation');
    expect(css).toContain('.t-panel-reveal');
    expect(css).toContain('.t-text-reveal');
    expect(hero).toContain('min-h-[100svh]');
    expect(hero).toContain('max-w-[62ch]');
  });
});
