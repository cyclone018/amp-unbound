import { describe, expect, test } from 'bun:test';

import { shouldBlock } from '~/lib/rule';

const base = { private: true, alone: true, aloneForMs: 180_000, sinceBlockMs: Number.POSITIVE_INFINITY };

describe('shouldBlock', () => {
	test('keeps you in a DM call after a while alone', () => expect(shouldBlock(base)).toBe(true));
	test('lets a second tap through', () => expect(shouldBlock({ ...base, sinceBlockMs: 5_000 })).toBe(false));
	test('leaves server voice channels alone', () => expect(shouldBlock({ ...base, private: false })).toBe(false));
	test('leaves when someone else is still there', () => expect(shouldBlock({ ...base, alone: false })).toBe(false));
	test('lets you hang up right after they leave', () => expect(shouldBlock({ ...base, aloneForMs: 20_000 })).toBe(false));
});
