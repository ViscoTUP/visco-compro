import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  findPathBySlug,
  loadPaths,
  PATH_SLUGS,
  pathSchema,
  type PathSlug,
} from '@/lib/paths-content';
import {
  loadSiteContent,
  RECRUITMENT_MODES,
  resolveMemberJoinCta,
  resolvePrimaryCta,
  siteSchema,
} from '@/lib/site-content';

const CONTENT_DIR = resolve(process.cwd(), 'src/content');

function readJsonFile(relativePath: string): unknown {
  const fullPath = resolve(CONTENT_DIR, relativePath);
  return JSON.parse(readFileSync(fullPath, 'utf-8')) as unknown;
}

describe('Content schemas and pure loaders: site & paths', () => {
  it('AC-CP-CNT-01: validates and loads real src/content/site.json', () => {
    const rawSite = readJsonFile('site.json');
    const site = loadSiteContent([{ id: 'site', data: rawSite }]);

    expect(site.heroBadge).toContain('TELKOM UNIVERSITY PURWOKERTO');
    expect(RECRUITMENT_MODES).toEqual(['closed', 'peserta', 'pengurus']);
    expect(site.learningSteps).toHaveLength(3);
    expect(site.joinSteps).toHaveLength(3);
  });

  it('AC-CP-HOME-02 & AC-CP-HOME-05: rejects invalid step counts, invalid email, or [ISI] placeholder', () => {
    const rawSite = readJsonFile('site.json') as Record<string, unknown>;

    expect(() =>
      siteSchema.parse({
        ...rawSite,
        learningSteps: [
          { stepNumber: '01', title: 'Satu', text: 'Langkah satu' },
        ],
      }),
    ).toThrow();

    expect(() =>
      siteSchema.parse({
        ...rawSite,
        contactEmail: 'bukan-email',
      }),
    ).toThrow();

    expect(() =>
      siteSchema.parse({
        ...rawSite,
        aboutVision: '[ISI] visi komunitas',
      }),
    ).toThrow();

    expect(() =>
      siteSchema.parse({
        ...rawSite,
        memberRecruitmentOpen: true,
        memberFormUrl: undefined,
      }),
    ).toThrow();

    expect(() => loadSiteContent([])).toThrow();
  });

  it('AC-CP-NAV-01 & AC-CP-ANL-01: resolves member recruitment CTA separately from LMS Batch CTA', () => {
    const site = loadSiteContent(readJsonFile('site.json'));

    const closedMember = resolveMemberJoinCta({
      ...site,
      memberRecruitmentOpen: false,
    });
    expect(closedMember).toEqual({
      label: site.memberClosedLabel,
      href: site.fallbackCtaUrl,
      isExternal: true,
    });

    const pesertaCta = resolveMemberJoinCta({
      ...site,
      recruitmentMode: 'peserta',
    });
    expect(pesertaCta).toEqual({
      label: site.memberFormLabel,
      href: '/daftar',
      isExternal: false,
    });

    const pengurusCta = resolveMemberJoinCta({
      ...site,
      recruitmentMode: 'pengurus',
    });
    expect(pengurusCta).toEqual({
      label: 'Daftar Pengurus',
      href: '/daftar',
      isExternal: false,
    });

    const openMember = resolveMemberJoinCta({
      ...site,
      recruitmentMode: 'closed',
      memberRecruitmentOpen: true,
      memberFormUrl: 'https://forms.gle/visco-oprec-test',
    });
    expect(openMember).toEqual({
      label: site.memberFormLabel,
      href: 'https://forms.gle/visco-oprec-test',
      isExternal: true,
    });

    const closedCta = resolvePrimaryCta(site, 'https://lms.visco.id');
    expect(closedCta).toEqual({
      label: site.fallbackCtaLabel,
      href: site.fallbackCtaUrl,
      isExternal: true,
    });

    const openSite = { ...site, registrationOpen: true };
    const openCta = resolvePrimaryCta(openSite, 'https://lms.visco.id/daftar');
    expect(openCta).toEqual({
      label: 'Masuk LMS',
      href: 'https://lms.visco.id/daftar?utm_source=visco-compro',
      isExternal: true,
    });

    const emptyLmsFallback = resolvePrimaryCta(openSite, '   ');
    expect(emptyLmsFallback.label).toBe(site.fallbackCtaLabel);
  });

  it('AC-CP-HOME-03 & AC-CP-PATH-02: loads all 4 real Path files sorted by order within summary limit', () => {
    const rawPaths = PATH_SLUGS.map((slug) =>
      readJsonFile(`paths/${slug}.json`),
    );
    const shuffled = [rawPaths[3], rawPaths[1], rawPaths[0], rawPaths[2]];
    const paths = loadPaths(shuffled);

    expect(paths.map((item) => item.slug)).toEqual([...PATH_SLUGS]);
    for (const item of paths) {
      expect(item.summary.length).toBeLessThanOrEqual(140);
      expect(item.foundations.length).toBeGreaterThan(0);
      expect(item.practice.length).toBeGreaterThan(0);
      expect(item.aiAcceleration.length).toBeGreaterThan(0);
      expect(item.outputs.length).toBeGreaterThan(0);
      expect(item.tools.length).toBeGreaterThan(0);
      expect(item.prerequisites.length).toBeGreaterThan(0);
    }
  });

  it('AC-CP-PATH-01: rejects missing required paths, duplicates, overlong summaries, and finds slug safely', () => {
    const rawPaths = PATH_SLUGS.map((slug) =>
      readJsonFile(`paths/${slug}.json`),
    ) as Array<Record<string, unknown>>;

    expect(() => loadPaths(rawPaths.slice(0, 3))).toThrow(
      'Missing required paths',
    );
    expect(() => loadPaths([...rawPaths, rawPaths[0]])).toThrow(
      'Duplicate path slug',
    );

    const firstPath = rawPaths[0] ?? {};
    expect(() =>
      pathSchema.parse({
        ...firstPath,
        summary: 'a'.repeat(141),
      }),
    ).toThrow();

    expect(() =>
      pathSchema.parse({
        ...firstPath,
        slug: 'blockchain',
      }),
    ).toThrow();

    const paths = loadPaths(rawPaths);
    const aiSlug: PathSlug = 'ai';
    expect(findPathBySlug(paths, aiSlug)?.name).toBe('Applied AI Engineering');
    expect(findPathBySlug(paths, 'unknown-path')).toBeUndefined();
  });
});
