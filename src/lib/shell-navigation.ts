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
    'Vibe Coding Informatics Student Community. Ruang belajar terstruktur mahasiswa S1 Teknik Informatika Telkom University Purwokerto.',
  navigationLinks: NAV_LINKS,
  pathLinks: toLinks(p.map((item) => [item.name, `/path/${item.slug}`])),
  communityLinks: toLinks([
    ['Pendaftaran', '/daftar'],
    ['Kebijakan Privasi', '/kebijakan-privasi'],
  ]),
  contactIcons: [
    {
      kind: 'instagram' as const,
      ariaLabel: 'Instagram Visco (@visco.tup)',
      href: s.socials.instagram,
      external: true,
    },
    {
      kind: 'whatsapp' as const,
      ariaLabel: 'WhatsApp Contact Person Visco (Kahfi)',
      href: 'https://wa.me/6285724064271',
      external: true,
    },
  ],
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
    'Pantau jadwal open recruitment di @visco.tup, lalu pilih satu Path untuk kamu dalami bareng mentor dan teman seangkatan.',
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
