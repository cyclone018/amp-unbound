import { describe, expect, test } from 'bun:test';

import { DEAD_TIMER, killTimers, timerFields } from '~/lib/timer';

function timer() {
	return { started: true, start() {}, stop() { this.started = false; } };
}

describe('killTimers', () => {
	test('stops and replaces idleTimeout, and nothing else', () => {
		const old = timer();
		const manager: Record<string, unknown> = { idleTimeout: old, other: timer(), inlineRequire() {} };

		expect(killTimers(manager)).toEqual(['idleTimeout']);
		expect(old.started).toBe(false);
		expect(manager.idleTimeout).toBe(DEAD_TIMER);
		expect(typeof manager.inlineRequire).toBe('function');
	});

	test('falls back to any timer-shaped field', () => {
		expect(timerFields({ _timeout: timer(), name: 'x', run() {} })).toEqual(['_timeout']);
	});

	test('finds nothing on an object with no timer', () => {
		expect(killTimers({ inlineRequire() {} })).toEqual([]);
	});
});
