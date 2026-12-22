/**
 * Works out, from a channel's loaded messages, everything the bubbles need to know that a message row can't tell on
 * its own: whose messages they are, where each run of messages starts and ends, which messages are only emoji, and
 * where a centered time goes.
 */

/** Discord's epoch, in milliseconds since 1970: snowflakes count from it. */
const DISCORD_EPOCH = 1420070400000;

/** A centered time shows above a message sent this long after the one before it. */
export const TIME_GAP_MS = 60 * 60 * 1000;

/** Messages from one person within this long of the run's first message join its run, as in Discord. */
export const RUN_WINDOW_MS = 7 * 60 * 1000;

/** Discord's message types that sit in a run: a plain message and a reply. */
const PLAIN = 0;
const REPLY = 19;

/** Discord draws a message of at most this many emoji large. */
const MAX_JUMBO = 30;

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** The parts of a Discord message the bubbles read. */
export type ChatMessage = {
	id: string;
	type?: number;
	content?: string;
	author?: { id?: string };
	attachments?: unknown[];
	embeds?: unknown[];
	stickerItems?: unknown[];
	sticker_items?: unknown[];
	/** `SENDING`, `SEND_FAILED` or `SENT`. */
	state?: string;
	reactions?: unknown[];
};

/** What the bubbles know about the open channel, sent to the UI thread. */
export type ConversationState = {
	/** Whether the channel is a one-on-one DM. */
	dm: boolean;
	/** The user's own messages. */
	own: string[];
	/** Messages whose name row hides: the user's own, and the other person's in a DM. */
	hiddenNames: string[];
	/** Messages that start a run, and messages that end one. */
	runStarts: string[];
	runEnds: string[];
	/** Messages of only emoji, which show without a bubble. */
	emoji: string[];
	/** The centered time above each message that gets one. */
	times: Record<string, string>;
	/** Messages with reactions, whose tapbacks tuck onto the bubble's corner. */
	reacted: string[];
	/** Each message's send time ("9:41 PM"), shown beside it when you swipe or tap it. */
	stamps: Record<string, string>;
	/** The label under the user's latest message, like Messages' "Delivered". */
	status?: { id: string; text: string };
};

export type ConversationOptions = {
	selfId: string | undefined;
	dm: boolean;
	dmNames: boolean;
	centeredTimes: boolean;
	bigEmoji: boolean;
	now: number;
};

/**
 * @description Reads when a message was sent from its id.
 * @param id The message's snowflake.
 * @returns Milliseconds since 1970, or `undefined` for an id that is no snowflake.
 */
export function snowflakeTime(id: string): number | undefined {
	if (!/^\d{5,20}$/.test(id)) return undefined;

	return Number(BigInt(id) >> 22n) + DISCORD_EPOCH;
}

function clock(date: Date): string {
	const hours = date.getHours();
	const minutes = String(date.getMinutes()).padStart(2, '0');

	return `${hours % 12 || 12}:${minutes} ${hours < 12 ? 'AM' : 'PM'}`;
}

