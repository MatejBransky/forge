import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { brotliCompressSync, constants, gzipSync } from 'node:zlib';

export const root = new URL('../..', import.meta.url).pathname;

export function readJson(path) {
	return JSON.parse(readFileSync(path, 'utf8'));
}

export function writeJson(path, value) {
	mkdirSync(dirname(path), { recursive: true });
	writeFileSync(path, `${JSON.stringify(value, null, '\t')}\n`);
}

export function walk(dir) {
	const entries = [];
	for (const name of readdirSync(dir)) {
		const path = join(dir, name);
		const stat = statSync(path);
		if (stat.isDirectory()) entries.push(...walk(path));
		else entries.push({ path, bytes: stat.size });
	}
	return entries;
}

export function gzipBytes(buffer) {
	return gzipSync(buffer, { level: 9 }).length;
}

export function brotliBytes(buffer) {
	return brotliCompressSync(buffer, {
		params: { [constants.BROTLI_PARAM_QUALITY]: 11 },
	}).length;
}

export function kb(bytes) {
	return Math.round((bytes / 1024) * 10) / 10;
}

export function meta() {
	return {
		commit: process.env.GITHUB_SHA ?? 'local',
		branch: process.env.GITHUB_REF_NAME ?? 'local',
		runId: process.env.GITHUB_RUN_ID,
		runAt: new Date().toISOString(),
		device: process.env.PERF_DEVICE ?? 'github-ubuntu-24.04',
	};
}

export function recordPath(name) {
	return join(root, 'perf-out', `${name}.json`);
}

export function rel(path) {
	return relative(root, path);
}
