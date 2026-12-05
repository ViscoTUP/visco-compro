import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { loadPaths } from '@/lib/paths-content';
import { buildSitemapXml } from '@/lib/seo-metadata';

export const GET: APIRoute = async () => {
  const paths = loadPaths(await getCollection('paths'));
  const xml = buildSitemapXml(paths, import.meta.env.SITE_URL);
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
