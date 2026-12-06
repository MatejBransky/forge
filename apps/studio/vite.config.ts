import { defineConfig } from 'vite';

export default defineConfig({
	server: {
		host: true,
		port: 5173,
		strictPort: false,
		allowedHosts: ['.roborovski-beaver.ts.net', '100.83.252.95', 'localhost'],
	},
	build: {
		target: 'es2022',
	},
});
