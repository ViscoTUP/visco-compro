import type { DivisionEntry } from '@/lib/divisions-content';
import type { PathEntry } from '@/lib/paths-content';
import type { SiteContent } from '@/lib/site-content';

const DEFAULT_SITE_URL = 'https://bif-visco.pwt.ac.id';

interface SeoInput {
  readonly title: string;
  readonly description: string;
  readonly pathname: string;
  readonly siteUrl?: string | undefined;
  readonly noindex?: boolean | undefined;
}

function normalizeSiteUrl(rawSiteUrl?: string): string {
  const trimmed = rawSiteUrl?.trim();
  const base = trimmed && trimmed.length > 0 ? trimmed : DEFAULT_SITE_URL;
  return base.replace(/\/+$/, '');
}

export function buildCanonicalUrl(pathname: string, siteUrl?: string): string {
  const origin = normalizeSiteUrl(siteUrl);
  const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const normalized = path === '/' ? '/' : path.replace(/\/+$/, '');
  return `${origin}${normalized}`;
}

export function buildPageSeoMeta(input: SeoInput) {
  const canonicalUrl = buildCanonicalUrl(input.pathname, input.siteUrl);
  return {
    title: input.title,
    description: input.description,
    canonicalUrl,
    robots: input.noindex ? 'noindex, nofollow' : 'index, follow',
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      siteName: 'Visco',
      title: input.title,
      description: input.description,
      url: canonicalUrl,
    },
    twitter: {
      card: 'summary',
      title: input.title,
      description: input.description,
    },
  };
}

export function buildOrganizationJsonLd(
  site: SiteContent,
  siteUrl?: string,
): Record<string, unknown> {
  const sameAs = [
    site.socials.instagram,
    site.socials.linkedin,
    site.socials.github,
  ].filter((url): url is string => Boolean(url));

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Visco',
    alternateName: 'Vibecoding Informatics Telkom University Purwokerto',
    url: buildCanonicalUrl('/', siteUrl),
    description: site.heroSubtitle,
    email: site.contactEmail,
    sameAs,
  };
}

export function serializeJsonLd(payload: Record<string, unknown>): string {
  return JSON.stringify(payload).replace(/</g, '\\u003c');
}

export function getPublicRoutes(
  paths: readonly PathEntry[],
  divisions: readonly DivisionEntry[] = [],
): readonly string[] {
  return [
    '/',
    '/daftar',
    '/pengurus',
    '/kebijakan-privasi',
    ...paths.map((item) => `/path/${item.slug}`),
    ...divisions.map((item) => `/divisi/${item.slug}`),
  ];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildSitemapXml(
  paths: readonly PathEntry[],
  siteUrl?: string,
  divisions: readonly DivisionEntry[] = [],
): string {
  const urls = getPublicRoutes(paths, divisions)
    .map(
      (route) =>
        `  <url><loc>${escapeXml(buildCanonicalUrl(route, siteUrl))}</loc></url>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildRobotsTxt(siteUrl?: string): string {
  const sitemapUrl = buildCanonicalUrl('/sitemap.xml', siteUrl);
  return `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
}
