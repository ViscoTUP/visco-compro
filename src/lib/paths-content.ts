import { z } from 'astro/zod';
import {
  boundedText,
  nonEmptyText,
  sortByOrderAsc,
  unwrapEntryData,
} from '@/lib/content-primitives';

export const PATH_SLUGS = [
  'ui-ux',
  'web-development',
  'mobile-development',
  'ai',
] as const;

const PATH_THEME_TOKENS = [
  'path-uiux',
  'path-web',
  'path-mobile',
  'path-ai',
] as const;

const MAX_PATH_SUMMARY_LENGTH = 140;

export const pathSlugSchema = z.enum(PATH_SLUGS);

export const pathSchema = z.object({
  slug: pathSlugSchema,
  name: nonEmptyText,
  order: z.number().int().positive(),
  summary: boundedText(MAX_PATH_SUMMARY_LENGTH),
  iconKey: nonEmptyText,
  themeToken: z.enum(PATH_THEME_TOKENS),
  intro: nonEmptyText,
  previewTitle: nonEmptyText.optional(),
  foundations: z.array(nonEmptyText).min(1),
  practice: z.array(nonEmptyText).min(1),
  aiAcceleration: z.array(nonEmptyText).min(1),
  outputs: z.array(nonEmptyText).min(1),
  tools: z.array(nonEmptyText).min(1),
  prerequisites: z.array(nonEmptyText).min(1),
});

export type PathSlug = z.infer<typeof pathSlugSchema>;
export type PathEntry = z.infer<typeof pathSchema>;

function assertAllRequiredPaths(paths: readonly PathEntry[]): void {
  const seen = new Set<PathSlug>();
  for (const item of paths) {
    if (seen.has(item.slug)) {
      throw new Error(`Duplicate path slug: ${item.slug}`);
    }
    seen.add(item.slug);
  }

  const missing = PATH_SLUGS.filter((slug) => !seen.has(slug));
  if (missing.length > 0) {
    throw new Error(`Missing required paths: ${missing.join(', ')}`);
  }
}

export function loadPaths(entries: readonly unknown[]): readonly PathEntry[] {
  const parsed = entries.map((entry) =>
    pathSchema.parse(unwrapEntryData(entry)),
  );
  assertAllRequiredPaths(parsed);
  return sortByOrderAsc(parsed);
}

export function findPathBySlug(
  paths: readonly PathEntry[],
  slug: string,
): PathEntry | undefined {
  return paths.find((item) => item.slug === slug);
}
