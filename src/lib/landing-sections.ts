import type { FaqItem } from '@/lib/faq-content';
import type { PathEntry, PathSlug } from '@/lib/paths-content';
import { hasVerifiedProjects, type ProjectEntry } from '@/lib/projects-content';
import {
  resolveMemberJoinCta,
  resolvePrimaryCta,
  type SiteContent,
} from '@/lib/site-content';

const PATH_STYLES: Record<PathSlug, readonly [string, string]> = {
  'ui-ux': ['bg-path-uiux', 'bg-path-uiux-tint'],
  'web-development': ['bg-path-web', 'bg-path-web-tint'],
  'mobile-development': ['bg-path-mobile', 'bg-path-mobile-tint'],
  ai: ['bg-path-ai', 'bg-path-ai-tint'],
};
const LEARNING_STAGES = [
  {
    code: '01 · Fondasi',
    badge: 'Konsep Inti',
    items: [
      'Tata letak semantik & WCAG AA',
      'TypeScript strict & REST API',
      'Arsitektur state & LLM dasar',
    ],
    note: 'Memahami bagaimana sistem bekerja sebelum menyentuh prompt.',
  },
  {
    code: '02 · Praktik',
    badge: 'Review Mentor',
    items: [
      'Modul bertahap per Batch di LMS',
      'Umpan balik langsung dari Mentor Path',
      'Latihan memecah tugas ke komponen kecil',
    ],
    note: 'Setiap baris kode dan rancangan diuji dan ditinjau sesama builder.',
  },
  {
    code: '03 · Akselerasi AI',
    badge: 'Karya Nyata',
    items: [
      'Audit diff & edge-case dengan AI',
      'Debugging cepat dan unit test Vitest',
      'Satu Karya terverifikasi siap tayang',
    ],
    note: 'AI dipakai untuk mempercepat eksekusi—bukan menebak tanpa paham.',
  },
] as const;

export const buildLearningModel = (site: SiteContent) => ({
  eyebrow: '01 · PENDEKATAN BELAJAR',
  heading: 'Pahami cara kerjanya sebelum ngebut pakai AI',
  steps: site.learningSteps,
  stages: LEARNING_STAGES,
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
    eyebrow: '03 · KARYA ANGGOTA',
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
export const buildJoinModel = (
  site: SiteContent,
  lmsUrl = '',
  hasShowcase = true,
) => ({
  eyebrow: hasShowcase ? '04 · CARA GABUNG' : '03 · CARA GABUNG',
  heading: 'Gabung komunitas dan ikuti Batch belajarmu',
  steps: site.joinSteps,
  note: site.joinNote,
  requirements: [
    'Mahasiswa aktif S1 Teknik Informatika TUP',
    'Gratis tanpa biaya keanggotaan',
    'Fokus 1 Path saat Bootcamp, akses materi > 1 Path di LMS',
  ] as const,
  memberCta: resolveMemberJoinCta(site),
  memberRecruitmentOpen:
    site.recruitmentMode !== 'closed' || site.memberRecruitmentOpen,
  recruitmentMode: site.recruitmentMode,
  lmsCta:
    site.registrationOpen && lmsUrl.trim().length > 0
      ? resolvePrimaryCta(site, lmsUrl)
      : null,
});
export const buildFaqModel = (
  items: readonly FaqItem[],
  hasShowcase = true,
) => ({
  eyebrow: hasShowcase ? '05 · FAQ' : '04 · FAQ',
  heading: 'Pertanyaan yang sering ditanyakan',
  items,
});
export type LearningModel = ReturnType<typeof buildLearningModel>;
export type ShowcaseModel = NonNullable<ReturnType<typeof buildShowcaseModel>>;
export type JoinModel = ReturnType<typeof buildJoinModel>;
export type FaqModel = ReturnType<typeof buildFaqModel>;
