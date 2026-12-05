import type { SiteContent } from '@/lib/site-content';
import {
  filterTeamMembers,
  type PublicTeamMember,
  type TeamDivision,
  type TeamFilterKey,
} from '@/lib/team-content';

export const TEAM_FILTER_TABS: readonly (readonly [TeamFilterKey, string])[] = [
  ['all', 'Semua'],
  ['inti', 'Inti'],
  ['ui-ux', 'UI/UX'],
  ['web-development', 'Web Dev'],
  ['mobile-development', 'Mobile Dev'],
  ['ai', 'Applied AI'],
  ['partnership', 'Partnership'],
  ['media-creative', 'Media Creative'],
  ['funding', 'Funding'],
];

type GroupSpec = readonly [
  'teknikal' | 'operasional',
  TeamDivision,
  string,
  string,
  string,
  string,
];

const GROUPS: readonly GroupSpec[] = [
  [
    'teknikal',
    'ui-ux',
    'UI/UX Design',
    'KURIKULUM & MENTOR',
    'bg-path-uiux',
    'U',
  ],
  [
    'teknikal',
    'web-development',
    'Web Development',
    'KURIKULUM & MENTOR',
    'bg-path-web',
    'W',
  ],
  [
    'teknikal',
    'mobile-development',
    'Mobile Development',
    'KURIKULUM & MENTOR',
    'bg-path-mobile',
    'M',
  ],
  ['teknikal', 'ai', 'Applied AI', 'KURIKULUM & MENTOR', 'bg-path-ai', 'A'],
  ['operasional', 'partnership', 'Partnership', 'MITRA', 'bg-primary-700', 'P'],
  [
    'operasional',
    'media-creative',
    'Media Creative',
    'KONTEN',
    'bg-primary-300',
    'C',
  ],
  ['operasional', 'funding', 'Funding', 'DANA', 'bg-accent-200', 'F'],
];

const SECTIONS = [
  [
    'teknikal',
    '02 · DIVISI TEKNIKAL',
    'Pengampu Path',
    'Manager dan Staff pada tiap Path menyusun kurikulum belajar sekaligus menjadi Mentor bagi peserta.',
    'md:grid-cols-2',
  ],
  [
    'operasional',
    '03 · DIVISI OPERASIONAL',
    'Partnership, Media Creative, & Funding',
    'Mengelola kerja sama eksternal, publikasi serta konten visual @visco.tup, dan pendanaan operasional program.',
    'md:grid-cols-3',
  ],
] as const;

const toSlot = (m: PublicTeamMember, roleLabel: string) => ({
  id: m.id,
  name: m.name,
  roleLabel,
  initials: m.initials,
  photo: m.consent && m.photo ? m.photo : undefined,
  isPending: false,
});

const pendingSlot = (id: string, roleLabel: string, initials: string) => ({
  id,
  name: 'Belum ditetapkan',
  roleLabel,
  initials,
  photo: undefined as string | undefined,
  isPending: true,
});

function buildOfficers(members: readonly PublicTeamMember[]) {
  const inti = filterTeamMembers(members, 'inti').filter(
    (m) => m.division === 'inti',
  );
  return (
    [
      ['sekretaris', 'Sekretaris', 'SK'],
      ['bendahara', 'Bendahara', 'BN'],
    ] as const
  ).map(([key, title, code]) => {
    const hit = inti.find((m) => m.role.toLowerCase().includes(key));
    return hit
      ? toSlot(hit, hit.role)
      : pendingSlot(`officer-${key}`, title, code);
  });
}

function buildGroup(
  members: readonly PublicTeamMember[],
  [, div, title, kicker, dotClass, code]: GroupSpec,
) {
  const scoped = filterTeamMembers(members, div);
  const slots = (
    [
      ['manager', 'Manager', `M${code}`],
      ['staff', 'Staff', `S${code}`],
    ] as const
  ).flatMap(([rank, label, fb]) => {
    const hits = scoped.filter((m) => m.rank === rank);
    return hits.length > 0
      ? hits.map((m) => toSlot(m, label))
      : [pendingSlot(`${div}-${rank}-pending`, label, fb)];
  });
  return { division: div, title, kicker, dotClass, slots };
}

export function buildTeamDirectoryModel(
  members: readonly PublicTeamMember[],
  site: SiteContent,
  filter: TeamFilterKey = 'all',
) {
  const showInti = filter === 'all' || filter === 'inti';
  const leads = showInti
    ? filterTeamMembers(members, 'inti')
        .filter((m) => m.rank === 'lead')
        .map((m) => ({
          ...toSlot(m, m.role),
          scopeLine: m.scope
            ? m.scope.startsWith('Membawahi')
              ? m.scope
              : `Membawahi ${m.scope}`
            : undefined,
        }))
    : [];
  const sections = SECTIONS.map(
    ([id, eyebrow, title, subtitle, gridClass]) => ({
      id,
      eyebrow,
      title,
      subtitle,
      gridClass,
      groups: GROUPS.filter(
        (g) => g[0] === id && (filter === 'all' || g[1] === filter),
      ).map((g) => buildGroup(members, g)),
    }),
  ).filter((s) => s.groups.length > 0);
  return {
    showInti,
    leads,
    officers: showInti ? buildOfficers(members) : [],
    sections,
    collaboration: {
      heading: 'Ingin berkolaborasi atau bermitra dengan Visco?',
      description:
        'Hubungi tim Partnership melalui DM Instagram @visco.tup atau email komunitas.',
      ctaLabel: 'Hubungi @visco.tup',
      ctaHref: site.socials.instagram,
    },
  };
}

export type TeamDivisionGroupView = ReturnType<
  typeof buildTeamDirectoryModel
>['sections'][number]['groups'][number];
export type TeamDirectoryModel = ReturnType<typeof buildTeamDirectoryModel>;
