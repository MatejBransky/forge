import { Effect, Layer } from 'effect';
import { BrowserHost } from 'effect/ui/html';
import { expect, test } from 'vitest';

import { App } from './App.ts';

test('mounts the Effect UI shell and handles a message', async () => {
	document.body.innerHTML = '<div id="app"></div>';
	const root = document.querySelector<HTMLElement>('#app');
	if (root === null) {
		throw new Error('The test root is missing.');
	}

	Effect.runFork(Layer.launch(BrowserHost.mount(App, {}, root)));
	await new Promise((resolve) => setTimeout(resolve, 100));

	expect(root.textContent).toContain('Generic 2D and 3D foundations.');
	const button = root.querySelector('button');
	expect(button).not.toBeNull();
	button?.click();
	await new Promise((resolve) => setTimeout(resolve, 50));
	expect(root.textContent).toContain('Count: 1');
});
