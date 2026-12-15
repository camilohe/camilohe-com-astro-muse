import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { remarkReadingTime } from './src/lib/remark-reading-time.mjs';

export default defineConfig({
  site: 'https://www.camilohe.com',
  // Pages are directories (/about/index.html) so the public URL keeps a trailing slash.
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  markdown: {
    processor: satteri({
      mdastPlugins: [remarkReadingTime()],
    }),
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
