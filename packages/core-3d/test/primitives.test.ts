import { describe, expect, it } from 'vitest';

import { distance3, vec3 } from '../src/index.ts';

describe('3D primitives', () => {
	it('measures a scene distance', () => {
		expect(distance3(vec3(0, 0, 0), vec3(0, 3000, 4000))).toBe(5000);
	});
});
