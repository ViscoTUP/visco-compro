import type { PathEntry } from '@/lib/paths-content';
import {
  resolveMemberJoinCta,
  resolvePrimaryCta,
  type SiteContent,
} from '@/lib/site-content';
import type { PublicTeamMember } from '@/lib/team-content';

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
export const buildHeaderModel = (
  site: SiteContent,
  _lmsUrl: string,
  team: readonly PublicTeamMember[] = [],
) => ({
  brandHref: '/',
  navLinks: NAV_LINKS,
  primaryCta: resolveMemberJoinCta(site),
  memberBadges: team
    .slice(0, 3)
    .map((m) => ({ initials: m.initials, name: m.name })),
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
export const buildHeroModel = (
  site: SiteContent,
  _lmsUrl: string,
  paths: readonly PathEntry[] = [],
  team: readonly PublicTeamMember[] = [],
) => ({
  badge: site.heroBadge,
  titlePrimary: site.heroTitlePrimary,
  titleAccent: site.heroTitleAccent,
  subtitle: site.heroSubtitle,
  microcopy: site.heroMicrocopy,
  primaryCta: resolveMemberJoinCta(site),
  exploreCta: { label: 'Jelajahi 4 Path', href: '/#path', external: false },
  statusChip: {
    open: site.recruitmentMode !== 'closed' || site.memberRecruitmentOpen,
    label:
      site.recruitmentMode === 'pengurus'
        ? 'Oprec Pengurus Dibuka'
        : site.recruitmentMode === 'peserta' || site.memberRecruitmentOpen
          ? 'Oprec Anggota Dibuka'
          : site.memberClosedLabel,
  },
  leadInitials: team.slice(0, 3).map((m) => m.initials),
  pathQuickLinks: paths.map((p, idx) => ({
    num: String(idx + 1).padStart(2, '0'),
    slug: p.slug,
    name: p.name,
    summary: p.summary,
    href: `/path/${p.slug}`,
  })),
});
export const buildFinalCtaModel = (site: SiteContent, lmsUrl: string) => ({
  heading: 'Siap bangun karya bareng di Visco?',
  subtitle:
    'Mulai dari mendaftar sebagai anggota lewat jalur resmi komunitas, lalu pilih Path yang ingin kamu dalami saat Batch dibuka.',
  cta: resolveMemberJoinCta(site),
  lmsCta:
    site.registrationOpen && lmsUrl.trim().length > 0
      ? resolvePrimaryCta(site, lmsUrl)
      : null,
});
export const extAttrs = (external: boolean) =>
  external ? { target: '_blank' as const, rel: 'noopener noreferrer' } : {};
export type HeaderViewModel = ReturnType<typeof buildHeaderModel>;
export type FooterViewModel = ReturnType<typeof buildFooterModel>;
export type HeroViewModel = ReturnType<typeof buildHeroModel>;
export type FinalCtaViewModel = ReturnType<typeof buildFinalCtaModel>;
