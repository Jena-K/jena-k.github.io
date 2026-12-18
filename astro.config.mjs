// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://jena-k.github.io',
	integrations: [mdx(), sitemap()],
	// Inline the CSS so fonts are discovered with the HTML instead of one request later.
	build: { inlineStylesheets: 'always' },
	// The notes moved to their own blog layout under /blog/ on 2026-12-18; keep the shared links working.
	redirects: {
		'/notes': '/blog/',
		'/notes/[slug]': '/blog/[slug]',
	},
});
