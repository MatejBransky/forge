import { describe, expect, it } from 'vitest';

import { distance2, midpoint2, vec2 } from '../src/index.ts';

describe('2D primitives', () => {
	it('measures a plan distance', () => {
		expect(distance2(vec2(0, 0), vec2(3000, 4000))).toBe(5000);
		expect(midpoint2(vec2(0, 0), vec2(2000, 4000))).toEqual({ x: 1000, y: 2000 });
	});
});