function dayStart(date: Date): number {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

/**
 * @description Writes a centered time the way Messages does: "Today 9:41 PM", "Yesterday 9:41 PM", the weekday within the last week, then the date.
 * @param time When the message was sent, in milliseconds since 1970.
 * @param now The current time, in milliseconds since 1970.
 * @returns The label.
 */
export function timeLabel(time: number, now: number): string {
	const date = new Date(time);
	const today = new Date(now);
	const days = Math.round((dayStart(today) - dayStart(date)) / 86400000);

	if (days <= 0) return `Today ${clock(date)}`;
	if (days === 1) return `Yesterday ${clock(date)}`;
	if (days < 7) return `${DAYS[date.getDay()]} ${clock(date)}`;

	const year = date.getFullYear() === today.getFullYear() ? '' : `, ${date.getFullYear()}`;

	return `${DAYS[date.getDay()]!.slice(0, 3)}, ${MONTHS[date.getMonth()]} ${date.getDate()}${year} at ${clock(date)}`;
}

const CUSTOM_EMOJI = /<a?:\w{1,32}:\d{5,20}>/g;
const KEYCAP = /[#*0-9]\uFE0F?\u20E3/g;
// Emoji below the astral planes, then any astral character (emoji, flags, skin tones), joiners and selectors.
const EMOJI =
	/[\u00A9\u00AE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299\u200D\uFE0E\uFE0F]|[\uD800-\uDBFF][\uDC00-\uDFFF]/g;
const MODIFIER = /^[\u200D\uFE0E\uFE0F]$|^\uD83C[\uDFFB-\uDFFF]$|^\uD83C[\uDDE6-\uDDFF]$/;

/**
 * @description Tells whether a message's text is only emoji, which Discord draws large.
 * @param content The message's text.
 * @returns Whether it holds one to thirty emoji and nothing else but spaces.
 */
export function isEmojiOnly(content: string | undefined): boolean {
	if (!content?.trim()) return false;

	let count = 0;
	let flagHalves = 0;
	const rest = content
		.replace(CUSTOM_EMOJI, () => {
			count += 1;
			return '';
		})
		.replace(KEYCAP, () => {
			count += 1;
			return '';
		})
		.replace(EMOJI, (match) => {
			// A flag is two regional letters; joiners, selectors and skin tones belong to the emoji before them.
			if (/^\uD83C[\uDDE6-\uDDFF]$/.test(match)) flagHalves += 1;
			else if (!MODIFIER.test(match)) count += 1;
			return '';
		});

	count += Math.ceil(flagHalves / 2);

	return rest.trim() === '' && count > 0 && count <= MAX_JUMBO;
}

function hasExtras(message: ChatMessage): boolean {
	return [message.attachments, message.embeds, message.stickerItems, message.sticker_items].some(
		(list) => Array.isArray(list) && list.length > 0,
	);
}

function startsRun(first: ChatMessage | undefined, previous: ChatMessage | undefined, message: ChatMessage) {
	if (!first || !previous) return true;
	if (message.type === REPLY) return true;
	if ((message.type ?? PLAIN) !== PLAIN || (previous.type ?? PLAIN) !== PLAIN && previous.type !== REPLY) return true;
	if (first.author?.id !== message.author?.id) return true;

	const start = snowflakeTime(first.id);
	const time = snowflakeTime(message.id);

	return start === undefined || time === undefined || time - start > RUN_WINDOW_MS;
}

/**
 * @description Works out what the bubbles need for a channel's loaded messages.
 * @param messages The channel's messages, oldest first.
 * @param options Who the user is, whether the channel is a DM, and the settings that change what shows.
 * @returns The state to send to the UI thread.
 */
export function conversationState(
	messages: readonly ChatMessage[],
	{ selfId, dm, dmNames, centeredTimes, bigEmoji, now }: ConversationOptions,
): ConversationState {
	const state: ConversationState = {
		dm,
		own: [],
		hiddenNames: [],
		runStarts: [],
		runEnds: [],
		emoji: [],
		times: {},
		reacted: [],
		stamps: {},
	};
	let lastOwn: ChatMessage | undefined;
	let first: ChatMessage | undefined;
	let previous: ChatMessage | undefined;
	let previousTime: number | undefined;

	messages.forEach((message, index) => {
		const mine = selfId !== undefined && message.author?.id === selfId;
		const time = snowflakeTime(message.id);
		const gap = time !== undefined && previousTime !== undefined && time - previousTime >= TIME_GAP_MS;
		const start = startsRun(first, previous, message) || gap;

		if (start) {
			first = message;
			state.runStarts.push(message.id);

			if (previous) state.runEnds.push(previous.id);
		}

		if (mine) {
			state.own.push(message.id);
			lastOwn = message;
		}

		// Tapbacks tuck onto media; on a text bubble they'd cover a one-line message, so they sit below it.
		if (message.reactions?.length && hasExtras(message)) state.reacted.push(message.id);
		if (time !== undefined) state.stamps[message.id] = clock(new Date(time));
		if (mine || (dm && !dmNames)) state.hiddenNames.push(message.id);
		if (bigEmoji && !hasExtras(message) && isEmojiOnly(message.content)) state.emoji.push(message.id);
		if (centeredTimes && gap) state.times[message.id] = timeLabel(time!, now);
		if (index === messages.length - 1) state.runEnds.push(message.id);

		previous = message;
		if (time !== undefined) previousTime = time;
	});

	if (lastOwn) state.status = { id: lastOwn.id, text: deliveryText(lastOwn.state) };

	return state;
}

/**
 * @description What the label under your latest message says. Discord has no read receipts, so it never says "Read".
 */
export function deliveryText(state: string | undefined): string {
	if (state === 'SENDING') return 'Sending…';
	if (state === 'SEND_FAILED') return 'Not Delivered';

	return 'Delivered';
}

export default { conversationState, isEmojiOnly, snowflakeTime, timeLabel };
