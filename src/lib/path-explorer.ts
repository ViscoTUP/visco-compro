import { findPathBySlug as bySlug, type PathEntry } from '@/lib/paths-content';
import { resolvePrimaryCta, type SiteContent } from '@/lib/site-content';

const PATH_META = {
  'ui-ux': [
    'UI/UX',
    'bg-path-uiux',
    'bg-path-uiux-tint',
    'M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.586 7.586',
    'visco-kit.fig · Auto Layout',
    'Figma · WCAG AA',
    ['Frame Hero', 'Card Path', 'Button CTA'],
    'Prototype & Tokens',
    'Gap: 16px · Radius: 12px\nFill: #1B4EF5 · Contrast >= 4.5:1',
  ],
  'web-development': [
    'Web Dev',
    'bg-path-web',
    'bg-path-web-tint',
    'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20ZM2 12h20M12 2a14.5 14.5 0 0 1 0 20 14.5 14.5 0 0 1 0-20Z',
    'app.visco.local/paths',
    'REST API · 200 OK',
    ['Nav Responsive', 'Grid Card', 'Zod Schema'],
    'GET /api/paths',
    '{"slug":"web-dev","tested":true}\nDeploy: Cloudflare Static',
  ],
  'mobile-development': [
    'Mobile Dev',
    'bg-path-mobile',
    'bg-path-mobile-tint',
    'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM12 18h.01',
    'Visco Mobile · Flutter',
    'Android · Material 3',
    ['AppBar Visco', 'Modul 01 · Widget', 'Buka Batch CTA'],
    'Flutter Phone UI',
    'State · REST API sync\nTouch target >= 44px · Cache',
  ],
  ai: [
    'AI',
    'bg-path-ai',
    'bg-path-ai-tint',
    'M6 6h12v12H6zM9 9h6v6H9zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4',
    'rag_pipeline.py · Langflow',
    'Python + Langflow RAG',
    ['PDF Loader', 'Vector Embed', 'Langflow LLM'],
    'RAG Q&A Output',
    'Q: Syarat daftar Batch?\nA: Mahasiswa IF TUP [panduan.pdf]',
  ],
} as const;
const toBase = (p: PathEntry) => {
  const [tabLabel, dot, tintClass, icon, ...mockup] = PATH_META[p.slug];
  return {
    tabLabel,
    dot,
    tintClass,
    icon,
    mockup,
    layers: [
      ['01', 'Fondasi', p.foundations],
      ['02', 'Praktik', p.practice],
      ['03', 'Akselerasi AI', p.aiAcceleration],
    ] as const,
    lists: [
      ['Hasil Akhir', p.outputs],
      ['Tools yang Dipakai', p.tools],
      ['Skill Dasar Minimal', p.prerequisites],
    ] as const,
  };
};
export const findPathBySlug = (p: readonly PathEntry[], s: string) =>
  bySlug(p, s) ?? null;
export const getPathStaticParams = (paths: readonly PathEntry[]) =>
  paths.map((path) => ({ params: { slug: path.slug } }));
export const buildPathExplorerModel = (paths: readonly PathEntry[]) =>
  paths.map((p) => ({
    ...p,
    ...toBase(p),
    detailHref: `/path/${p.slug}`,
  }));
export function buildPathDetailModel(
  paths: readonly PathEntry[],
  slug: string,
  site: SiteContent,
  lmsUrl: string,
) {
  const path = findPathBySlug(paths, slug);
  if (!path) return null;
  return {
    path,
    ...toBase(path),
    previewHeading: path.previewTitle ?? `Contoh Karya ${path.name}`,
    batchNote: 'Jadwal Batch diumumkan di LMS.',
    cta: resolvePrimaryCta(site, lmsUrl),
  };
}
export type PathExplorerModel = ReturnType<typeof buildPathExplorerModel>;
export type PathDetail = NonNullable<ReturnType<typeof buildPathDetailModel>>;
