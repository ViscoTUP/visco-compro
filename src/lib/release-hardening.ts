export interface AnalyticsBeaconConfig {
  readonly src: string;
  readonly configJson: string;
}

export function resolveAnalyticsBeacon(
  isProd: boolean,
  token?: string,
): AnalyticsBeaconConfig | null {
  const trimmed = token?.trim();
  if (!isProd || !trimmed) {
    return null;
  }

  return {
    src: 'https://static.cloudflareinsights.com/beacon.min.js',
    configJson: JSON.stringify({ token: trimmed }),
  };
}

export function parseHeadersManifest(
  rawText: string,
): Record<string, Record<string, string>> {
  const result: Record<string, Record<string, string>> = {};
  let currentPath: string | null = null;

  for (const rawLine of rawText.split(/\r?\n/)) {
    if (!rawLine.trim() || rawLine.trim().startsWith('#')) continue;
    if (!/^\s/.test(rawLine)) {
      currentPath = rawLine.trim();
      result[currentPath] = result[currentPath] ?? {};
      continue;
    }
    if (!currentPath) continue;
    const colonIdx = rawLine.indexOf(':');
    if (colonIdx <= 0) continue;
    const key = rawLine.slice(0, colonIdx).trim();
    const val = rawLine.slice(colonIdx + 1).trim();
    const bucket = result[currentPath];
    if (bucket) bucket[key] = val;
  }

  return result;
}
