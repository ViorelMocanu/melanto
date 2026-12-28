/// <reference types="vitest" />
import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		exclude: [...configDefaults.exclude, 'packages/template/*'],
		globals: true,
		// Astro's router code reads import.meta.env, which only exists in files that Vite processes.
		server: { deps: { inline: ['astro', '@astrojs/runtime'] } },
	},
});
