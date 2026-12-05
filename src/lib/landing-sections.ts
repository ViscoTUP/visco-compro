import type { FaqItem } from '@/lib/faq-content';
import type { PathEntry, PathSlug } from '@/lib/paths-content';
import { hasVerifiedProjects, type ProjectEntry } from '@/lib/projects-content';
import type { SiteContent } from '@/lib/site-content';

const PATH_STYLES: Record<PathSlug, readonly [string, string]> = {
  'ui-ux': ['bg-path-uiux', 'bg-path-uiux-tint'],
  'web-development': ['bg-path-web', 'bg-path-web-tint'],
  'mobile-development': ['bg-path-mobile', 'bg-path-mobile-tint'],
  ai: ['bg-path-ai', 'bg-path-ai-tint'],
};
export const buildLearningModel = (site: SiteContent) => ({
  eyebrow: 'PENDEKATAN BELAJAR',
  heading: 'Pahami cara kerjanya sebelum ngebut pakai AI',
  steps: site.learningSteps,
  statements: [
    ['Visi', site.aboutVision],
    ['Misi', site.aboutMission],
  ] as const,
});
export const buildShowcaseModel = (
  projects: readonly ProjectEntry[],
  paths: readonly PathEntry[],
) => {
  if (!hasVerifiedProjects(projects)) return null;
  const names = new Map(paths.map((item) => [item.slug, item.name]));
  return {
    eyebrow: 'KARYA ANGGOTA',
    heading: 'Yang sudah dibangun di Visco',
    items: projects.map((p) => ({
      ...p,
      pathName: names.get(p.pathSlug) ?? p.pathSlug,
      style: PATH_STYLES[p.pathSlug],
      links: [
        ...(p.demoUrl ? [['Lihat Demo', p.demoUrl] as const] : []),
        ...(p.repoUrl ? [['Lihat Repo', p.repoUrl] as const] : []),
      ],
    })),
  };
};
export const buildJoinModel = (site: SiteContent) => ({
  eyebrow: 'CARA GABUNG',
  heading: 'Mulai ikut Batch dalam tiga langkah',
  steps: site.joinSteps,
  note: site.joinNote,
});
export const buildFaqModel = (items: readonly FaqItem[]) => ({
  eyebrow: 'FAQ',
  heading: 'Pertanyaan yang sering ditanyakan',
  items,
});
export type LearningModel = ReturnType<typeof buildLearningModel>;
export type ShowcaseModel = NonNullable<ReturnType<typeof buildShowcaseModel>>;
export type JoinModel = ReturnType<typeof buildJoinModel>;
export type FaqModel = ReturnType<typeof buildFaqModel>;
