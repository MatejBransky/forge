import { describe, expect, it } from 'vitest';

import { MACHINE_RUNTIME } from '../src/index.ts';

describe('machine runtime boundary', () => {
	it('pins the accepted runtime', () => {
		expect(MACHINE_RUNTIME).toBe('xstate-v6-effect');
	});
});
