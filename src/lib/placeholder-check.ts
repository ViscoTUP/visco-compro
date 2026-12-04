import { readdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

export interface PlaceholderMatch {
  readonly filePath: string;
  readonly lineNumber: number;
  readonly matchedText: string;
}

const SCANNABLE_EXTENSIONS = new Set([
  '.astro',
  '.html',
  '.json',
  '.md',
  '.mdx',
  '.ts',
  '.tsx',
  '.yaml',
  '.yml',
]);

const SKIPPED_DIRS = new Set(['.astro', '.git', 'node_modules']);

// Case-sensitive marker matching PRD-compro.md AC-CP-REL-01 (`[ISI]` or `[ISI: ...]`).
const PLACEHOLDER_REGEX = /\[ISI(?::[^\]]*|\s+[^\]]*)?\]/g;

/** Finds all `[ISI]` placeholder markers in a single file's text. */
export function findPlaceholdersInText(
  filePath: string,
  content: string,
): readonly PlaceholderMatch[] {
  const matches: PlaceholderMatch[] = [];
  const lines = content.split(/\r?\n/);

  for (let idx = 0; idx < lines.length; idx += 1) {
    const line = lines[idx] ?? '';
    for (const hit of line.matchAll(PLACEHOLDER_REGEX)) {
      matches.push({
        filePath,
        lineNumber: idx + 1,
        matchedText: hit[0],
      });
    }
  }

  return matches;
}

async function collectFiles(dir: string): Promise<readonly string[]> {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch (err) {
    const code = err instanceof Error && 'code' in err ? err.code : undefined;
    if (code === 'ENOENT') {
      return [];
    }
    throw err;
  }

  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIPPED_DIRS.has(entry.name)) {
        files.push(...(await collectFiles(fullPath)));
      }
      continue;
    }

    if (shouldScanFile(entry.name)) {
      files.push(fullPath);
    }
  }

  return files;
}

function shouldScanFile(fileName: string): boolean {
  if (fileName.endsWith('.test.ts') || fileName === 'placeholder-check.ts') {
    return false;
  }
  return SCANNABLE_EXTENSIONS.has(extname(fileName).toLowerCase());
}

/** Scans directories recursively and returns all `[ISI]` placeholder hits. */
export async function scanDirectoriesForPlaceholders(
  directories: readonly string[],
): Promise<readonly PlaceholderMatch[]> {
  const results: PlaceholderMatch[] = [];

  for (const dir of directories) {
    const files = await collectFiles(dir);
    for (const filePath of files) {
      const content = await readFile(filePath, 'utf8');
      results.push(...findPlaceholdersInText(filePath, content));
    }
  }

  return results;
}
