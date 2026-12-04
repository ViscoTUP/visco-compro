import { z } from 'astro/zod';
import {
  nonEmptyText,
  sortByOrderAsc,
  unwrapEntryData,
} from '@/lib/content-primitives';

export const TEAM_DIVISIONS = [
  'lead',
  'inti',
  'ui-ux',
  'web-development',
  'mobile-development',
  'ai',
  'partnership',
  'media-creative',
  'funding',
] as const;

const TEAM_RANKS = ['lead', 'officer', 'manager', 'staff'] as const;

export const teamMemberSchema = z.object({
  id: nonEmptyText,
  name: nonEmptyText,
  role: nonEmptyText,
  scope: nonEmptyText.optional(),
  division: z.enum(TEAM_DIVISIONS),
  rank: z.enum(TEAM_RANKS),
  photo: nonEmptyText.optional(),
  consent: z.boolean(),
  order: z.number().int().positive(),
});

export type TeamDivision = (typeof TEAM_DIVISIONS)[number];
export type TeamFilterKey = 'all' | TeamDivision;
type RawTeamMember = z.infer<typeof teamMemberSchema>;

export interface PublicTeamMember {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly scope?: string | undefined;
  readonly division: TeamDivision;
  readonly rank: RawTeamMember['rank'];
  readonly photo?: string | undefined;
  readonly consent: boolean;
  readonly initials: string;
  readonly order: number;
}

export function getMemberInitials(name: string): string {
  const tokens = name
    .trim()
    .split(/\s+/)
    .map((part) => part.replace(/[^A-Za-z]/g, ''))
    .filter((part) => part.length > 0);

  if (tokens.length === 0) {
    return '?';
  }

  const first = tokens[0];
  const second = tokens[1];
  if (first && second) {
    return `${first[0] ?? ''}${second[0] ?? ''}`.toUpperCase();
  }

  return (first ?? '').slice(0, 2).toUpperCase();
}

function toPublicTeamMember(raw: RawTeamMember): PublicTeamMember {
  // Only expose member photos when explicit consent is granted (AC-CP-TEAM-02).
  const safePhoto = raw.consent ? raw.photo : undefined;

  return {
    id: raw.id,
    name: raw.name,
    role: raw.role,
    scope: raw.scope,
    division: raw.division,
    rank: raw.rank,
    photo: safePhoto,
    consent: raw.consent,
    initials: getMemberInitials(raw.name),
    order: raw.order,
  };
}

export function loadTeamMembers(
  entries: readonly unknown[],
): readonly PublicTeamMember[] {
  if (entries.length === 0) {
    throw new Error('Team collection must contain at least 1 member');
  }

  const seenIds = new Set<string>();
  const members = entries.map((entry) => {
    const parsed = teamMemberSchema.parse(unwrapEntryData(entry));
    if (seenIds.has(parsed.id)) {
      throw new Error(`Duplicate team member id: ${parsed.id}`);
    }
    seenIds.add(parsed.id);
    return toPublicTeamMember(parsed);
  });

  return sortByOrderAsc(members);
}

export function filterTeamMembers(
  members: readonly PublicTeamMember[],
  filter: TeamFilterKey,
): readonly PublicTeamMember[] {
  if (filter === 'all') {
    return members;
  }

  if (filter === 'inti') {
    return members.filter(
      (member) => member.division === 'lead' || member.division === 'inti',
    );
  }

  return members.filter((member) => member.division === filter);
}
