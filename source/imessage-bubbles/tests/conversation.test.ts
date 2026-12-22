import { describe, expect, test } from 'bun:test';

import {
	conversationState,
	isEmojiOnly,
	snowflakeTime,
	timeLabel,
	TIME_GAP_MS,
	type ChatMessage,
} from '~/lib/conversation';

const EPOCH = 1420070400000;
const id = (time: number) => String(BigInt(time - EPOCH) << 22n);
const at = (y: number, m: number, d: number, h: number, min = 0) => new Date(y, m - 1, d, h, min).getTime();
const now = at(2026, 12, 21, 23);
const options = { selfId: 'me', dm: false, dmNames: false, centeredTimes: true, bigEmoji: true, now };

function message(time: number, author: string, extra: Partial<ChatMessage> = {}): ChatMessage {
	return { id: id(time), type: 0, content: 'hi', author: { id: author }, ...extra };
}

describe('times', () => {
	test('reads when a message was sent from its id', () => {
		const time = at(2026, 12, 21, 9, 41);

		expect(snowflakeTime(id(time))).toBe(time);
		expect(snowflakeTime('nope')).toBeUndefined();
	});

	test('writes the label the way Messages does', () => {
		expect(timeLabel(at(2026, 12, 21, 21, 41), now)).toBe('Today 9:41 PM');
		expect(timeLabel(at(2026, 12, 20, 0, 5), now)).toBe('Yesterday 12:05 AM');
		expect(timeLabel(at(2026, 12, 17, 12, 0), now)).toBe('Thursday 12:00 PM');
		expect(timeLabel(at(2026, 12, 3, 8, 30), now)).toBe('Thu, Dec 3 at 8:30 AM');
		expect(timeLabel(at(2025, 6, 1, 8, 30), now)).toBe('Sun, Jun 1, 2025 at 8:30 AM');
	});
});

describe('emoji', () => {
	test('finds messages of only emoji', () => {
		for (const text of ['😭', '🔥 🔥  🔥', '👍🏽', '👨‍👩‍👧', '🇺🇸', '❤️', '1️⃣', '<:pepe:123456789012345678> <a:x:123456789012345678>']) {
			expect(isEmojiOnly(text)).toBe(true);
		}
	});

	test('leaves text, empty messages and long runs in bubbles', () => {
		for (const text of ['lol 😭', '27', '', undefined, '😭'.repeat(31)]) {
			expect(isEmojiOnly(text)).toBe(false);
		}
	});
});

describe('conversation state', () => {
	const start = at(2026, 12, 21, 9);
	const messages = [
		message(start, 'them'),
		message(start + 60_000, 'them'),
		message(start + 120_000, 'me'),
		message(start + 180_000, 'me', { content: '😭😭' }),
		message(start + 180_000 + TIME_GAP_MS, 'me'),
		message(start + 181_000 + TIME_GAP_MS, 'them', { type: 19 }),
		message(start + 182_000 + TIME_GAP_MS, 'them', { content: '🔥', attachments: [{}] }),
	];
	const ids = messages.map((entry) => entry.id);

	test('splits runs by author, by reply and by a long gap', () => {
		const state = conversationState(messages, options);

		expect(state.runStarts).toEqual([ids[0], ids[2], ids[4], ids[5]]);
		expect(state.runEnds).toEqual([ids[1], ids[3], ids[4], ids[6]]);
	});

	test('hides your own names, and everyone\'s in a DM', () => {
		expect(conversationState(messages, options).hiddenNames).toEqual([ids[2], ids[3], ids[4]]);
		expect(conversationState(messages, { ...options, dm: true }).hiddenNames).toEqual(ids);
		expect(conversationState(messages, { ...options, dm: true, dmNames: true }).hiddenNames).toEqual([
			ids[2],
			ids[3],
			ids[4],
		]);
	});

	test('marks emoji-only messages and centered times, each only while switched on', () => {
		const state = conversationState(messages, options);

		expect(state.own).toEqual([ids[2], ids[3], ids[4]]);
		expect(state.emoji).toEqual([ids[3]]);
		expect(state.times).toEqual({ [ids[4]!]: 'Today 10:03 AM' });

		const off = conversationState(messages, { ...options, centeredTimes: false, bigEmoji: false });

		expect(off.emoji).toEqual([]);
		expect(off.times).toEqual({});
	});

	test('labels your latest message and tucks reactions only onto media', () => {
		const base = at(2026, 12, 21, 9);
		const list = [
			message(base, 'me'),
			message(base + 1000, 'them', { reactions: [{}], attachments: [{}] }),
			message(base + 2000, 'me', { state: 'SENDING' }),
			message(base + 3000, 'them', { reactions: [{}] }),
		];
		const state = conversationState(list, options);

		expect(state.reacted).toEqual([list[1]!.id]);
		expect(state.stamps[list[0]!.id]).toBe('9:00 AM');
		expect(state.status).toEqual({ id: list[2]!.id, text: 'Sending…' });
		expect(state.reacted).not.toContain(list[3]!.id);
		expect(conversationState([list[0]!], options).status?.text).toBe('Delivered');
		expect(conversationState([message(base, 'me', { state: 'SEND_FAILED' })], options).status?.text).toBe('Not Delivered');
		expect(conversationState([list[1]!], options).status).toBeUndefined();
	});
});
