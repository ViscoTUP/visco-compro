import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  parseHeadersManifest,
  resolveAnalyticsBeacon,
} from '@/lib/release-hardening';
import { loadSiteContent, resolvePrimaryCta } from '@/lib/site-content';

const readText = (relativePath: string): string =>
  readFileSync(resolve(process.cwd(), relativePath), 'utf-8');

describe('Release hardening: security headers, analytics, UTM, and CI budgets', () => {
  it('AC-CP-SEC-01: ships public/_headers enforcing HSTS, strict script CSP without unsafe-inline, and frame-ancestors none', () => {
    const manifest = parseHeadersManifest(readText('public/_headers'));
    const rootHeaders = manifest['/*'];
    expect(rootHeaders).toBeDefined();
    expect(rootHeaders?.['Strict-Transport-Security']).toContain(
      'max-age=31536000',
    );
    expect(rootHeaders?.['X-Content-Type-Options']).toBe('nosniff');
    expect(rootHeaders?.['Referrer-Policy']).toBe(
      'strict-origin-when-cross-origin',
    );
    expect(rootHeaders?.['Permissions-Policy']).toContain('camera=()');
    expect(rootHeaders?.['X-Frame-Options']).toBe('DENY');

    const csp = rootHeaders?.['Content-Security-Policy'] ?? '';
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain('https://cloudflareinsights.com');

    const scriptSrc =
      csp
        .split(';')
        .map((part) => part.trim())
        .find((part) => part.startsWith('script-src')) ?? '';
    expect(scriptSrc).toContain("'self'");
    expect(scriptSrc).toContain('https://static.cloudflareinsights.com');
    expect(scriptSrc).not.toContain("'unsafe-inline'");
  });

  it('AC-CP-ANL-01: enables Cloudflare Web Analytics beacon strictly in production with non-empty token and attaches UTM source on LMS CTAs', () => {
    expect(resolveAnalyticsBeacon(false, 'token-abc')).toBeNull();
    expect(resolveAnalyticsBeacon(true, '')).toBeNull();
    expect(resolveAnalyticsBeacon(true, '   ')).toBeNull();

    const prodBeacon = resolveAnalyticsBeacon(true, ' cf-token-123 ');
    expect(prodBeacon).toEqual({
      src: 'https://static.cloudflareinsights.com/beacon.min.js',
      configJson: JSON.stringify({ token: 'cf-token-123' }),
    });

    const site = loadSiteContent(
      JSON.parse(readText('src/content/site.json')) as unknown,
    );
    const lmsCta = resolvePrimaryCta(
      { ...site, registrationOpen: true },
      'https://lms.visco.id/masuk',
    );
    expect(lmsCta.href).toBe(
      'https://lms.visco.id/masuk?utm_source=visco-compro',
    );

    const existingUtmCta = resolvePrimaryCta(
      { ...site, registrationOpen: true },
      'https://lms.visco.id/?utm_source=custom',
    );
    expect(existingUtmCta.href).toBe('https://lms.visco.id/?utm_source=custom');
  });

  it('AC-CP-PERF-01 & AC-CP-REL-01: enforces Lighthouse CI thresholds, Wrangler 404 static config, and pinned GSAP without Lenis', () => {
    const lhci = JSON.parse(readText('lighthouserc.json')) as {
      ci: {
        collect: { staticDistDir: string; url: string[] };
        assert: { assertions: Record<string, unknown> };
      };
    };
    expect(lhci.ci.collect.staticDistDir).toBe('./dist');
    expect(lhci.ci.collect.url).toEqual([
      'http://localhost/',
      'http://localhost/path/ai/',
    ]);
    expect(lhci.ci.assert.assertions).toMatchObject({
      'categories:performance': ['error', { minScore: 0.9 }],
      'categories:accessibility': ['error', { minScore: 0.95 }],
      'categories:best-practices': ['error', { minScore: 0.95 }],
      'categories:seo': ['error', { minScore: 0.95 }],
      'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
      'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
    });

    const wranglerRaw = readText('wrangler.jsonc').replace(
      /,\s*([}\]])/g,
      '$1',
    );
    const wrangler = JSON.parse(wranglerRaw) as {
      assets: { directory: string; not_found_handling: string };
      observability: { enabled: boolean; traces: { enabled: boolean } };
    };
    expect(wrangler.assets.directory).toBe('./dist');
    expect(wrangler.assets.not_found_handling).toBe('404-page');
    expect(wrangler.observability).toEqual({
      enabled: true,
      traces: { enabled: true },
    });

    const pkg = JSON.parse(readText('package.json')) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
    };
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    expect(deps['gsap']).toBe('3.15.1');
    expect(deps['lenis']).toBeUndefined();
  });
});
