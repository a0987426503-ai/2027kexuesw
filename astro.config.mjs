import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://2027kexueshangwang.homes',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/go/') &&
        !page.includes('/providers/candidates/') &&
        !page.includes('/seo-audit.json') &&
        !page.includes('/tracking-schema.json'),
    }),
  ],
  build: {
    format: 'directory',
  },
});
