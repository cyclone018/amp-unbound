import { describe, expect, test } from 'bun:test';

import { actionHandlers, methodsToSilence } from '~/lib/silence';

class Manager {
	_initialize() {}
	_terminate() {}
}

class CallIdleManager extends Manager {
	actions = { RTC_CONNECTION_STATE: () => {}, VOICE_STATE_UPDATES: () => {}, note: 'x' };
	handleVoiceStateUpdates() {}
	disconnect() {}
}

describe('methodsToSilence', () => {
	test('covers the manager and its base, but keeps teardown and plain-object methods', () => {
		const keys = methodsToSilence(new CallIdleManager()).map(({ key }: { key: string }) => key);

		expect(keys).toEqual(expect.arrayContaining(['handleVoiceStateUpdates', 'disconnect', '_initialize']));
		expect(keys).not.toContain('_terminate');
		expect(keys).not.toContain('constructor');
		expect(keys).not.toContain('hasOwnProperty');
	});

	test('works on the class too', () => {
		expect(methodsToSilence(CallIdleManager).map(({ key }: { key: string }) => key)).toContain('disconnect');
	});

	test('lists only function handlers', () => {
		expect(actionHandlers(new CallIdleManager())).toEqual(['RTC_CONNECTION_STATE', 'VOICE_STATE_UPDATES']);
	});
});
