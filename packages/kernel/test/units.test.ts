import { describe, expect, it } from 'vitest';

import { MM_PER_METRE, clamp, createId, fromMetres, roundMm, toMetres } from '../src/index.ts';

describe('kernel units', () => {
	it('uses whole millimetres as the document unit', () => {
		expect(MM_PER_METRE).toBe(1000);
		expect(toMetres(4200)).toBe(4.2);
		expect(fromMetres(2.7)).toBe(2700);
		expect(roundMm(1234.6)).toBe(1235);
	});

	it('clamps and names local objects', () => {
		expect(clamp(12, 0, 10)).toBe(10);
		expect(createId('wall', 3)).toBe('wall-3');
	});
});
