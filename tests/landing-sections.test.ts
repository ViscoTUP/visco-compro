import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadFaqItems } from '@/lib/faq-content';
import {
  buildFaqModel,
  buildJoinModel,
  buildLearningModel,
  buildShowcaseModel,
} from '@/lib/landing-sections';
import { loadPaths, PATH_SLUGS } from '@/lib/paths-content';
import { loadVerifiedProjects } from '@/lib/projects-content';
import { buildFinalCtaModel } from '@/lib/shell-navigation';
import { loadSiteContent } from '@/lib/site-content';

function readContentJson(relativePath: string): unknown {
  return JSON.parse(
    readFileSync(resolve(process.cwd(), 'src/content', relativePath), 'utf-8'),
  ) as unknown;
}

describe('Landing sections: approach, optional showcase, join steps, FAQ, and final CTA', () => {
  const site = loadSiteContent(readContentJson('site.json'));
  const paths = loadPaths(
    PATH_SLUGS.map((slug) => readContentJson(`paths/${slug}.json`)),
  );
  const faq = loadFaqItems(readContentJson('faq.json') as unknown[]);

  it('AC-CP-HOME-02: builds 3-step learning approach stepper and vision/mission from site content', () => {
    const approach = buildLearningModel(site);

    expect(approach.eyebrow).toBe('01 · PENDEKATAN BELAJAR');
    expect(approach.steps).toHaveLength(3);
    expect(approach.steps.map((step) => step.stepNumber)).toEqual([
      '01',
      '02',
      '03',
    ]);
    expect(approach.steps.map((step) => step.title)).toEqual([
      'Fondasi dulu',
      'Praktik terarah',
      'Akselerasi AI & Karya',
    ]);
    expect(approach.statements).toEqual([
      ['Visi', site.aboutVision],
      ['Misi', site.aboutMission],
    ]);
  });

  it('AC-CP-HOME-04: omits showcase section when verified projects count is zero and builds sorted cards when non-empty', () => {
    const realProjects = loadVerifiedProjects(
      readContentJson('projects.json') as unknown[],
    );
    expect(buildShowcaseModel(realProjects, paths)).toBeNull();

    const verifiedProjects = loadVerifiedProjects([
      {
        id: 'proj-2',
        title: 'Asisten Dokumen RAG',
        pathSlug: 'ai',
        builders: 'Tim Batch 1 AI',
        cohortLabel: 'Batch 1',
        summary:
          'Aplikasi tanya-jawab dokumen akademik memakai Python dan Langflow.',
        demoUrl: 'https://example.com/rag',
        verified: true,
        order: 2,
      },
      {
        id: 'proj-draft',
        title: 'Draft Belum Verifikasi',
        pathSlug: 'web-development',
        builders: 'Peserta Uji',
        cohortLabel: 'Batch 1',
        summary: 'Proyek belum diverifikasi mentor.',
        verified: false,
        order: 1,
      },
      {
        id: 'proj-1',
        title: 'Peta Kurikulum IF',
        pathSlug: 'web-development',
        builders: 'Tim Batch 1 Web',
        cohortLabel: 'Batch 1',
        summary:
          'Web interaktif penelusuran mata kuliah dan prasyarat prodi IF.',
        repoUrl: 'https://github.com/visco/peta-kurikulum',
        verified: true,
        order: 1,
      },
    ]);

    const showcase = buildShowcaseModel(verifiedProjects, paths);
    expect(showcase).not.toBeNull();
    expect(showcase?.items.map((item) => item.id)).toEqual([
      'proj-1',
      'proj-2',
    ]);
    expect(showcase?.items[0]?.pathName).toBe(
      paths.find((p) => p.slug === 'web-development')?.name,
    );
    expect(showcase?.items[0]?.style).toEqual([
      'bg-path-web',
      'bg-path-web-tint',
    ]);

    const indexSource = readFileSync(
      resolve(process.cwd(), 'src/pages/index.astro'),
      'utf-8',
    );
    const showcaseSource = readFileSync(
      resolve(process.cwd(), 'src/components/ShowcaseSection.astro'),
      'utf-8',
    );
    expect(indexSource).toContain('showcase && <ShowcaseSection');
    expect(showcaseSource).toContain('showcase && (');
  });

  it('AC-CP-HOME-05: builds join steps, requirements checklist, and Google Form member CTA', () => {
    const joinNoShowcase = buildJoinModel(
      {
        ...site,
        memberRecruitmentOpen: true,
        memberFormUrl: 'https://forms.gle/visco-oprec-2026',
        registrationOpen: true,
      },
      'https://lms.visco.id',
      false,
    );
    expect(joinNoShowcase.eyebrow).toBe('03 · CARA GABUNG');

    const faqNoShowcase = buildFaqModel(faq, false);
    expect(faqNoShowcase.eyebrow).toBe('04 · FAQ');

    const join = buildJoinModel(
      {
        ...site,
        memberRecruitmentOpen: true,
        memberFormUrl: 'https://forms.gle/visco-oprec-2026',
        registrationOpen: true,
      },
      'https://lms.visco.id',
    );

    expect(join.eyebrow).toBe('04 · CARA GABUNG');
    expect(join.steps).toHaveLength(3);
    expect(join.steps.map((step) => step.stepNumber)).toEqual([
      '01',
      '02',
      '03',
    ]);
    expect(join.requirements).toHaveLength(3);
    expect(join.memberCta).toEqual({
      label: site.memberFormLabel,
      href: 'https://forms.gle/visco-oprec-2026',
      isExternal: true,
    });
    expect(join.lmsCta?.label).toBe('Masuk LMS');
    expect(join.note).toContain('lebih dari satu Path');
    expect(join.note).toContain('LMS');
    expect(join.note).toContain('@visco.tup');
  });

  it('AC-CP-HOME-06 & AC-CP-A11Y-02: builds ordered FAQ data and semantic accordion markup with scaleY(-1) chevron', () => {
    const faqModel = buildFaqModel(faq);
    expect(faqModel.items).toHaveLength(5);
    expect(faqModel.items.map((item) => item.order)).toEqual([1, 2, 3, 4, 5]);

    const faqSource = readFileSync(
      resolve(process.cwd(), 'src/components/FaqSection.astro'),
      'utf-8',
    );
    const css = readFileSync(
      resolve(process.cwd(), 'src/styles/global.css'),
      'utf-8',
    );

    expect(faqSource).toContain('<button');
    expect(faqSource).toContain('aria-expanded=');
    expect(faqSource).toContain('aria-controls=');
    expect(faqSource).toContain('max-w-[760px]');
    expect(faqSource).toContain('#E2E8F0');
    expect(faqSource).toContain('landing-sec');
    expect(css).toContain('py-16 lg:py-20');
    expect(css).toContain('.t-accordion-panel');
    expect(css).toContain('scaleY(-1)');
  });

  it('AC-CP-HOME-07: switches final CTA by memberRecruitmentOpen, keeps optional LMS link, and enforces spacing above footer', () => {
    const closed = buildFinalCtaModel(
      { ...site, memberRecruitmentOpen: false, registrationOpen: false },
      'https://lms.visco.id',
    );
    expect(closed.cta).toEqual({
      label: site.memberClosedLabel,
      href: site.fallbackCtaUrl,
      isExternal: true,
    });
    expect(closed.lmsCta).toBeNull();

    const open = buildFinalCtaModel(
      {
        ...site,
        memberRecruitmentOpen: true,
        memberFormUrl: 'https://forms.gle/visco-oprec-2026',
        registrationOpen: true,
      },
      'https://lms.visco.id/batch',
    );
    expect(open.cta).toEqual({
      label: site.memberFormLabel,
      href: 'https://forms.gle/visco-oprec-2026',
      isExternal: true,
    });
    expect(open.lmsCta).toEqual({
      label: 'Masuk LMS',
      href: 'https://lms.visco.id/batch?utm_source=visco-compro',
      isExternal: true,
    });

    const ctaSource = readFileSync(
      resolve(process.cwd(), 'src/components/FinalCtaSection.astro'),
      'utf-8',
    );
    const css = readFileSync(
      resolve(process.cwd(), 'src/styles/global.css'),
      'utf-8',
    );

    expect(ctaSource).toContain('pb-[56px]');
    expect(ctaSource).toContain('lg:pb-[88px]');
    expect(ctaSource).toContain('bg-brand-dark');
    expect(css).toContain('--gradient-brand-dark');
  });
});
