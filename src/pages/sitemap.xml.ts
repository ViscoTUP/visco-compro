import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { loadDivisions } from '@/lib/divisions-content';
import { loadPaths } from '@/lib/paths-content';
import { buildSitemapXml } from '@/lib/seo-metadata';

export const GET: APIRoute = async () => {
  const paths = loadPaths(await getCollection('paths'));
  const divisions = loadDivisions(await getCollection('divisions'));
  const xml = buildSitemapXml(paths, import.meta.env.SITE_URL, divisions);
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
