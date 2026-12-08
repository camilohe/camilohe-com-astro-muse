import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.camilohe.com',
  // Pages are directories (/about/index.html) so the public URL keeps a trailing slash.
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
