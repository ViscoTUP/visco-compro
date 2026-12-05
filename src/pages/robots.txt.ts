import type { APIRoute } from 'astro';
import { buildRobotsTxt } from '@/lib/seo-metadata';

export const GET: APIRoute = () => {
  const body = buildRobotsTxt(import.meta.env.SITE_URL);
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
