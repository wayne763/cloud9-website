import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://www.cloud9businessapps.com',
  output: 'static',
  integrations: [tailwind()],
});