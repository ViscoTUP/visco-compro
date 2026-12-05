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

  it('AC-CP-NAV-01: builds navbar links and switches primary CTA between fallback and Masuk LMS', () => {
    const closedHeader = buildHeaderModel(
      { ...site, registrationOpen: false },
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
      label: site.fallbackCtaLabel,
      href: site.fallbackCtaUrl,
      isExternal: true,
    });

    const openHeader = buildHeaderModel(
      { ...site, registrationOpen: true },
      'https://lms.visco.id',
    );
    expect(openHeader.primaryCta).toEqual({
      label: 'Masuk LMS',
      href: 'https://lms.visco.id/?utm_source=visco-compro',
      isExternal: true,
    });
  });

  it('AC-CP-NAV-04: builds 2026 footer columns, blurb, legal/contact links, copyright, and affiliation', () => {
    const footer = buildFooterModel(site, paths);

    expect(footer.blurb).toBe(
      'Komunitas belajar & berkarya mahasiswa S1 Teknik Informatika—dari fondasi engineering hingga akselerasi AI.',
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
        label: '@visco.tup',
        href: 'https://instagram.com/visco.tup',
        external: true,
      },
      {
        label: site.contactEmail,
        href: `mailto:${site.contactEmail}`,
        external: false,
      },
      {
        label: 'bif-visco.pwt.ac.id',
        href: 'https://bif-visco.pwt.ac.id',
        external: true,
      },
      {
        label: 'Kebijakan Privasi',
        href: '/kebijakan-privasi',
        external: false,
      },
    ]);
    expect(footer.copyright).toBe('© 2026 Visco TUP. All rights reserved.');
    expect(footer.affiliation).toBe(
      'S1 Teknik Informatika · Telkom University Purwokerto',
    );
  });

  it('AC-CP-HOME-01: builds hero view model with campus pill, two-tone titles, and dynamic secondary CTA', () => {
    const closedHero = buildHeroModel(
      { ...site, registrationOpen: false },
      'https://lms.visco.id',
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
    expect(closedHero.secondaryCta.label).toBe(site.fallbackCtaLabel);

    const openHero = buildHeroModel(
      { ...site, registrationOpen: true },
      'https://lms.visco.id/masuk',
    );
    expect(openHero.secondaryCta).toEqual({
      label: 'Masuk LMS',
      href: 'https://lms.visco.id/masuk?utm_source=visco-compro',
      isExternal: true,
    });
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
