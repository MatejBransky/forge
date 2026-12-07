import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './lib.mjs';

const args = process.argv.slice(2);
const outDir = args.includes('--out') ? args[args.indexOf('--out') + 1] : join(root, 'perf-site');
const historyDir = args.includes('--history')
	? args[args.indexOf('--history') + 1]
	: join(root, 'perf-history');

const scenes = JSON.parse(readFileSync(join(root, 'perf/scenes.json'), 'utf8')).scenes;
const records = loadRecords();
const latestBundle = latest(records.filter((record) => record.profile === 'bundle'));
const generatedAt = new Date().toISOString();

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'index.html'), render());
console.log(`site: ${records.length} record(s) → ${join(outDir, 'index.html')}`);

function loadRecords() {
	const records = [];
	if (existsSync(join(historyDir, 'history.jsonl'))) {
		for (const line of readFileSync(join(historyDir, 'history.jsonl'), 'utf8').split('\n')) {
			if (!line.trim()) continue;
			try {
				records.push(JSON.parse(line));
			} catch {
				// Skip a corrupt line; the dashboard is best-effort over append-only data.
			}
		}
	}

	const live = join(root, 'perf-out');
	if (existsSync(live)) {
		for (const name of readdirSync(live)) {
			if (!name.endsWith('.json')) continue;
			records.push(JSON.parse(readFileSync(join(live, name), 'utf8')));
		}
	}

	const seen = new Set();
	return records
		.filter((record) => {
			const key = [
				record.commit,
				record.source,
				record.device,
				record.scene,
				record.profile,
				record.runAt,
			].join(':');
			if (seen.has(key)) return false;
			seen.add(key);
			return true;
		})
		.sort((a, b) => new Date(a.runAt) - new Date(b.runAt));
}

function latest(records) {
	return records.at(-1);
}

