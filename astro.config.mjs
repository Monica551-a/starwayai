import { defineConfig } from 'astro/config';

const base = process.env.SITE_BASE || '/';
const site = process.env.SITE_URL || 'https://www.starwayai.com';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
