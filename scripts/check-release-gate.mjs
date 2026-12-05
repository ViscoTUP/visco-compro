import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import process from 'node:process';
import { gzipSync } from 'node:zlib';

const DIST_DIR = resolve('dist');
const MAX_JS_GZIP_BYTES = 30 * 1024;
const FORBIDDEN_PACKAGES = ['gsap', 'lenis'];

function walkFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...walkFiles(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

function targetExistsInDist(rawHref) {
  const clean = rawHref.split('#')[0]?.split('?')[0] ?? '/';
  if (clean === '/' || clean === '')
    return existsSync(join(DIST_DIR, 'index.html'));
  const rel = clean.replace(/^\/+/, '');
  return (
    existsSync(join(DIST_DIR, rel)) ||
    existsSync(join(DIST_DIR, rel, 'index.html')) ||
    existsSync(join(DIST_DIR, `${rel}.html`))
  );
}

function checkForbiddenDeps() {
  const pkg = JSON.parse(readFileSync(resolve('package.json'), 'utf-8'));
  const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };
  for (const name of FORBIDDEN_PACKAGES) {
    if (name in allDeps) {
      throw new Error(`Forbidden animation package found: ${name}`);
    }
  }
}

function checkJsBudget(files) {
  const totalJsGzip = files
    .filter((f) => f.endsWith('.js'))
    .reduce((sum, file) => sum + gzipSync(readFileSync(file)).byteLength, 0);

  if (totalJsGzip > MAX_JS_GZIP_BYTES) {
    throw new Error(
      `Client JS budget exceeded: ${totalJsGzip} > ${MAX_JS_GZIP_BYTES} bytes gzip`,
    );
  }
  return totalJsGzip;
}

function assertCleanHtml(htmlFile, brokenLinks) {
  const html = readFileSync(htmlFile, 'utf-8');
  const relPath = relative(DIST_DIR, htmlFile);

  for (const m of html.matchAll(/<script\b([^>]*)>/gi)) {
    const attrs = m[1] ?? '';
    if (!attrs.includes('src=') && !attrs.includes('application/ld+json')) {
      throw new Error(`Inline executable script found in ${relPath}`);
    }
  }

  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = m[1] ?? '/';
    if (!targetExistsInDist(href)) {
      brokenLinks.push(`${relPath} -> ${href}`);
    }
  }
}

function main() {
  if (!existsSync(DIST_DIR)) {
    throw new Error('dist/ directory not found. Run pnpm run build first.');
  }
  checkForbiddenDeps();
  const files = walkFiles(DIST_DIR);
  const totalJsGzip = checkJsBudget(files);
  const brokenLinks = [];

  for (const htmlFile of files.filter((f) => f.endsWith('.html'))) {
    assertCleanHtml(htmlFile, brokenLinks);
  }
  if (brokenLinks.length > 0) {
    throw new Error(
      `Broken internal links in dist:\n${brokenLinks.join('\n')}`,
    );
  }
  process.stdout.write(
    `Release gate passed: client JS ${totalJsGzip} B gzip, 0 inline scripts, 0 broken links.\n`,
  );
}

main();
