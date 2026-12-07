import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './lib.mjs';

const args = process.argv.slice(2);
const historyDir = args.includes('--history')
	? args[args.indexOf('--history') + 1]
	: join(root, 'perf-history');
const inputDir = join(root, 'perf-out');
const historyFile = join(historyDir, 'history.jsonl');

mkdirSync(historyDir, { recursive: true });

const existing = new Set();
if (existsSync(historyFile)) {
	for (const line of readFileSync(historyFile, 'utf8').split('\n')) {
		if (!line.trim()) continue;
		try {
			const record = JSON.parse(line);
			existing.add(id(record));
		} catch {
			// Keep a corrupt line out of the dedupe set; the file stays append-only.
		}
	}
}

const records = [];
if (existsSync(inputDir)) {
	for (const name of readdirSync(inputDir).sort()) {
		if (!name.endsWith('.json')) continue;
		const record = JSON.parse(readFileSync(join(inputDir, name), 'utf8'));
		if (record.schemaVersion !== 1 || !record.commit) continue;
		records.push(record);
	}
}

let appended = 0;
for (const record of records) {
	if (existing.has(id(record))) continue;
	appendFileSync(historyFile, `${JSON.stringify(record)}\n`);
	existing.add(id(record));
	appended += 1;
}

console.log(`record: ${records.length} input record(s), ${appended} appended to ${historyFile}`);

function id(record) {
	return [
		record.schemaVersion,
		record.source,
		record.device,
		record.scene,
		record.profile,
		record.commit,
		record.runAt,
	].join(':');
}
