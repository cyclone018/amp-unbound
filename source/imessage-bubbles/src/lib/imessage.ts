import { bubbleAppearance, choice, type BubbleAppearance, type BubbleColor, type SettingReader } from '~/lib/style';

/**
 * The iMessage layer: the fixed look, the centered times and which messages are emoji only.
 */

/** Discord's epoch, in milliseconds since 1970: snowflakes count from it. */
const DISCORD_EPOCH = 1420070400000;

/** A centered time shows above a message sent this long after the one before it. */
export const TIME_GAP_MS = 60 * 60 * 1000;

/** The iMessage colors, as channels from 0 to 1. */
export const IMessageColor = {
	blue: { red: 10 / 255, green: 132 / 255, blue: 1 },
	green: { red: 48 / 255, green: 209 / 255, blue: 88 / 255 },
} as const;

/** How much color the glass holds: the user's own bubbles, then everyone else's. */
export const GlassAlpha = {
	light: { own: 0.4, other: 0.25 },
	medium: { own: 0.6, other: 0.4 },
	strong: { own: 0.85, other: 0.65 },
} as const;

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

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

function startOfDay(date: Date): number {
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
	const days = Math.round((startOfDay(today) - startOfDay(date)) / 86400000);

	if (days <= 0) return `Today ${clock(date)}`;
	if (days === 1) return `Yesterday ${clock(date)}`;
	if (days < 7) return `${DAYS[date.getDay()]} ${clock(date)}`;

	const year = date.getFullYear() === today.getFullYear() ? '' : `, ${date.getFullYear()}`;

	return `${DAYS[date.getDay()]!.slice(0, 3)}, ${MONTHS[date.getMonth()]} ${date.getDate()}${year} at ${clock(date)}`;
}

/**
 * @description Picks the messages that get a centered time: those sent an hour or more after the message before them.
 * @param ids The channel's loaded message ids, oldest first.
 * @param now The current time, in milliseconds since 1970.
 * @returns Each such message's label by its id.
 */
export function timeMarks(ids: readonly string[], now: number): Record<string, string> {
	const marks: Record<string, string> = {};
	let previous: number | undefined;

	for (const id of ids) {
		const time = snowflakeTime(id);

		if (time === undefined) continue;

		if (previous !== undefined && time - previous >= TIME_GAP_MS) marks[id] = timeLabel(time, now);

		previous = time;
	}

	return marks;
}

const CUSTOM_EMOJI = /<a?:\w{1,32}:\d{5,20}>/g;
const KEYCAP = /[#*0-9]\uFE0F?\u20E3/g;
// Emoji outside the astral planes, then every astral character (emoji, flags, skin tones), joiners and selectors.
const EMOJI =
	/[\u00A9\u00AE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299\u200D\uFE0E\uFE0F]|[\uD800-\uDBFF][\uDC00-\uDFFF]/g;

/** Discord draws a message of at most this many emoji large. */
const MAX_JUMBO = 30;

/**
 * @description Tells whether a message is only emoji, which Discord draws large and Messages shows without a bubble.
 * @param content The message's text.
 * @returns Whether it holds one to thirty emoji and nothing else but spaces.
 */
export function isEmojiOnly(content: string | undefined): boolean {
	if (!content?.trim()) return false;

	let count = 0;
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
			// Joiners, selectors and skin tones belong to the emoji before them.
			if (!/^[\u200D\uFE0E\uFE0F]$|^\uD83C[\uDFFB-\uDFFF]$/.test(match)) count += 1;
			return '';
		});

	return rest.trim() === '' && count > 0 && count <= MAX_JUMBO;
}

/** The engine settings behind the Messages look, which the user does not change. */
const LOOK: Record<string, unknown> = {
	layout: 'dynamic',
	radius: 18,
	horizontalPadding: 12,
	verticalPadding: 7,
	spacing: 8,
	mediaCorners: 'concentric',
	cornerCurve: 'continuous',
	grouping: 'grouped',
	roundExposed: true,
	roundOuter: true,
	joinCurves: false,
	smoothSteps: true,
	roomyRows: true,
	avatarLast: true,
	nameInside: false,
	reply: 'icon',
	tail: false,
	ownRight: true,
	hideOwnAvatar: true,
	ownMargin: 10,
	ownYou: true,
	blur: 'medium',
	opacity: 50,
};

/**
 * @description Builds the Messages look: glass bubbles, the user's own tinted, from the few settings this plugin shows.
 * @param read Reads one setting.
 * @param themeColor The bubble color that follows the theme, for everyone else's messages.
 * @returns The bubble's look.
 */
export function imessageAppearance(
	read: SettingReader,
	themeColor: Omit<BubbleColor, 'alpha'>,
): BubbleAppearance {
	const tight = read('tightGroups') !== false;
	const look = bubbleAppearance(
		(key) => (key === 'groupSpacing' ? (tight ? 2 : 6) : key in LOOK ? LOOK[key] : read(key)),
		themeColor,
	);
	const tint = choice(read('ownTint'), { blue: 'blue', green: 'green', theme: 'theme' } as const);
	const glass =
		GlassAlpha[choice(read('glass'), { medium: 'medium', light: 'light', strong: 'strong' } as const)];

	return {
		...look,
		color: { ...themeColor, alpha: glass.other },
		ownColor: { ...(tint === 'theme' ? themeColor : IMessageColor[tint]), alpha: glass.own },
		centeredTimes: read('centeredTimes') !== false,
		bigEmoji: read('bigEmoji') !== false,
		dmNames: read('dmNames') === true,
	};
}

export default { imessageAppearance, isEmojiOnly, snowflakeTime, timeLabel, timeMarks };
