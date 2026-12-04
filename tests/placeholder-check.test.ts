import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  findPlaceholdersInText,
  scanDirectoriesForPlaceholders,
} from '@/lib/placeholder-check';

const tempDirs: string[] = [];

afterEach(async () => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) {
      await rm(dir, { recursive: true, force: true });
    }
  }
});

describe('AC-CP-REL-01: Placeholder guard check:placeholders', () => {
  it('detects [ISI] and [ISI: ...] markers with accurate line numbers', () => {
    const sample = [
      'Baris normal Bahasa Indonesia',
      'Judul: [ISI]',
      'Deskripsi: [ISI: ringkasan path]',
    ].join('\n');

    const hits = findPlaceholdersInText('src/content/sample.md', sample);
    expect(hits).toEqual([
      {
        filePath: 'src/content/sample.md',
        lineNumber: 2,
        matchedText: '[ISI]',
      },
      {
        filePath: 'src/content/sample.md',
        lineNumber: 3,
        matchedText: '[ISI: ringkasan path]',
      },
    ]);
  });

  it('ignores valid finalized content without [ISI] markers', () => {
    const clean = 'Visco adalah komunitas mahasiswa S1 Teknik Informatika TUP.';
    expect(findPlaceholdersInText('src/pages/index.astro', clean)).toEqual([]);
  });

  it('scans directories recursively, ignores missing dirs, and flags dirty files', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'visco-placeholder-'));
    tempDirs.push(dir);

    await writeFile(join(dir, 'clean.md'), 'Konten siap rilis', 'utf8');
    await writeFile(join(dir, 'draft.astro'), '<p>[ISI]</p>', 'utf8');

    const hits = await scanDirectoriesForPlaceholders([
      dir,
      join(dir, 'missing-dir'),
    ]);
    expect(hits).toHaveLength(1);
    expect(hits[0]?.matchedText).toBe('[ISI]');
    expect(hits[0]?.lineNumber).toBe(1);
  });

  it('passes cleanly on the repository src directory', async () => {
    const hits = await scanDirectoriesForPlaceholders([resolve('src')]);
    expect(hits).toEqual([]);
  });
});
