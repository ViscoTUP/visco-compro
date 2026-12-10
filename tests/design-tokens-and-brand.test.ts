import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const MAX_SVG_BYTES = 15 * 1024;

describe('AC-CP-UI-01 & AC-CP-PERF-01: Design tokens, motion guard, and SVG brand assets', () => {
  it('AC-CP-UI-01: keeps verified brand palette, typography, transitions.dev tokens, and reduced-motion guard in src/styles/tokens.css', async () => {
    const tokens = await readFile(resolve('src/styles/tokens.css'), 'utf8');

    expect(tokens).toMatch(/--color-navy-900:\s*#1135a7/i);
    expect(tokens).toMatch(/--color-primary-700:\s*#1b4ef5/i);
    expect(tokens).toMatch(/--color-primary-300:\s*#77aefd/i);
    expect(tokens).toMatch(/--color-accent-200:\s*#edb3fd/i);
    expect(tokens).toMatch(/--font-heading:[\s\S]*Plus Jakarta Sans/);
    expect(tokens).toMatch(/--font-body:[\s\S]*Inter/);
    expect(tokens).toMatch(/--font-mono:[\s\S]*JetBrains Mono/);
    expect(tokens).toContain('--duration-fast: 250ms');
    expect(tokens).toContain('--ease-smooth-out:');
    expect(tokens).toContain('@media (prefers-reduced-motion: reduce)');
  });

  it('AC-CP-PERF-01: keeps self-hosted latin fonts and pinned GSAP without Lenis dependencies', async () => {
    const pkgRaw = await readFile(resolve('package.json'), 'utf8');
    const pkg = JSON.parse(pkgRaw) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };

    expect(deps['@fontsource/plus-jakarta-sans']).toBe('5.3.0');
    expect(deps['@fontsource/inter']).toBe('5.3.0');
    expect(deps['@fontsource/jetbrains-mono']).toBe('5.3.0');
    expect(deps['tailwindcss']).toBe('4.3.5');
    expect(deps['@tailwindcss/vite']).toBe('4.3.5');
    expect(deps['gsap']).toBe('3.15.1');
    expect(deps['lenis']).toBeUndefined();
  });

  it('AC-CP-UI-01: provides optimized Visco SVG brand marks under 15 KB each', async () => {
    const svgPaths = [
      'public/brand/visco-mark.svg',
      'public/brand/visco-wordmark.svg',
      'public/favicon.svg',
    ];

    for (const relPath of svgPaths) {
      const fullPath = resolve(relPath);
      const info = await stat(fullPath);
      const xml = await readFile(fullPath, 'utf8');

      expect(info.size).toBeGreaterThan(100);
      expect(info.size).toBeLessThan(MAX_SVG_BYTES);
      expect(xml).toContain('<svg');
      expect(xml).toContain('</svg>');
    }
  });
});
