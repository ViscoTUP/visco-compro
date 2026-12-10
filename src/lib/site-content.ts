import { z } from 'astro/zod';
import {
  ctaLinkSchema,
  nonEmptyText,
  unwrapEntryData,
  webUrlSchema,
} from '@/lib/content-primitives';

const stepItemSchema = z.object({
  stepNumber: nonEmptyText,
  title: nonEmptyText,
  text: nonEmptyText,
});

const socialLinksSchema = z.object({
  instagram: webUrlSchema,
  linkedin: webUrlSchema.optional(),
  github: webUrlSchema.optional(),
});

export const RECRUITMENT_MODES = ['closed', 'peserta', 'pengurus'] as const;
export type RecruitmentMode = (typeof RECRUITMENT_MODES)[number];

export const siteSchema = z
  .object({
    heroBadge: nonEmptyText,
    heroTitlePrimary: nonEmptyText,
    heroTitleAccent: nonEmptyText,
    heroSubtitle: nonEmptyText,
    heroMicrocopy: nonEmptyText,
    learningSteps: z.tuple([stepItemSchema, stepItemSchema, stepItemSchema]),
    aboutVision: nonEmptyText,
    aboutMission: nonEmptyText,
    joinSteps: z.tuple([stepItemSchema, stepItemSchema, stepItemSchema]),
    joinNote: nonEmptyText,
    recruitmentMode: z.enum(RECRUITMENT_MODES).default('closed'),
    memberRecruitmentOpen: z.boolean(),
    memberFormLabel: nonEmptyText,
    memberClosedLabel: nonEmptyText,
    memberFormUrl: webUrlSchema.optional(),
    registrationOpen: z.boolean(),
    fallbackCtaLabel: nonEmptyText,
    fallbackCtaUrl: ctaLinkSchema,
    contactEmail: z.email('Must be a valid email address'),
    socials: socialLinksSchema,
    footerDisclaimer: nonEmptyText,
  })
  .superRefine((data, ctx) => {
    if (data.memberRecruitmentOpen && !data.memberFormUrl) {
      ctx.addIssue({
        code: 'custom',
        path: ['memberFormUrl'],
        message: 'memberFormUrl wajib diisi saat memberRecruitmentOpen = true',
      });
    }
  });

export type SiteContent = z.infer<typeof siteSchema>;

export interface PrimaryCta {
  readonly label: string;
  readonly href: string;
  readonly isExternal: boolean;
}

export function loadSiteContent(input: unknown): SiteContent {
  if (!Array.isArray(input)) {
    return siteSchema.parse(unwrapEntryData(input));
  }

  if (input.length !== 1) {
    throw new Error(
      `Expected exactly 1 site content entry, received ${input.length}`,
    );
  }

  return siteSchema.parse(unwrapEntryData(input[0]));
}

function appendUtmSource(rawUrl: string): string {
  const parsed = new URL(rawUrl);
  if (!parsed.searchParams.has('utm_source')) {
    parsed.searchParams.set('utm_source', 'visco-compro');
  }
  return parsed.toString();
}

export function resolvePrimaryCta(
  site: SiteContent,
  lmsUrl: string,
): PrimaryCta {
  const trimmedLmsUrl = lmsUrl.trim();
  if (site.registrationOpen && trimmedLmsUrl.length > 0) {
    return {
      label: 'Masuk LMS',
      href: appendUtmSource(trimmedLmsUrl),
      isExternal: true,
    };
  }

  return {
    label: site.fallbackCtaLabel,
    href: site.fallbackCtaUrl,
    isExternal: !site.fallbackCtaUrl.startsWith('mailto:'),
  };
}

export function resolveMemberJoinCta(site: SiteContent): PrimaryCta {
  if (site.recruitmentMode === 'peserta') {
    return {
      label: site.memberFormLabel,
      href: '/daftar',
      isExternal: false,
    };
  }
  if (site.recruitmentMode === 'pengurus') {
    return {
      label: 'Daftar Pengurus',
      href: '/daftar',
      isExternal: false,
    };
  }
  if (site.memberRecruitmentOpen && site.memberFormUrl) {
    return {
      label: site.memberFormLabel,
      href: site.memberFormUrl,
      isExternal: true,
    };
  }

  return {
    label: site.memberClosedLabel,
    href: site.fallbackCtaUrl,
    isExternal: !site.fallbackCtaUrl.startsWith('mailto:'),
  };
}
