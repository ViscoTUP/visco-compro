import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildPathDetailModel,
  buildPathExplorerModel,
  findPathBySlug,
  getPathStaticParams,
} from '@/lib/path-explorer';
import { loadPaths, PATH_SLUGS } from '@/lib/paths-content';
import { loadSiteContent } from '@/lib/site-content';

function readContentJson(relativePath: string): unknown {
  return JSON.parse(
    readFileSync(resolve(process.cwd(), 'src/content', relativePath), 'utf-8'),
  ) as unknown;
}

describe('4-Path explorer and /path/[slug] detail pages', () => {
  const site = loadSiteContent(readContentJson('site.json'));
  const paths = loadPaths(
    PATH_SLUGS.map((slug) => readContentJson(`paths/${slug}.json`)),
  );

  it('AC-CP-HOME-03: builds ordered 4-Path explorer model and accessible keyboard/mobile tablist markup', () => {
    const explorer = buildPathExplorerModel(paths);

    expect(explorer.map((item) => item.slug)).toEqual([...PATH_SLUGS]);
    expect(explorer.map((item) => item.tabLabel)).toEqual([
      'UI/UX',
      'Web Dev',
      'Mobile Dev',
      'AI',
    ]);
    for (const item of explorer) {
      expect(item.summary.length).toBeLessThanOrEqual(140);
      expect(item.layers.map(([, label]) => label)).toEqual([
        'Fondasi',
        'Praktik',
        'Akselerasi AI',
      ]);
      expect(item.outputs.length).toBeGreaterThan(0);
      expect(item.tools.length).toBeGreaterThan(0);
      expect(item.prerequisites.length).toBeGreaterThan(0);
      expect(item.detailHref).toBe(`/path/${item.slug}`);
    }

    const source = readFileSync(
      resolve(process.cwd(), 'src/components/PathExplorerSection.astro'),
      'utf-8',
    );
    const css = readFileSync(
      resolve(process.cwd(), 'src/styles/global.css'),
      'utf-8',
    );
    expect(source).toContain('role="tablist"');
    expect(source).toContain('role="tab"');
    expect(source).toContain('role="tabpanel"');
    expect(source).toContain('grid-cols-2');
    expect(source).toContain('md:grid-cols-4');
    expect(source).toContain('ArrowRight');
    expect(source).toContain('ArrowLeft');
    expect(source).toContain('data-path-indicator');
    expect(css).toContain('min-h-[48px]');
  });

  it('AC-CP-PATH-01: generates 4 static route params and returns null from findPathBySlug for unknown slug', () => {
    expect(getPathStaticParams(paths)).toEqual([
      { params: { slug: 'ui-ux' } },
      { params: { slug: 'web-development' } },
      { params: { slug: 'mobile-development' } },
      { params: { slug: 'ai' } },
    ]);

    expect(findPathBySlug(paths, 'web-development')?.name).toBe(
      'Web Development',
    );
    expect(findPathBySlug(paths, 'unknown-path')).toBeNull();
    expect(
      buildPathDetailModel(paths, 'unknown-path', site, 'https://lms.visco.id'),
    ).toBeNull();

    const pageSource = readFileSync(
      resolve(process.cwd(), 'src/pages/path/[slug].astro'),
      'utf-8',
    );
    expect(pageSource).toContain('getStaticPaths');
    expect(pageSource).toContain("Astro.redirect('/404')");
  });

  it('AC-CP-PATH-02: builds detail page view model with tools, prerequisites, LMS note, dynamic CTA, and 4 mockups', () => {
    for (const slug of PATH_SLUGS) {
      const closed = buildPathDetailModel(
        paths,
        slug,
        { ...site, registrationOpen: false },
        'https://lms.visco.id',
      );
      if (!closed) {
        throw new Error(`Expected detail model for ${slug}`);
      }
      expect(closed.layers).toHaveLength(3);
      expect(closed.lists.map(([label]) => label)).toEqual([
        'Hasil Akhir',
        'Tools yang Dipakai',
        'Skill Dasar Minimal',
      ]);
      expect(closed.path.tools.length).toBeGreaterThan(0);
      expect(closed.path.prerequisites.length).toBeGreaterThan(0);
      expect(closed.batchNote).toContain('LMS');
      expect(closed.cta).toEqual({
        label: site.fallbackCtaLabel,
        href: site.fallbackCtaUrl,
        isExternal: true,
      });

      const open = buildPathDetailModel(
        paths,
        slug,
        { ...site, registrationOpen: true },
        'https://lms.visco.id/batch',
      );
      expect(open?.cta).toEqual({
        label: 'Masuk LMS',
        href: 'https://lms.visco.id/batch?utm_source=visco-compro',
        isExternal: true,
      });
    }

    const aiDetail = buildPathDetailModel(paths, 'ai', site, '');
    const figmaDetail = buildPathDetailModel(paths, 'ui-ux', site, '');
    const webDetail = buildPathDetailModel(paths, 'web-development', site, '');
    const mobileDetail = buildPathDetailModel(
      paths,
      'mobile-development',
      site,
      '',
    );
    expect(figmaDetail?.mockup[0]).toContain('visco-kit.fig');
    expect(webDetail?.mockup[1]).toContain('200 OK');
    expect(mobileDetail?.mockup[0]).toContain('Flutter');
    expect(aiDetail?.mockup[1]).toContain('Langflow RAG');
    expect(aiDetail?.mockup[4]).toContain('Syarat');

    const mockupSource = readFileSync(
      resolve(process.cwd(), 'src/components/PathPreviewMockup.astro'),
      'utf-8',
    );
    expect(mockupSource).toContain('Yang Akan Kamu Bangun');
  });
});
