import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://convil.net',
  integrations: [sitemap()],
  vite: {
    css: {
      preprocessorOptions: {}
    }
  }
});
