import { z } from 'astro/zod';
import {
  boundedText,
  nonEmptyText,
  sortByOrderAsc,
  unwrapEntryData,
  webUrlSchema,
} from '@/lib/content-primitives';
import { pathSlugSchema } from '@/lib/paths-content';

const MAX_PROJECT_SUMMARY_LENGTH = 140;

export const projectSchema = z.object({
  id: nonEmptyText,
  title: nonEmptyText,
  pathSlug: pathSlugSchema,
  builders: nonEmptyText,
  cohortLabel: nonEmptyText,
  summary: boundedText(MAX_PROJECT_SUMMARY_LENGTH),
  demoUrl: webUrlSchema.optional(),
  repoUrl: webUrlSchema.optional(),
  verified: z.boolean(),
  order: z.number().int().positive(),
});

export type ProjectEntry = z.infer<typeof projectSchema>;

export function loadVerifiedProjects(
  entries: readonly unknown[],
): readonly ProjectEntry[] {
  const seenIds = new Set<string>();
  const verified: ProjectEntry[] = [];

  for (const entry of entries) {
    const parsed = projectSchema.parse(unwrapEntryData(entry));
    if (seenIds.has(parsed.id)) {
      throw new Error(`Duplicate project id: ${parsed.id}`);
    }
    seenIds.add(parsed.id);
    if (parsed.verified) {
      verified.push(parsed);
    }
  }

  return sortByOrderAsc(verified);
}

export function hasVerifiedProjects(
  projects: readonly ProjectEntry[],
): boolean {
  return projects.length > 0;
}
