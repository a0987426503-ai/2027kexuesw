import type { APIRoute } from 'astro';
import { SITE_CONFIG } from '@/lib/seo-config';

export const GET: APIRoute = () => {
  const lines = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /go/',
    'Disallow: /seo-audit.json',
    'Disallow: /tracking-schema.json',
    '',
    `Sitemap: ${SITE_CONFIG.origin}/sitemap-index.xml`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
