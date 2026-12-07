import { appendFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { kb, meta, readJson, recordPath, root, writeJson } from './lib.mjs';

const url = process.env.PERF_URL ?? 'http://localhost:4173/';
const target = process.env.PERF_TARGET ?? 'app-studio';
const budgets = readJson(join(root, 'perf/budgets.json'));
const config = budgets.targets[target];
if (!config) {
	console.error(`smoke: unknown target ${target}`);
	process.exit(1);
}

const info = meta();
const browser = await chromium.launch({
	args: ['--enable-unsafe-swiftshader', '--disable-dev-shm-usage'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const errors = [];

page.on('console', (message) => {
	if (message.type() === 'error') errors.push(message.text());
});
page.on('pageerror', (error) => errors.push(error.message));

await page.addInitScript(() => {
	window.__perf = { longTasks: [] };
	try {
		new PerformanceObserver((list) => {
			for (const entry of list.getEntries()) window.__perf.longTasks.push(entry.duration);
		}).observe({ type: 'longtask', buffered: true });
	} catch {
		// longtask is not available in every engine; the rest still works.
	}
});

const started = Date.now();
await page.goto(url, { waitUntil: 'load', timeout: 30000 });
await page.waitForTimeout(750);

const before = await page.locator('button').first().textContent();
await page.locator('button').first().click();
const after = await page.locator('button').first().textContent();

const measured = await page.evaluate(() => {
	const nav = performance.getEntriesByType('navigation')[0];
	const paint = performance.getEntriesByType('paint');
	const fcp = paint.find((entry) => entry.name === 'first-contentful-paint');
	const canvas = document.createElement('canvas');
	const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
	const heap = performance.memory?.usedJSHeapSize;

	return {
		title: document.title,
		h1: document.querySelector('h1')?.textContent ?? '',
		cards: document.querySelectorAll('.card').length,
		loadMs: nav ? nav.loadEventEnd || nav.duration : Date.now(),
		firstPaintMs: fcp?.startTime ?? 0,
		heapBytes: heap ?? 0,
		longTaskMs: Math.max(0, ...(window.__perf?.longTasks ?? [])),
		webgl: Boolean(gl),
		webgl2: Boolean(gl && canvas.getContext('webgl2')),
		canvasCount: document.querySelectorAll('canvas').length,
	};
});

await browser.close();

const pageBudget = config.page ?? {};
const heapLimit = pageBudget.heapMb ? pageBudget.heapMb * 1024 * 1024 : Number.POSITIVE_INFINITY;
const checks = [];
const check = (id, actual, limit) => {
	const pass = actual <= limit;
	checks.push({ id, limit, actual, pass });
};

if (pageBudget.loadMs) check(`${target}.loadMs`, measured.loadMs, pageBudget.loadMs);
if (pageBudget.firstPaintMs)
	check(`${target}.firstPaintMs`, measured.firstPaintMs, pageBudget.firstPaintMs);
if (pageBudget.maxLongTaskMs)
	check(`${target}.longTaskMs`, measured.longTaskMs, pageBudget.maxLongTaskMs);
if (Number.isFinite(heapLimit)) check(`${target}.heapBytes`, measured.heapBytes, heapLimit);

const behavioural =
	measured.h1.length > 0 && measured.cards >= 3 && before !== after && errors.length === 0;

const budgetPass = checks.every((entry) => entry.pass);
const verdict = behavioural && budgetPass ? 'pass' : 'fail';

writeJson(recordPath('page'), {
	schemaVersion: 1,
	source: 'ci',
	device: info.device,
	scene: 'shell',
	profile: process.env.PERF_PROFILE ?? 'desktop-view',
	commit: info.commit,
	branch: info.branch,
	runId: info.runId,
	runAt: info.runAt,
	metrics: {
		firstPaintMs: Math.round(measured.firstPaintMs),
		loadMs: Math.round(measured.loadMs),
		longTaskMs: Math.round(measured.longTaskMs),
		heapBytes: measured.heapBytes,
	},
	budget: checks,
	verdict,
});

const summary = [
	'',
	`## Page smoke · ${info.commit.slice(0, 7)}`,
	'',
	`- URL: ${url}`,
	`- Title: ${measured.title}`,
	`- H1: ${measured.h1}`,
	`- Cards: ${measured.cards}`,
	`- Counter: ${before} → ${after}`,
	`- First paint: ${Math.round(measured.firstPaintMs)} ms`,
	`- Load: ${Math.round(measured.loadMs)} ms`,
	`- Longest task: ${Math.round(measured.longTaskMs)} ms`,
	`- JS heap: ${measured.heapBytes ? `${kb(measured.heapBytes)} kB` : 'not exposed'}`,
	`- WebGL2: ${measured.webgl2 ? 'yes' : 'no'}`,
	`- Console errors: ${errors.length}`,
	`- Wall time: ${Date.now() - started} ms`,
	'',
	checks.length
		? [
				'| Budget | Limit | Actual | Result |',
				'| --- | --- | --- | --- |',
				...checks.map(
					(entry) =>
						`| ${entry.id} | ${entry.limit} | ${entry.actual} | ${entry.pass ? 'pass' : '**fail**'} |`
				),
			].join('\n')
		: 'No page budgets configured.',
	'',
	'CI uses software rendering; these numbers are a smoke signal, not device FPS.',
].join('\n');

mkdirSync(join(root, 'perf-out'), { recursive: true });
appendFileSync(join(root, 'perf-out/summary.md'), `${summary}\n`);

console.log(summary);
if (errors.length) {
	console.error('Console errors:');
	for (const error of errors) console.error(`  ${error}`);
}

if (verdict === 'fail') process.exit(1);
