import { z } from 'astro/zod';
import {
  nonEmptyText,
  sortByOrderAsc,
  unwrapEntryData,
} from '@/lib/content-primitives';
import { APPLICANT_DIVISIONS } from '@/lib/registration';
import { resolveMemberJoinCta, type SiteContent } from '@/lib/site-content';

export const DIVISION_SLUGS = APPLICANT_DIVISIONS;
type DivisionSlug = (typeof DIVISION_SLUGS)[number];

export const divisionSchema = z.object({
  id: nonEmptyText,
  slug: z.enum(DIVISION_SLUGS),
  name: nonEmptyText,
  category: z.enum(['teknikal', 'operasional', 'administrasi']),
  summary: nonEmptyText.max(160),
  tupoksi: z.array(nonEmptyText).min(3).max(6),
  criteria: z.array(nonEmptyText).min(2).max(5),
  outputs: z.array(nonEmptyText).min(2).max(4),
  order: z.number().int().positive(),
});

export type DivisionEntry = z.infer<typeof divisionSchema>;

export function loadDivisions(
  entries: readonly unknown[],
): readonly DivisionEntry[] {
  const seen = new Set<DivisionSlug>();
  const parsed = entries.map((entry) => {
    const item = divisionSchema.parse(unwrapEntryData(entry));
    if (seen.has(item.slug)) {
      throw new Error(`Duplicate division slug: ${item.slug}`);
    }
    seen.add(item.slug);
    return item;
  });
  for (const required of DIVISION_SLUGS) {
    if (!seen.has(required)) {
      throw new Error(`Missing required division: ${required}`);
    }
  }
  return sortByOrderAsc(parsed);
}

export function getDivisionStaticParams(divisions: readonly DivisionEntry[]) {
  return divisions.map((d) => ({ params: { slug: d.slug } }));
}

export function buildDivisionDetailModel(
  divisions: readonly DivisionEntry[],
  slug: string,
  site: SiteContent,
) {
  const division = divisions.find((d) => d.slug === slug);
  if (!division) return null;
  const categoryLabel =
    division.category === 'teknikal'
      ? 'DIVISI TEKNIKAL'
      : division.category === 'operasional'
        ? 'DIVISI OPERASIONAL'
        : 'BIDANG ADMINISTRASI';
  return {
    division,
    categoryLabel,
    otherDivisions: divisions.filter((d) => d.slug !== slug),
    cta: resolveMemberJoinCta(site),
  };
}
