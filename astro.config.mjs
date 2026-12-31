// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Old student projects stay at their addresses but are not offered to search engines.
export default defineConfig({
  site: 'https://hammadh.dev',
  // Astro 7 defaults to JSX-style whitespace, which would glue inline text together
  // (e.g. "Requester· Remote"); keep the HTML-style collapsing the templates assume.
  compressHTML: true,
  integrations: [react(), mdx(), sitemap({ filter: (page) => !/\/work\/(vital|onco)\//.test(page) })],
  markdown: {
    shikiConfig: { theme: 'github-light' },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
