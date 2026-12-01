import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// User site (yash1200.github.io) is served from the root, so no base path.
			adapter: adapter({ fallback: '404.html' }),
			// Inline the CSS into the prerendered page so it doesn't block first paint
			inlineStyleThreshold: 30000,
			// GitHub Pages can't send headers, so this ships as a <meta> CSP with hashed inline scripts
			csp: {
				mode: 'hash',
				directives: {
					'script-src': ['self'],
					'object-src': ['none'],
					'base-uri': ['none']
				}
			}
		})
	]
});
