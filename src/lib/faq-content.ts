import { z } from 'astro/zod';
import {
  nonEmptyText,
  sortByOrderAsc,
  unwrapEntryData,
} from '@/lib/content-primitives';

export const faqItemSchema = z.object({
  id: nonEmptyText,
  question: nonEmptyText,
  answer: nonEmptyText,
  order: z.number().int().positive(),
});

export type FaqItem = z.infer<typeof faqItemSchema>;

export function loadFaqItems(entries: readonly unknown[]): readonly FaqItem[] {
  if (entries.length === 0) {
    throw new Error('FAQ collection must contain at least 1 entry');
  }

  const seenIds = new Set<string>();
  const parsedItems = entries.map((entry) => {
    const parsed = faqItemSchema.parse(unwrapEntryData(entry));
    if (seenIds.has(parsed.id)) {
      throw new Error(`Duplicate FAQ id: ${parsed.id}`);
    }
    seenIds.add(parsed.id);
    return parsed;
  });

  return sortByOrderAsc(parsedItems);
}
