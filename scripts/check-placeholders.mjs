import { error } from 'node:console';
import { resolve } from 'node:path';
import process from 'node:process';
import { scanDirectoriesForPlaceholders } from '../src/lib/placeholder-check.ts';

const targets = [resolve('src'), resolve('dist')];
const matches = await scanDirectoriesForPlaceholders(targets);

if (matches.length > 0) {
  error('Placeholder guard failed — ditemukan penanda [ISI]:');
  for (const m of matches) {
    error(`- ${m.filePath}:${m.lineNumber} -> ${m.matchedText}`);
  }
  process.exit(1);
}
