import { describe, expect, test } from 'bun:test';

import { isEmojiOnly, snowflakeTime, timeLabel, timeMarks, TIME_GAP_MS } from '~/lib/imessage';

const EPOCH = 1420070400000;
const id = (time: number) => String(BigInt(time - EPOCH) << 22n);
const at = (y: number, m: number, d: number, h: number, min = 0) => new Date(y, m - 1, d, h, min).getTime();

describe('centered times', () => {
	test('reads when a message was sent from its id', () => {
		const time = at(2026, 12, 21, 9, 41);

		expect(snowflakeTime(id(time))).toBe(time);
		expect(snowflakeTime('nope')).toBeUndefined();
	});

	test('writes the label the way Messages does', () => {
		const now = at(2026, 12, 21, 23, 0);

		expect(timeLabel(at(2026, 12, 21, 21, 41), now)).toBe('Today 9:41 PM');
		expect(timeLabel(at(2026, 12, 20, 0, 5), now)).toBe('Yesterday 12:05 AM');
		expect(timeLabel(at(2026, 12, 17, 12, 0), now)).toBe('Thursday 12:00 PM');
		expect(timeLabel(at(2026, 12, 3, 8, 30), now)).toBe('Thu, Dec 3 at 8:30 AM');
		expect(timeLabel(at(2025, 6, 1, 8, 30), now)).toBe('Sun, Jun 1, 2025 at 8:30 AM');
	});

	test('marks only messages sent an hour or more after the one before', () => {
		const start = at(2026, 12, 21, 9, 0);
		const ids = [id(start), id(start + 60_000), id(start + 60_000 + TIME_GAP_MS), id(start + 2 * TIME_GAP_MS)];
		const marks = timeMarks(ids, at(2026, 12, 21, 23));

		expect(Object.keys(marks)).toEqual([ids[2]!]);
		expect(marks[ids[2]!]).toBe('Today 10:01 AM');
	});
});

describe('big emoji', () => {
	test('finds messages of only emoji', () => {
		expect(isEmojiOnly('😭')).toBe(true);
		expect(isEmojiOnly('🔥 🔥  🔥')).toBe(true);
		expect(isEmojiOnly('👍🏽')).toBe(true);
		expect(isEmojiOnly('👨‍👩‍👧')).toBe(true);
		expect(isEmojiOnly('🇺🇸')).toBe(true);
		expect(isEmojiOnly('❤️')).toBe(true);
		expect(isEmojiOnly('1️⃣')).toBe(true);
		expect(isEmojiOnly('<:pepe:123456789012345678> <a:dance:123456789012345678>')).toBe(true);
	});

	test('leaves text, empty messages and long runs in bubbles', () => {
		expect(isEmojiOnly('lol 😭')).toBe(false);
		expect(isEmojiOnly('27')).toBe(false);
		expect(isEmojiOnly('')).toBe(false);
		expect(isEmojiOnly(undefined)).toBe(false);
		expect(isEmojiOnly('😭'.repeat(31))).toBe(false);
	});
});
