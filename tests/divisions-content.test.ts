import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildDivisionDetailModel,
  DIVISION_SLUGS,
  getDivisionStaticParams,
  loadDivisions,
} from '@/lib/divisions-content';
import { loadPaths, PATH_SLUGS } from '@/lib/paths-content';
import { getPublicRoutes } from '@/lib/seo-metadata';
import { loadSiteContent } from '@/lib/site-content';

const readJson = (p: string): unknown =>
  JSON.parse(readFileSync(resolve(process.cwd(), 'src/content', p), 'utf-8'));

describe('Division Tupoksi pages (/divisi/[slug]) & CMS sync', () => {
  const site = loadSiteContent(readJson('site.json'));
  const paths = loadPaths(PATH_SLUGS.map((s) => readJson(`paths/${s}.json`)));
  const divisions = loadDivisions(readJson('divisions.json') as unknown[]);

  it('loads all 8 divisions ordered by order with valid tupoksi, criteria, and outputs', () => {
    expect(divisions.map((d) => d.slug)).toEqual([...DIVISION_SLUGS]);
    expect(getDivisionStaticParams(divisions)).toHaveLength(8);

    const detail = buildDivisionDetailModel(divisions, 'media-creative', site);
    expect(detail).not.toBeNull();
    expect(detail?.categoryLabel).toBe('DIVISI OPERASIONAL');
    expect(detail?.otherDivisions).toHaveLength(7);
    expect(buildDivisionDetailModel(divisions, 'unknown', site)).toBeNull();
  });

  it('includes all /divisi/[slug] routes in sitemap.xml and links from /pengurus', () => {
    const routes = getPublicRoutes(paths, divisions);
    expect(routes).toContain('/divisi/ui-ux');
    expect(routes).toContain('/divisi/administrasi');

    const groupCard = readFileSync(
      resolve(process.cwd(), 'src/components/TeamGroupCard.astro'),
      'utf-8',
    );
    const pagesYml = readFileSync(
      resolve(process.cwd(), '.pages.yml'),
      'utf-8',
    );
    expect(groupCard).toContain('/divisi/${group.division}');
    expect(pagesYml).toContain('divisions');
  });
});
