import { test } from 'vitest';

import { toMetres } from '../src/index.ts';

test('millimetres to metres', async ({ bench }) => {
	await bench('10,000 conversions', () => {
		let total = 0;
		for (let value = 0; value < 10_000; value += 1) {
			total += toMetres(value);
		}
		return total;
	});
});
