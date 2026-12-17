import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import astroExpressiveCode from 'astro-expressive-code';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import { unified } from '@astrojs/markdown-remark';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { remarkCallouts } from './src/lib/remark-callouts.js';

export default defineConfig({
  site: 'http://127.0.0.1:4321',
  integrations: [
    astroExpressiveCode({
      themes: ['github-light', 'github-dark'],
      useDarkModeMediaQuery: false,
      themeCssSelector: (theme) => theme.name === 'github-dark' ? "[data-theme='dark']" : "[data-theme='light']",
      plugins: [pluginLineNumbers()],
    }),
  ],
  markdown: {
    processor: unified({ remarkPlugins: [remarkGfm, remarkMath, remarkCallouts], rehypePlugins: [rehypeKatex] }),
  },
  vite: {
    plugins: [tailwindcss()],
    server: { strictPort: true },
    preview: { strictPort: true },
  },
});
