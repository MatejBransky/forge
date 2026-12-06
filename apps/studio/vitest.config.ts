import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		name: '@utilize/app-studio',
		exclude: ['**/node_modules/**', '**/dist/**', '**/*.browser.test.ts'],
		passWithNoTests: true,
	},
});
