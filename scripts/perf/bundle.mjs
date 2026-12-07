import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import {
	brotliBytes,
	gzipBytes,
	kb,
	meta,
	readJson,
	recordPath,
	rel,
	root,
	walk,
	writeJson,
} from './lib.mjs';

const budgets = readJson(join(root, 'perf/budgets.json'));
const info = meta();
const rows = [];
const allChecks = [];
const largest = [];
let failed = false;

for (const [target, config] of Object.entries(budgets.targets)) {
	const dist = join(root, config.path);
	if (!existsSync(dist)) {
		console.error(`bundle: ${target} has no build at ${config.path}; run pnpm build first`);
		process.exit(1);
	}

	const files = walk(dist);
	const raw = { js: 0, css: 0, other: 0 };
	const gzip = { js: 0, css: 0, other: 0 };
	const brotli = { js: 0, css: 0, other: 0 };

	for (const file of files) {
		const buffer = readFileSync(file.path);
		const kind = file.path.endsWith('.js') ? 'js' : file.path.endsWith('.css') ? 'css' : 'other';
		raw[kind] += file.bytes;
		gzip[kind] += gzipBytes(buffer);
		brotli[kind] += brotliBytes(buffer);
		largest.push({ file: rel(file.path), bytes: file.bytes });
	}

	const measured = {
		jsGzipKb: kb(gzip.js),
		cssGzipKb: kb(gzip.css),
		totalGzipKb: kb(gzip.js + gzip.css + gzip.other),
	};

	const checks = [];
	let targetFailed = false;
	for (const [id, limit] of Object.entries(config.bundle ?? {})) {
		const actual = measured[id];
		if (actual === undefined) continue;
		const pass = actual <= limit;
		if (!pass) targetFailed = true;
		if (!pass) failed = true;
		const check = { id: `${target}.${id}`, limit, actual, pass };
		checks.push(check);
		allChecks.push(check);
	}

	rows.push({
		target,
		...measured,
		brotliKb: kb(brotli.js + brotli.css + brotli.other),
		rawKb: kb(raw.js + raw.css + raw.other),
		files: files.length,
	});

	writeJson(recordPath(`bundle-${target}`), {
		schemaVersion: 1,
		source: 'ci',
		device: info.device,
		scene: 'shell',
		profile: 'bundle',
		commit: info.commit,
		branch: info.branch,
		runId: info.runId,
		runAt: info.runAt,
		metrics: {
			bundleGzipBytes: { js: gzip.js, css: gzip.css, other: gzip.other },
			bundleBrotliBytes: { js: brotli.js, css: brotli.css, other: brotli.other },
		},
		budget: checks,
		verdict: targetFailed ? 'fail' : 'pass',
	});
}

largest.sort((a, b) => b.bytes - a.bytes);

const summary = [
	`## Bundle budget · ${info.commit.slice(0, 7)}`,
	'',
	'| Target | JS gzip | CSS gzip | Total gzip | Brotli | Files |',
	'| --- | --- | --- | --- | --- | --- |',
	...rows.map(
		(row) =>
			`| ${row.target} | ${row.jsGzipKb} kB | ${row.cssGzipKb} kB | ${row.totalGzipKb} kB | ${row.brotliKb} kB | ${row.files} |`
	),
	'',
	allChecks.length === 0
		? 'No bundle budgets configured.'
		: [
				'| Budget | Limit | Actual | Result |',
				'| --- | --- | --- | --- |',
				...allChecks.map(
					(check) =>
						`| ${check.id} | ${check.limit} | ${check.actual} | ${check.pass ? 'pass' : '**fail**'} |`
				),
			].join('\n'),
	'',
	'CI numbers use software rendering and are not device FPS.',
].join('\n');

mkdirSync(join(root, 'perf-out'), { recursive: true });
writeFileSync(join(root, 'perf-out/summary.md'), `${summary}\n`);

console.log(summary);
console.log('\nLargest files:');
for (const file of largest.slice(0, 5)) console.log(`  ${kb(file.bytes)} kB  ${file.file}`);

if (failed) process.exit(1);
