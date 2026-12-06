import { Effect, Layer } from 'effect';
import { BrowserHost } from 'effect/ui/html';

import { App } from './App.ts';
import './styles.css';

const root = document.getElementById('app');

if (root === null) {
	throw new Error('Missing #app element.');
}

Layer.launch(BrowserHost.mount(App, {}, root)).pipe(Effect.runFork);
