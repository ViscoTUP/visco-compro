import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadPaths, PATH_SLUGS } from '@/lib/paths-content';
import {
  buildCanonicalUrl,
  buildOrganizationJsonLd,
  buildPageSeoMeta,
  buildRobotsTxt,
  buildSitemapXml,
  getPublicRoutes,
  serializeJsonLd,
} from '@/lib/seo-metadata';
import { loadSiteContent } from '@/lib/site-content';

const readJson = (relativePath: string): unknown =>
  JSON.parse(
    readFileSync(resolve(process.cwd(), 'src/content', relativePath), 'utf-8'),
  ) as unknown;

describe('Privacy policy, /404, SEO metadata, JSON-LD, and sitemap', () => {
  const site = loadSiteContent(readJson('site.json'));
  const paths = loadPaths(
    PATH_SLUGS.map((slug) => readJson(`paths/${slug}.json`)),
  );

  it('AC-CP-SEO-01: builds canonical URL, Open Graph, Twitter Card, and robots meta from SITE_URL', () => {
    expect(buildCanonicalUrl('/', 'https://bif-visco.pwt.ac.id/')).toBe(
      'https://bif-visco.pwt.ac.id/',
    );
    expect(buildCanonicalUrl('/kebijakan-privasi', '')).toBe(
      'https://bif-visco.pwt.ac.id/kebijakan-privasi',
    );

    const seo = buildPageSeoMeta({
      title: 'Kebijakan Privasi — Visco',
      description: 'Statis tanpa formulir.',
      pathname: '/kebijakan-privasi/',
      siteUrl: 'https://bif-visco.pwt.ac.id/',
    });

    expect(seo.canonicalUrl).toBe(
      'https://bif-visco.pwt.ac.id/kebijakan-privasi',
    );
    expect(seo.robots).toBe('index, follow');
    expect(seo.openGraph).toEqual({
      type: 'website',
      locale: 'id_ID',
      siteName: 'Visco',
      title: 'Kebijakan Privasi — Visco',
      description: 'Statis tanpa formulir.',
      url: 'https://bif-visco.pwt.ac.id/kebijakan-privasi',
    });
    expect(seo.twitter).toEqual({
      card: 'summary',
      title: 'Kebijakan Privasi — Visco',
      description: 'Statis tanpa formulir.',
    });

    const notFoundSeo = buildPageSeoMeta({
      title: '404',
      description: 'Tidak ditemukan.',
      pathname: '/404',
      noindex: true,
    });
    expect(notFoundSeo.robots).toBe('noindex, nofollow');
  });

  it('AC-CP-SEO-03: builds valid Organization JSON-LD for Home and escapes script brackets', () => {
    const payload = buildOrganizationJsonLd(
      site,
      'https://bif-visco.pwt.ac.id/',
    );
    expect(payload).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Visco',
      url: 'https://bif-visco.pwt.ac.id/',
      email: site.contactEmail,
    });
    expect(payload['sameAs']).toContain(site.socials.instagram);

    const safe = serializeJsonLd({
      note: '</script><script>alert(1)</script>',
    });
    expect(safe).not.toContain('</script>');
    expect(safe).toContain('\\u003c');
  });

  it('AC-CP-SEO-02: generates sitemap.xml covering all public routes and permissive robots.txt', () => {
    const routes = getPublicRoutes(paths);
    expect(routes).toEqual([
      '/',
      '/daftar',
      '/pengurus',
      '/kebijakan-privasi',
      '/path/ui-ux',
      '/path/web-development',
      '/path/mobile-development',
      '/path/ai',
    ]);

    const xml = buildSitemapXml(paths, 'https://bif-visco.pwt.ac.id');
    for (const route of routes) {
      const expected =
        route === '/'
          ? 'https://bif-visco.pwt.ac.id/'
          : `https://bif-visco.pwt.ac.id${route}`;
      expect(xml).toContain(`<loc>${expected}</loc>`);
    }
    expect(xml).not.toContain('/404');

    const robots = buildRobotsTxt('https://bif-visco.pwt.ac.id/');
    expect(robots).toContain('User-agent: *\nAllow: /');
    expect(robots).toContain(
      'Sitemap: https://bif-visco.pwt.ac.id/sitemap.xml',
    );
  });

  it('AC-CP-PRV-01: ships static /kebijakan-privasi and /404 routes without visitor forms', () => {
    const privacySource = readFileSync(
      resolve(process.cwd(), 'src/pages/kebijakan-privasi.astro'),
      'utf-8',
    );
    const notFoundSource = readFileSync(
      resolve(process.cwd(), 'src/pages/404.astro'),
      'utf-8',
    );

    expect(privacySource).not.toContain('<form');
    expect(privacySource).toContain('Cloudflare Web Analytics');
    expect(privacySource).toContain('@visco.tup');
    expect(notFoundSource).toContain('href="/"');
    expect(notFoundSource).toContain('href="/#path"');
    expect(notFoundSource).toContain('noindex={true}');
  });
});
