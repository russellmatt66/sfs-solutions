import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sfs-solutions.russellmatt66.workers.dev',
  output: 'static',
  integrations: [sitemap()]
});