import type { PathEntry } from '@/lib/paths-content';
import { resolvePrimaryCta, type SiteContent } from '@/lib/site-content';

type LinkSpec = readonly [string, string, boolean?];
const toLinks = (items: readonly LinkSpec[]) =>
  items.map(([label, href, external = false]) => ({ label, href, external }));
const NAV_LINKS = toLinks([
  ['Cara Belajar', '/#cara-belajar'],
  ['Path', '/#path'],
  ['Cara Gabung', '/#cara-gabung'],
  ['Pengurus', '/pengurus'],
  ['FAQ', '/#faq'],
]);
export const buildHeaderModel = (site: SiteContent, lmsUrl: string) => ({
  brandHref: '/',
  navLinks: NAV_LINKS,
  primaryCta: resolvePrimaryCta(site, lmsUrl),
});
export const buildFooterModel = (s: SiteContent, p: readonly PathEntry[]) => ({
  blurb:
    'Komunitas belajar & berkarya mahasiswa S1 Teknik Informatika—dari fondasi engineering hingga akselerasi AI.',
  navigationLinks: NAV_LINKS,
  pathLinks: toLinks(p.map((item) => [item.name, `/path/${item.slug}`])),
  communityLinks: toLinks([
    ['@visco.tup', s.socials.instagram, true],
    [s.contactEmail, `mailto:${s.contactEmail}`],
    ['bif-visco.pwt.ac.id', 'https://bif-visco.pwt.ac.id', true],
    ['Kebijakan Privasi', '/kebijakan-privasi'],
  ]),
  copyright: '© 2026 Visco TUP. All rights reserved.',
  affiliation: 'S1 Teknik Informatika · Telkom University Purwokerto',
});
export const buildHeroModel = (site: SiteContent, lmsUrl: string) => ({
  badge: site.heroBadge,
  titlePrimary: site.heroTitlePrimary,
  titleAccent: site.heroTitleAccent,
  subtitle: site.heroSubtitle,
  microcopy: site.heroMicrocopy,
  exploreCta: { label: 'Jelajahi 4 Path', href: '/#path', external: false },
  secondaryCta: resolvePrimaryCta(site, lmsUrl),
});
export const buildFinalCtaModel = (site: SiteContent, lmsUrl: string) => ({
  heading: 'Siap mulai belajar bareng di Visco?',
  subtitle:
    'Lihat detail keempat Path atau langsung buka LMS untuk memantau Batch yang sedang dibuka.',
  cta: resolvePrimaryCta(site, lmsUrl),
});
export const extAttrs = (external: boolean) =>
  external ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {};
export type HeaderViewModel = ReturnType<typeof buildHeaderModel>;
export type FooterViewModel = ReturnType<typeof buildFooterModel>;
export type HeroViewModel = ReturnType<typeof buildHeroModel>;
export type FinalCtaViewModel = ReturnType<typeof buildFinalCtaModel>;
