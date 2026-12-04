import { z } from 'astro/zod';
import { findPlaceholdersInText } from './placeholder-check';

function hasNoPlaceholder(value: string): boolean {
  return findPlaceholdersInText('content', value).length === 0;
}

export const nonEmptyText = z
  .string()
  .trim()
  .min(1, 'Field must not be empty')
  .refine(hasNoPlaceholder, {
    message: 'Content must not contain unreplaced placeholder markers',
  });

export function boundedText(maxLength: number) {
  return nonEmptyText.max(maxLength, `Must be at most ${maxLength} characters`);
}

export const webUrlSchema = z.httpUrl('Must be a valid http(s) URL');

export const ctaLinkSchema = z.url({
  protocol: /^(https?|mailto)$/,
  error: 'Must be a valid http(s) or mailto URL',
});

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function unwrapEntryData(entry: unknown): unknown {
  if (!isRecord(entry) || !('data' in entry) || !isRecord(entry.data)) {
    return entry;
  }

  if (typeof entry.id === 'string' && !('id' in entry.data)) {
    return { id: entry.id, ...entry.data };
  }

  return entry.data;
}

export function sortByOrderAsc<T extends { readonly order: number }>(
  items: readonly T[],
): readonly T[] {
  return [...items].sort((left, right) => left.order - right.order);
}