function render() {
	const commit = latestBundle?.commit ?? records.at(-1)?.commit ?? 'local';
	const short = commit.slice(0, 7);
	const checks = latestBundle?.budget ?? [];
	const charts = renderCharts();

	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Forge · performance</title>
<style>
:root { color-scheme: dark; --bg:#0d1117; --panel:#161b22; --line:#30363d; --text:#e6edf3; --muted:#8b949e; --accent:#7ee787; --bad:#ff7b72; --warn:#d29922; }
* { box-sizing: border-box; }
body { margin:0; background:var(--bg); color:var(--text); font:15px/1.55 ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif; }
main { max-width:1080px; margin:0 auto; padding:32px 20px 80px; }
a { color:#79c0ff; text-decoration:none; }
a:hover { text-decoration:underline; }
h1 { font-size:30px; margin:0 0 6px; letter-spacing:-0.02em; }
h2 { font-size:19px; margin:36px 0 12px; }
p.lead { color:var(--muted); margin:0 0 20px; max-width:70ch; }
.meta { display:flex; flex-wrap:wrap; gap:8px 18px; color:var(--muted); font-size:13px; margin-bottom:24px; }
.grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(230px,1fr)); gap:12px; }
.card { background:var(--panel); border:1px solid var(--line); border-radius:10px; padding:14px 16px; }
.card h3 { margin:0 0 6px; font-size:15px; }
.card p { margin:0; color:var(--muted); font-size:13px; }
.badge { display:inline-block; font-size:11px; padding:1px 7px; border-radius:999px; border:1px solid var(--line); color:var(--muted); margin-left:6px; vertical-align:2px; }
.badge.ready { color:var(--accent); border-color:#238636; }
table { width:100%; border-collapse:collapse; font-size:13px; }
th, td { text-align:left; padding:7px 9px; border-bottom:1px solid var(--line); white-space:nowrap; }
th { color:var(--muted); font-weight:600; }
.pass { color:var(--accent); } .fail { color:var(--bad); }
.muted { color:var(--muted); }
.charts { display:grid; grid-template-columns:repeat(auto-fit,minmax(320px,1fr)); gap:16px; }
.chart { background:var(--panel); border:1px solid var(--line); border-radius:10px; padding:12px 14px; }
.chart h3 { margin:0 0 4px; font-size:13px; font-weight:600; }
.chart svg { width:100%; height:auto; display:block; }
.note { border-left:3px solid var(--warn); padding:8px 12px; color:var(--muted); font-size:13px; background:#1c1a12; border-radius:4px; margin:18px 0; }
footer { margin-top:48px; color:var(--muted); font-size:12px; }
code { background:#21262d; padding:1px 5px; border-radius:4px; font-size:12px; }
</style>
</head>
<body>
<main>
<h1>Forge performance</h1>
<p class="lead">Every run, from CI, a phone or an external viewer, lands in the same append-only history. Scenes are deterministic and deployed with the code.</p>
<div class="meta">
<span>commit <code>${escape(short)}</code></span>
<span>generated ${escape(generatedAt)}</span>
<span>${records.length} record(s)</span>
<span><a href="https://github.com/MatejBransky/forge/discussions/31">ADR-0023</a></span>
</div>

<h2>Latest budgets</h2>
${checks.length ? renderBudgets(checks) : '<p class="muted">No bundle record yet. Run <code>pnpm build &amp;&amp; pnpm perf:bundle</code>.</p>'}

<h2>Reference scenes</h2>
<p class="muted">One URL per scene, deterministic seed, same result in CI and on a phone.</p>
<div class="grid">
${scenes.map(renderScene).join('\n')}
</div>

<h2>History</h2>
${charts.length ? `<div class="charts">${charts.join('\n')}</div>` : '<p class="muted">History starts after the first <code>main</code> run is published.</p>'}
${records.length ? renderHistory(records.slice(-25).reverse()) : ''}

<div class="note">CI runs on a shared runner with software rendering. Those numbers are a regression signal and a smoke test, not device FPS. Device records use the same schema with a real <code>device</code> value.</div>

<footer>Forge · <a href="https://github.com/MatejBransky/forge">repository</a> · budgets in <code>perf/budgets.json</code> · scenes in <code>perf/scenes.json</code></footer>
</main>
</body>
</html>`;
}

function renderBudgets(checks) {
	return `<table>
<thead><tr><th>Budget</th><th>Limit</th><th>Actual</th><th>Result</th></tr></thead>
<tbody>
${checks
	.map(
		(check) =>
			`<tr><td>${escape(check.id)}</td><td>${check.limit}</td><td>${check.actual}</td><td class="${check.pass ? 'pass' : 'fail'}">${check.pass ? 'pass' : 'fail'}</td></tr>`
	)
	.join('\n')}
</tbody></table>`;
}

function renderScene(scene) {
	const href =
		scene.status === 'ready'
			? `./studio/?scene=${encodeURIComponent(scene.id)}&profile=${encodeURIComponent(scene.profiles[0])}`
			: null;
	const title = href ? `<a href="${href}">${escape(scene.title)}</a>` : escape(scene.title);
	return `<div class="card">
<h3>${title}<span class="badge ${scene.status}">${scene.status}</span></h3>
<p>${escape(scene.description)}</p>
<p class="muted">${escape(scene.profiles.join(' · '))}</p>
</div>`;
}

function renderCharts() {
	const metrics = [
		{ path: ['bundleGzipBytes', 'js'], label: 'JS gzip', unit: 'kB', scale: 1 / 1024 },
		{ path: ['firstPaintMs'], label: 'First paint', unit: 'ms' },
		{ path: ['loadMs'], label: 'Load', unit: 'ms' },
		{ path: ['heapBytes'], label: 'JS heap', unit: 'MB', scale: 1 / (1024 * 1024) },
		{ path: ['frameP95Ms'], label: 'Frame p95', unit: 'ms' },
	];

	const charts = [];
	for (const metric of metrics) {
		const groups = new Map();
		for (const record of records) {
			const value = readMetric(record.metrics, metric.path);
			if (typeof value !== 'number') continue;
			const key = `${record.source}/${record.device}/${record.scene}/${record.profile}`;
			if (!groups.has(key)) groups.set(key, []);
			groups.get(key).push({ value: value * (metric.scale ?? 1), at: record.runAt });
		}
		for (const [key, points] of groups) {
			if (points.length < 2) continue;
			charts.push(
				`<div class="chart"><h3>${escape(metric.label)} · ${escape(key)}</h3>${svgChart(points, metric.unit)}</div>`
			);
		}
	}
	return charts;
}

function readMetric(metrics, path) {
	return path.reduce((value, key) => (value == null ? undefined : value[key]), metrics);
}

function svgChart(points, unit) {
	const width = 640;
	const height = 150;
	const last = points.at(-1).value;
	const values = points.map((point) => point.value);
	const min = Math.min(...values);
	const max = Math.max(...values);
	const pad = (max - min) * 0.15 || 1;
	const lo = min - pad;
	const hi = max + pad;
	const x = (index) => 8 + (index / (points.length - 1)) * (width - 16);
	const y = (value) => height - 26 - ((value - lo) / (hi - lo)) * (height - 46);
	const path = points
		.map(
			(point, index) =>
				`${index === 0 ? 'M' : 'L'}${x(index).toFixed(1)},${y(point.value).toFixed(1)}`
		)
		.join(' ');
	const dots = points
		.map(
			(point, index) =>
				`<circle cx="${x(index).toFixed(1)}" cy="${y(point.value).toFixed(1)}" r="2.5" fill="#7ee787"><title>${escape(new Date(point.at).toLocaleString())}: ${format(point.value)} ${unit}</title></circle>`
		)
		.join('');
	return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Trend, last value ${format(last)} ${unit}">
<path d="${path}" fill="none" stroke="#7ee787" stroke-width="2" />
${dots}
<text x="8" y="12" fill="#8b949e" font-size="11">${format(max)} ${unit}</text>
<text x="8" y="${height - 4}" fill="#8b949e" font-size="11">${format(last)} ${unit} · ${points.length} runs</text>
</svg>`;
}

function renderHistory(records) {
	return `<h2>Last records</h2>
<table>
<thead><tr><th>When</th><th>Source</th><th>Device</th><th>Scene</th><th>Profile</th><th>Summary</th><th>Verdict</th></tr></thead>
<tbody>
${records
	.map((record) => {
		const summary = Object.entries(record.metrics ?? {})
			.filter(([, value]) => typeof value === 'number')
			.map(([key, value]) => `${key}=${format(value)}`)
			.join(' ');
		return `<tr><td>${escape(new Date(record.runAt).toLocaleString())}</td><td>${escape(record.source)}</td><td>${escape(record.device)}</td><td>${escape(record.scene)}</td><td>${escape(record.profile)}</td><td class="muted">${escape(summary)}</td><td class="${record.verdict === 'fail' ? 'fail' : 'pass'}">${escape(record.verdict)}</td></tr>`;
	})
	.join('\n')}
</tbody></table>`;
}

function format(value) {
	if (value >= 1024 * 1024) return `${(value / (1024 * 1024)).toFixed(1)}M`;
	if (value >= 1024) return `${(value / 1024).toFixed(1)}k`;
	return `${Math.round(value * 10) / 10}`;
}

function escape(value) {
	return String(value)
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;');
}
