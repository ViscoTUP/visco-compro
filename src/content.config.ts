import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { divisionSchema } from '@/lib/divisions-content';
import { faqItemSchema } from '@/lib/faq-content';
import { pathSchema } from '@/lib/paths-content';
import { projectSchema } from '@/lib/projects-content';
import { siteSchema } from '@/lib/site-content';
import { teamMemberSchema } from '@/lib/team-content';

const site = defineCollection({
  loader: glob({ pattern: 'site.json', base: './src/content' }),
  schema: siteSchema,
});

const paths = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/paths' }),
  schema: pathSchema,
});

const team = defineCollection({
  loader: file('src/content/team.json'),
  schema: teamMemberSchema,
});

const projects = defineCollection({
  loader: file('src/content/projects.json'),
  schema: projectSchema,
});

const faq = defineCollection({
  loader: file('src/content/faq.json'),
  schema: faqItemSchema,
});

const divisions = defineCollection({
  loader: file('src/content/divisions.json'),
  schema: divisionSchema,
});

export const collections = { site, paths, team, projects, faq, divisions };
