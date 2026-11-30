import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sandeep-hipparagi.github.io',
  output: 'static',
  build: {
    format: 'directory',
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
