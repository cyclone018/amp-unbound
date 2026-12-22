import type { NativeObjCBridge, NativeObjectHandle, NativeUIScope } from '@unbound-app/api/native';

import type { ConversationState } from '~/lib/conversation';

/**
 * Everything here runs on the UI thread, in hooks on Discord's message rows, so each row is styled in the same pass
 * that lays it out and never shows Discord's own look first.
 */

const STATE_KEY = '__abyssalIMessageBubbles';
const CELL = 'DCDMessageTableViewCell';

/** The tags of the views this plugin adds. */
const BUBBLE_TAG = 0x1b5b1e;
const TIME_TAG = 0x1b5b1f;
const GLOW_TAG = 0x1b5b20;
const PILL_TAG = 0x1b5b21;
const CARD_TAG = 0x1b5b22;
const STATUS_TAG = 0x1b5b23;
const TYPING_TAG = 0x1b5b24;
const STAMP_TAG = 0x1b5b25;
/** A press shorter than this is a tap, which shows the message's time; a longer one is Discord's long-press menu. */
const TAP_MS = 350;
/** Room under your latest message for its "Delivered" label. */
const STATUS_ROOM = 16;
/** How far tapbacks tuck up onto the bubble's corner, and how much shorter that makes the row. */
const TUCK = 14;
/** How much a bubble shrinks while you press it, like in Messages. */
const PRESS_SCALE = 0.96;

/** Discord's mention gold, as channels from 0 to 1, and how strongly it tints and glows. */
const MENTION = [240 / 255, 178 / 255, 50 / 255];
const MENTION_TINT = 0.3;
const MENTION_GLOW = 10;

/** Room added above and below every row, so bubbles keep their padding without touching. */
const ROW_PAD = 8;
/** Room added above a row for its centered time. */
const TIME_ROOM = 24;
/** Extra room above the first message of a run, so runs stand apart like in Messages. */
const RUN_GAP = 8;
/** The space kept between a bubble and the reply preview above it or the reactions below it. */
const ACCESSORY_GAP = 4;
/** Padding between a message's text and its bubble's edge. */
const H_PAD = 15;
const V_PAD = 10;
/** The narrowest and lowest a bubble gets. */
const MIN_WIDTH = 36;
/** The room between a right- or left-aligned bubble and the screen edge. */
const MARGIN = 10;
/** A bubble's corner radius, and the smaller one where it joins the next in a run. */
const RADIUS = 18;
const JOIN_RADIUS = 5;
const MAX_NODES = 320;
const MAX_DEPTH = 14;

export type BubbleOptions = {
	/** The tint behind the user's own messages as `[red, green, blue, alpha]` from 0 to 1, `null` for none. */
	ownTint: number[] | null;
	/** Clear glass instead of regular. */
	clear: boolean;
	/** How much the glass is backed so text reads over a bright wallpaper: 0 none, up to 1. */
	frost: number;
	/** Whether runs of messages stack close, with small corners where they join. */
	tight: boolean;
	/** Whether each message's time hides in favour of centered times. */
	centeredTimes: boolean;
};

type Rect = { x: number; y: number; width: number; height: number };

/** What the plugin changed on a row, so it can put it back when Discord reuses the row. */
type Touched = {
	header?: boolean;
	headerLayout?: boolean;
	avatar?: boolean;
	time?: boolean;
	reply?: boolean;
	reactions?: NativeObjectHandle | null;
	highlight?: NativeObjectHandle | null;
	mediaHolder?: NativeObjectHandle | null;
	/** The message the row was last sized for, and the room it was given then. */
	sized?: { id: string | undefined; top: number; time: number };
	/** Whether the reactions were tucked onto the bubble when the row was sized. */
	tucked?: boolean;
	effect?: string;
	corners?: string;
	last?: string;
};

type BubbleState = {
	objc: NativeObjCBridge;
	options: BubbleOptions;
	known: boolean;
	dm: boolean;
	own: Set<string>;
	hiddenNames: Set<string>;
	runStarts: Set<string>;
	runEnds: Set<string>;
	emoji: Set<string>;
	times: Map<string, string>;
	reacted: Set<string>;
	status?: { id: string; text: string };
	/** Each message's send time, as "9:41 PM", shown beside it while you swipe or after you tap it. */
	stamps: Map<string, string>;
	/** The message whose time a tap showed. */
	revealed?: string;
	/** When the current press began, to tell a tap from a long press. */
	pressedAt?: number;
	/** Reaction views Discord marked as yours, by hash, from the fill it tried to give them. */
	mine: Map<number, boolean>;
	/** The glass each reaction pill has, by hash, so it only changes when the reaction does. */
	pillKinds: Map<number, string>;
	/** Calls seen on the views Discord moves while you swipe a message, for working out the swipe-to-see-times. */
	swipe: Record<string, string>;
	typing?: NativeObjectHandle | null;
	touched: Map<number, Touched>;
	effects: Record<string, NativeObjectHandle | null>;
	/** Divider row classes already collapsed. */
	dividers: Set<string>;
	/** What the open channel looked like last time, to skip laying rows out again when nothing they show changed. */
	signature?: string;
	errors: string[];
};

type Boxed = { value?: Boxed; origin?: Boxed; size?: Boxed; x?: number; y?: number; width?: number; height?: number };

function holder(): Record<string, BubbleState | undefined> {
	'worklet';

	return globalThis as unknown as Record<string, BubbleState | undefined>;
}

function unbox(raw: unknown): Boxed {
	'worklet';
	let value = raw as Boxed | null | undefined;

	for (let step = 0; step < 3 && value && value.value && typeof value.value === 'object'; step++) {
		value = value.value;
	}

	return value ?? {};
}

function rectOf(raw: unknown): Rect {
	'worklet';
	const rect = unbox(raw);
	const origin = unbox(rect.origin);
	const size = unbox(rect.size);

	return {
		x: Number(origin.x ?? 0),
		y: Number(origin.y ?? 0),
		width: Number(size.width ?? 0),
		height: Number(size.height ?? 0),
	};
}

function sizeOf(raw: unknown): { width: number; height: number } {
	'worklet';
	const size = unbox(raw);
	const inner = size.size ? unbox(size.size) : size;

	return { width: Number(inner.width ?? 0), height: Number(inner.height ?? 0) };
}

function note(state: BubbleState, error: unknown) {
	'worklet';
	const text = String(error);

	if (state.errors.length < 12 && !state.errors.includes(text)) state.errors.push(text);
}

function ivar(objc: NativeObjCBridge, handle: NativeObjectHandle, name: string): NativeObjectHandle | null {
	'worklet';
	try {
		return (objc.getIvar(handle, name) as NativeObjectHandle | null) ?? null;
	} catch {
		return null;
	}
}

function send(objc: NativeObjCBridge, handle: NativeObjectHandle | null, selector: string, ...args: unknown[]): unknown {
	'worklet';
	if (!handle || !objc.respondsTo(handle, selector)) return undefined;

	return objc.call(handle, selector, ...args);
}

function hashOf(objc: NativeObjCBridge, handle: NativeObjectHandle): number {
	'worklet';

	return Number(objc.call(handle, 'hash'));
}

function listOf(objc: NativeObjCBridge, raw: unknown): NativeObjectHandle[] {
	'worklet';
	if (!raw) return [];

	return (Array.isArray(raw) ? raw : objc.array(raw as NativeObjectHandle)) as NativeObjectHandle[];
}

function cgRect(objc: NativeObjCBridge, { x, y, width, height }: Rect) {
	'worklet';

	return objc.struct('CGRect', { origin: { x, y }, size: { width, height } });
}

function setBoundsOrigin(objc: NativeObjCBridge, view: NativeObjectHandle, x: number, y: number) {
	'worklet';
	const bounds = rectOf(objc.call(view, 'bounds'));

	if (Math.abs(bounds.x - x) < 0.5 && Math.abs(bounds.y - y) < 0.5) return;

	objc.call(view, 'setBounds:', cgRect(objc, { ...bounds, x, y }));
}

// UNKNOWN: an id comes back as a string, a number or an object such as an NSString or a Swift value.
function idString(objc: NativeObjCBridge, value: unknown): string | undefined {
	'worklet';
	let text: string | undefined;

	if (typeof value === 'string') text = value;
	else if (typeof value === 'number' || typeof value === 'bigint') text = String(value);
	else if (value && typeof value === 'object') {
		const described = send(objc, value as NativeObjectHandle, 'description');

		if (typeof described === 'string') text = described;
	}

	return text && /^\d{5,20}$/.test(text) ? text : undefined;
}

/** Reads the id of the message a row shows, and which path found it, for the layout report. */
function messageIdOf(objc: NativeObjCBridge, cell: NativeObjectHandle): { id?: string; path: string } {
	'worklet';
	const model =
		(send(objc, cell, 'viewModel') as NativeObjectHandle | null | undefined) ??
		ivar(objc, cell, '_viewModel') ??
		ivar(objc, cell, 'viewModel');

	if (!model) return { path: 'no view model' };

	for (const selector of ['messageId', 'messageID', 'id', 'identifier']) {
		const id = idString(objc, send(objc, model, selector));

		if (id) return { id, path: `viewModel.${selector}` };
	}

	for (const parent of ['message', 'messageModel']) {
		const message = send(objc, model, parent) as NativeObjectHandle | null | undefined;

		for (const selector of ['id', 'messageId', 'identifier']) {
			const id = message ? idString(objc, send(objc, message, selector)) : undefined;

			if (id) return { id, path: `viewModel.${parent}.${selector}` };
		}
	}

	for (const name of ['messageId', '_messageId', 'id', '_id']) {
		const id = idString(objc, ivar(objc, model, name));

		if (id) return { id, path: `viewModel ivar ${name}` };
	}

	return { path: `view model ${objc.className(model) ?? '?'} has no id` };
}

function touchedOf(state: BubbleState, objc: NativeObjCBridge, cell: NativeObjectHandle): Touched {
	'worklet';
	const key = hashOf(objc, cell);
	let touched = state.touched.get(key);

	if (!touched) {
		touched = {};
		state.touched.set(key, touched);
	}

	return touched;
}

// YogaKit spells this setter `setIncludedInLayout:`; some builds `setIsIncludedInLayout:`.
function includeInLayout(objc: NativeObjCBridge, view: NativeObjectHandle, include: boolean) {
	'worklet';
	const yoga = send(objc, view, 'yoga') as NativeObjectHandle | null | undefined;

	if (!yoga) return;
	if (objc.respondsTo(yoga, 'setIncludedInLayout:')) objc.call(yoga, 'setIncludedInLayout:', include);
	else if (objc.respondsTo(yoga, 'setIsIncludedInLayout:')) objc.call(yoga, 'setIsIncludedInLayout:', include);
}

/** Hides a row's name row, or gives back one this plugin hid; `layout` also takes it out of Discord's layout. */
function setNameHidden(
	objc: NativeObjCBridge,
	cell: NativeObjectHandle,
	touched: Touched,
	hide: boolean,
	layout: boolean,
) {
	'worklet';
	const header = ivar(objc, cell, '_messageHeaderView');

	if (!header) return;

	if (hide) {
		// A row that continues a run has no name row: Discord hid it already.
		if (Boolean(objc.call(header, 'isHidden')) && !touched.header) return;

		objc.call(header, 'setAlpha:', 0);
		touched.header = true;

		if (layout && !touched.headerLayout) {
			includeInLayout(objc, header, false);
			touched.headerLayout = true;
		}
	} else if (touched.header) {
		objc.call(header, 'setAlpha:', 1);
		touched.header = false;

		if (touched.headerLayout) {
			includeInLayout(objc, header, true);
			touched.headerLayout = false;
		}
	}
}

function setAlpha(
	objc: NativeObjCBridge,
	view: NativeObjectHandle | null,
	touched: Touched,
	key: 'avatar' | 'time',
	hide: boolean,
) {
	'worklet';
	if (!view) return;

	if (hide) {
		objc.call(view, 'setAlpha:', 0);
		touched[key] = true;
	} else if (touched[key]) {
		objc.call(view, 'setAlpha:', 1);
		touched[key] = false;
	}
}

/** How much taller the plugin makes a row: its padding, and room for a centered time. */
function extraHeight(state: BubbleState, id: string | undefined): { top: number; time: number; total: number } {
	'worklet';
	const time = id && state.times.has(id) ? TIME_ROOM : 0;
	// A centered time already sets a run apart.
	const run = !time && id && state.known && state.runStarts.has(id) ? RUN_GAP : 0;
	const top = ROW_PAD + time + run;
	const status = id && state.status?.id === id ? STATUS_ROOM : 0;
	const tuck = id && state.reacted.has(id) ? TUCK : 0;

	return { top, time: time + run, total: top + ROW_PAD + status - tuck };
}

/** How wide a text view's text draws, at most `limit`. */
function textWidth(objc: NativeObjCBridge, view: NativeObjectHandle, limit: number): number {
	'worklet';
	const manager = send(objc, view, 'layoutManager') as NativeObjectHandle | null | undefined;
	const container = send(objc, view, 'textContainer') as NativeObjectHandle | null | undefined;

	if (manager && container) {
		send(objc, manager, 'ensureLayoutForTextContainer:', container);

		const used = rectOf(send(objc, manager, 'usedRectForTextContainer:', container));
		const inset = unbox(send(objc, view, 'textContainerInset')) as { left?: number; right?: number };
		const width = used.width + Number(inset.left ?? 0) + Number(inset.right ?? 0);

		if (width > 0) return Math.min(limit, Math.ceil(width));
	}

	const text = send(objc, view, 'attributedText') as NativeObjectHandle | null | undefined;

	if (text && objc.respondsTo(text, 'boundingRectWithSize:options:context:')) {
		const bounds = rectOf(
			objc.call(
				text,
				'boundingRectWithSize:options:context:',
				objc.struct('CGSize', { width: limit, height: 100000 }),
				3,
				null,
			),
		);

		// Clan tags and role icons ride inside the text as their own views, so the string alone comes up short.
		let chips = 0;

		for (const child of listOf(objc, objc.call(view, 'subviews'))) {
			const childName = objc.className(child) ?? '';

			if (/Chiplet|Tag|RoleIcon/.test(childName) && !Boolean(objc.call(child, 'isHidden'))) {
				chips += rectOf(objc.call(child, 'frame')).width + 4;
			}
		}

		if (bounds.width > 0) return Math.min(limit, Math.ceil(bounds.width + chips));
	}

	if (objc.respondsTo(view, 'sizeThatFits:')) {
		const fitted = sizeOf(objc.call(view, 'sizeThatFits:', objc.struct('CGSize', { width: limit, height: 100000 })));

		if (fitted.width > 0) return Math.min(limit, Math.ceil(fitted.width));
	}

	return limit;
}

function isText(objc: NativeObjCBridge, view: NativeObjectHandle, name: string): boolean {
	'worklet';
	const lower = name.toLowerCase();

	return (
		(lower.includes('text') || lower.includes('label')) &&
		(objc.respondsTo(view, 'attributedText') || objc.respondsTo(view, 'layoutManager'))
	);
}

function isMedia(name: string): boolean {
	'worklet';
	const lower = name.toLowerCase();

	return ['image', 'media', 'mosaic', 'video', 'gif', 'sticker', 'embed', 'attachment', 'player', 'thumbnail', 'poll', 'file'].some(
		(word) => lower.includes(word),
	);
}

function union(a: Rect | undefined, b: Rect): Rect {
	'worklet';
	if (!a) return b;

	const x = Math.min(a.x, b.x);
	const y = Math.min(a.y, b.y);

	return {
		x,
		y,
		width: Math.max(a.x + a.width, b.x + b.width) - x,
		height: Math.max(a.y + a.height, b.y + b.height) - y,
	};
}

/**
 * Finds where a row's message draws, in its content view's coordinates: its text, as wide as the text runs, and its
 * media. The name row, avatar, reply preview, time and reactions are left out.
 */
/** The reaction pills under a message: the children of its reactions row, past any single wrapping view. */
function pillsOf(objc: NativeObjCBridge, reactions: NativeObjectHandle): NativeObjectHandle[] {
	'worklet';
	let node = reactions;

	for (let step = 0; step < 4; step++) {
		const children = listOf(objc, objc.call(node, 'subviews')).filter((child) => !Boolean(objc.call(child, 'isHidden')));

		if (children.length !== 1) break;

		node = children[0]!;
	}

	return listOf(objc, objc.call(node, 'subviews')).filter((pill) => {
		if (Boolean(objc.call(pill, 'isHidden')) || Number(objc.call(pill, 'tag')) === PILL_TAG) return false;

		const frame = rectOf(objc.call(pill, 'frame'));

		return frame.width > 0 && frame.width < 220 && frame.height > 0;
	});
}

type Found = {
	/** Everything found: text, media and, in a reply preview, its avatar. */
	rect?: Rect;
	/** Where the text draws, as wide as it runs. */
	textRect?: Rect;
	/** Whether any of it is text. */
	text: boolean;
	/** The outermost media view, and where its pictures actually draw inside it. */
	media?: NativeObjectHandle;
	mediaRect?: Rect;
	/** The row holding the reaction pills, and where the pills draw. */
	reactions?: NativeObjectHandle;
	reactionsRect?: Rect;
};

function frameIn(objc: NativeObjCBridge, view: NativeObjectHandle, content: NativeObjectHandle): Rect {
	'worklet';

	return rectOf(objc.call(view, 'convertRect:toView:', objc.call(view, 'bounds'), content));
}

function isPicture(name: string): boolean {
	'worklet';
	const lower = name.toLowerCase();

	return isMedia(name) || lower.includes('thumbnail') || lower === 'uiimageview';
}

/** Where a media view's pictures draw: its innermost picture views, which are as big as the picture, not the row. */
function pictureRect(objc: NativeObjCBridge, media: NativeObjectHandle, content: NativeObjectHandle): Rect {
	'worklet';
	let found: Rect | undefined;
	const stack = [media];

	for (let visited = 0; stack.length && visited < 120; visited++) {
		const view = stack.pop()!;
		const inner = listOf(objc, objc.call(view, 'subviews')).filter((child) => {
			if (Boolean(objc.call(child, 'isHidden'))) return false;

			const frame = rectOf(objc.call(child, 'frame'));

			return frame.width >= 40 && frame.height >= 40 && isPicture(objc.className(child) ?? '');
		});

		if (inner.length === 0 && view !== media) found = union(found, frameIn(objc, view, content));

		stack.push(...inner);
	}

	return found ?? frameIn(objc, media, content);
}

/** The view holding a message's reaction pills, found from any one view inside it. */
function reactionRow(objc: NativeObjCBridge, view: NativeObjectHandle): NativeObjectHandle {
	'worklet';
	let row = view;

	for (let step = 0; step < 4; step++) {
		const parent = objc.call(row, 'superview') as NativeObjectHandle | null;

		if (!parent) break;

		const name = (objc.className(parent) ?? '').toLowerCase();
		const siblings = listOf(objc, objc.call(parent, 'subviews'));
		// A pill sits beside other pills of its kind; a row of reactions has "reaction" in its name.
		const pills = siblings.filter((sibling) => (objc.className(sibling) ?? '').toLowerCase().includes('reaction'));

		if (name.includes('reaction') || pills.length > 1 || (siblings.length > 1 && pills.length === siblings.length)) {
			row = parent;
		} else {
			break;
		}
	}

	return row;
}

function contentRect(
	objc: NativeObjCBridge,
	cell: NativeObjectHandle,
	content: NativeObjectHandle,
	within?: NativeObjectHandle,
): Found {
	'worklet';
	const skip = new Set<number>();

	if (!within) {
		for (const name of ['_messageHeaderView', '_avatarWrapperView', '_avatarView', '_headerView', '_timestampLabel', '_decorationView']) {
			const view = ivar(objc, cell, name);

			if (view) skip.add(hashOf(objc, view));
		}
	}

	const stack: { view: NativeObjectHandle; depth: number }[] = listOf(
		objc,
		objc.call(within ?? content, 'subviews'),
	).map((view) => ({ view, depth: 0 }));
	let found: Rect | undefined;
	let textRect: Rect | undefined;
	let reactions: NativeObjectHandle | undefined;
	let reactionsRect: Rect | undefined;
	let media: NativeObjectHandle | undefined;
	let mediaRect: Rect | undefined;
	let visited = 0;

	while (stack.length && visited < MAX_NODES) {
		const { view, depth } = stack.pop()!;

		visited += 1;

		if (skip.has(hashOf(objc, view))) continue;

		const tag = Number(objc.call(view, 'tag'));

		if (tag === BUBBLE_TAG || tag === GLOW_TAG) continue;
		if (Boolean(objc.call(view, 'isHidden')) || Number(objc.call(view, 'alpha')) < 0.02) continue;

		const name = objc.className(view) ?? '';

		// The line down the side of a forwarded message (and a reply's) has no place beside a bubble.
		if (name.includes('Spine')) {
			objc.call(view, 'setAlpha:', 0);
			continue;
		}

		if (name.toLowerCase().includes('reaction')) {
			if (!reactions) {
				reactions = reactionRow(objc, view);

				for (const pill of pillsOf(objc, reactions)) {
					const frame = frameIn(objc, pill, content);

					if (frame.width > 0 && frame.height > 0) reactionsRect = union(reactionsRect, frame);
				}

				reactionsRect ??= frameIn(objc, reactions, content);
			}

			continue;
		}

		// In a reply preview, its little avatar counts too, so the preview's left edge is the avatar's.
		const avatar = within !== undefined && name.toLowerCase().includes('avatarview');
		const text = isText(objc, view, name);

		if (text || isMedia(name) || avatar) {
			const frame = frameIn(objc, view, content);

			if (frame.width <= 0 || frame.height <= 0) continue;

			if (text) {
				const drawn = { ...frame, width: textWidth(objc, view, frame.width) };

				textRect = union(textRect, drawn);
				found = union(found, drawn);
			} else if (avatar) {
				found = union(found, frame);
			} else if (frame.width >= 24 && frame.height >= 24 && !media) {
				media = view;
				mediaRect = pictureRect(objc, view, content);
				found = union(found, mediaRect);
			}

			continue;
		}

		if (depth < MAX_DEPTH) {
			for (const child of listOf(objc, objc.call(view, 'subviews'))) stack.push({ view: child, depth: depth + 1 });
		}
	}

	return {
		rect: found,
		text: Boolean(textRect),
		...(textRect ? { textRect } : {}),
		...(media ? { media, mediaRect } : {}),
		...(reactions ? { reactions } : {}),
		...(reactionsRect ? { reactionsRect } : {}),
	};
}

type GlassKind = 'own' | 'other' | 'mention' | 'card';

function uiColor(objc: NativeObjCBridge, [red, green, blue]: number[], alpha: number): NativeObjectHandle {
	'worklet';

	return objc.call(objc.getClass('UIColor')!, 'colorWithRed:green:blue:alpha:', red, green, blue, alpha) as NativeObjectHandle;
}

function glassEffect(state: BubbleState, kind: GlassKind): NativeObjectHandle | null {
	'worklet';
	if (kind in state.effects) return state.effects[kind]!;

	const { objc, options } = state;
	const Glass = objc.getClass('UIGlassEffect');
	const frost = Math.min(1, Math.max(0, options.frost ?? 0));
	// Frost thickens your tint towards solid and backs everyone else's glass with the system background, which follows
	// light and dark mode, so text stays readable over a bright wallpaper.
	const backing = objc.call(objc.getClass('UIColor')!, 'systemBackgroundColor') as NativeObjectHandle;
	const tint =
		kind === 'own' && options.ownTint
			? uiColor(objc, options.ownTint, Math.min(0.95, (options.ownTint[3] ?? 0.55) + frost * 0.35))
			: kind === 'mention'
				? uiColor(objc, MENTION, MENTION_TINT + frost * 0.25)
				: frost > 0 && kind !== 'card'
					? (objc.call(backing, 'colorWithAlphaComponent:', frost * 0.6) as NativeObjectHandle)
					: null;
	let effect: NativeObjectHandle | null;

	if (Glass) {
		effect = objc.call(Glass, 'effectWithStyle:', options.clear ? 1 : 0) as NativeObjectHandle | null;

		if (effect && tint) send(objc, effect, 'setTintColor:', tint);
	} else {
		// Before iOS 26 the bubble is a thin material.
		effect = objc.call(objc.getClass('UIBlurEffect')!, 'effectWithStyle:', 6) as NativeObjectHandle | null;
	}

	state.effects[kind] = effect;

	return effect;
}

function cornerRadius(objc: NativeObjCBridge, radius: number): unknown {
	'worklet';
	const Radius = objc.getClass('UICornerRadius');

	return Radius ? objc.call(Radius, 'fixedRadius:', radius) : null;
}

/** Rounds a bubble, with smaller corners on the side where it joins the bubbles above and below it in a run. */
function shapeBubble(
	state: BubbleState,
	bubble: NativeObjectHandle,
	touched: Touched,
	corners: [number, number, number, number],
) {
	'worklet';
	const { objc } = state;
	const key = corners.join(',');

	if (touched.corners === key) return;

	touched.corners = key;

	const Configuration = objc.getClass('UICornerConfiguration');

	if (Configuration && objc.respondsTo(bubble, 'setCornerConfiguration:')) {
		const [topLeft, topRight, bottomLeft, bottomRight] = corners;
		const configuration = objc.respondsTo(Configuration, 'configurationWithTopLeftRadius:topRightRadius:bottomLeftRadius:bottomRightRadius:')
			? objc.call(
					Configuration,
					'configurationWithTopLeftRadius:topRightRadius:bottomLeftRadius:bottomRightRadius:',
					cornerRadius(objc, topLeft),
					cornerRadius(objc, topRight),
					cornerRadius(objc, bottomLeft),
					cornerRadius(objc, bottomRight),
				)
			: objc.call(Configuration, 'configurationWithUniformRadius:', cornerRadius(objc, RADIUS));

		if (configuration) objc.call(bubble, 'setCornerConfiguration:', configuration);
	}

	const layer = objc.call(bubble, 'layer') as NativeObjectHandle | null;

	if (layer) {
		objc.call(layer, 'setCornerRadius:', RADIUS);
		send(objc, layer, 'setCornerCurve:', 'continuous');
	}

	objc.call(bubble, 'setClipsToBounds:', true);
}

function bubbleOf(state: BubbleState, content: NativeObjectHandle): NativeObjectHandle | null {
	'worklet';
	const { objc } = state;
	const existing = objc.call(content, 'viewWithTag:', BUBBLE_TAG) as NativeObjectHandle | null;

	if (existing) return existing;

	const bubble = objc.create('UIVisualEffectView', 'initWithEffect:', [glassEffect(state, 'other')]);

	objc.call(bubble, 'setTag:', BUBBLE_TAG);
	objc.call(bubble, 'setUserInteractionEnabled:', false);
	objc.call(content, 'insertSubview:atIndex:', bubble, 0);

	return bubble;
}

function timeLabelOf(objc: NativeObjCBridge, cell: NativeObjectHandle, create: boolean): NativeObjectHandle | null {
	'worklet';
	const existing = objc.call(cell, 'viewWithTag:', TIME_TAG) as NativeObjectHandle | null;

	if (existing || !create) return existing;

	const label = objc.alloc('UILabel');

	objc.call(label, 'setTag:', TIME_TAG);
	objc.call(label, 'setTextAlignment:', 1);
	objc.call(label, 'setFont:', objc.call(objc.getClass('UIFont')!, 'systemFontOfSize:weight:', 11, 0.23));
	objc.call(label, 'setTextColor:', objc.call(objc.getClass('UIColor')!, 'secondaryLabelColor'));
	objc.call(label, 'setUserInteractionEnabled:', false);
	objc.call(cell, 'addSubview:', label);

	return label;
}

function statusLabelOf(objc: NativeObjCBridge, cell: NativeObjectHandle, create: boolean): NativeObjectHandle | null {
	'worklet';
	const existing = objc.call(cell, 'viewWithTag:', STATUS_TAG) as NativeObjectHandle | null;

	if (existing || !create) return existing;

	const label = objc.alloc('UILabel');

	objc.call(label, 'setTag:', STATUS_TAG);
	objc.call(label, 'setTextAlignment:', 2);
	objc.call(label, 'setFont:', objc.call(objc.getClass('UIFont')!, 'systemFontOfSize:weight:', 11, 0.23));
	objc.call(label, 'setUserInteractionEnabled:', false);
	objc.call(cell, 'addSubview:', label);

	return label;
}

/**
 * Shows a message's time beside its bubble, on the far side from its sender's edge, at `alpha` (0 hides it).
 */
function showStamp(state: BubbleState, cell: NativeObjectHandle, alpha: number) {
	'worklet';
	const { objc } = state;
	const { id } = messageIdOf(objc, cell);
	const text = id ? state.stamps.get(id) : undefined;
	let label = objc.call(cell, 'viewWithTag:', STAMP_TAG) as NativeObjectHandle | null;

	if (!text || alpha <= 0.01) {
		if (label) objc.call(label, 'setAlpha:', 0);
		return;
	}

	const content = objc.call(cell, 'contentView') as NativeObjectHandle | null;
	const bubble = content ? (objc.call(content, 'viewWithTag:', BUBBLE_TAG) as NativeObjectHandle | null) : null;

	if (!content || !bubble || Boolean(objc.call(bubble, 'isHidden'))) return;

	if (!label) {
		label = objc.alloc('UILabel');
		objc.call(label, 'setTag:', STAMP_TAG);
		objc.call(label, 'setFont:', objc.call(objc.getClass('UIFont')!, 'systemFontOfSize:weight:', 11, 0.23));
		objc.call(label, 'setTextColor:', objc.call(objc.getClass('UIColor')!, 'secondaryLabelColor'));
		objc.call(label, 'setUserInteractionEnabled:', false);
		objc.call(cell, 'addSubview:', label);
	}

	const frame = rectOf(objc.call(bubble, 'frame'));
	const offset = rectOf(objc.call(content, 'bounds'));
	const own = state.own.has(id!);
	const x = frame.x - offset.x;
	const y = frame.y - offset.y + frame.height / 2 - 7;
	const width = 64;

	objc.call(label, 'setText:', text);
	objc.call(label, 'setTextAlignment:', own ? 2 : 0);
	objc.call(label, 'setFrame:', cgRect(objc, { x: own ? x - width - 6 : x + frame.width + 6, y, width, height: 14 }));
	objc.call(label, 'setAlpha:', alpha);
	objc.call(cell, 'bringSubviewToFront:', label);
}

/** Tells whether a table row is one of Discord's date or "new messages" dividers, by its class name. */
function isDivider(objc: NativeObjCBridge, view: NativeObjectHandle): boolean {
	'worklet';
	const name = (objc.className(view) ?? '').toLowerCase();

	return name !== CELL.toLowerCase() && (name.includes('divider') || name.includes('separator')) && objc.respondsTo(view, 'reuseIdentifier');
}

/** Hooks a divider row's class once, so its rows size to nothing and draw nothing. */
function collapseDividers(state: BubbleState, table: NativeObjectHandle) {
	'worklet';
	const { objc } = state;

	for (const row of listOf(objc, objc.call(table, 'subviews'))) {
		if (!isDivider(objc, row)) continue;

		const name = objc.className(row)!;

		objc.call(row, 'setHidden:', true);

		if (state.dividers.has(name)) continue;

		state.dividers.add(name);

		try {
			objc.hook(name, 'sizeThatFits:', {
				replace: () => objc.struct('CGSize', { width: 0, height: 0.5 }),
			});
			objc.hook(name, 'layoutSubviews', {
				after: ({ self }) => {
					objc.call(self, 'setHidden:', true);
				},
			});
		} catch (error) {
			note(state, error);
		}
	}
}

/** Discord's mention highlight: a full-width view holding only the thin bar at its left edge. */
/**
 * Reads a colour's red, green, blue and alpha from its description ("UIExtendedSRGBColorSpace 0.3 0.4 0.9 0.3"), since
 * the bridge can't pass the pointers `getRed:green:blue:alpha:` wants. `undefined` for a pattern or unknown colour.
 */
function rgbaOf(objc: NativeObjCBridge, color: unknown): number[] | undefined {
	'worklet';
	if (!color) return undefined;

	try {
		const numbers = String(objc.call(color as NativeObjectHandle, 'description')).match(/-?\d*\.?\d+(e-?\d+)?/g);

		if (!numbers || numbers.length < 2) return undefined;

		const values = numbers.slice(-4).map(Number);

		// A grey colour describes itself as white and alpha only.
		return values.length === 4 ? values : [values[0]!, values[0]!, values[0]!, values[1] ?? 1];
	} catch {
		return undefined;
	}
}

function highlightOf(objc: NativeObjCBridge, content: NativeObjectHandle): NativeObjectHandle | undefined {
	'worklet';
	const width = rectOf(objc.call(content, 'bounds')).width;

	for (const view of listOf(objc, objc.call(content, 'subviews'))) {
		const tag = Number(objc.call(view, 'tag'));

		if (tag === BUBBLE_TAG || tag === GLOW_TAG) continue;

		const children = listOf(objc, objc.call(view, 'subviews'));

		if (
			children.length === 1 &&
			rectOf(objc.call(children[0]!, 'frame')).width <= 3 &&
			rectOf(objc.call(view, 'frame')).width >= width - 1
		) {
			return view;
		}
	}

	return undefined;
}

/** The soft glow behind a bubble that mentions you. */
function paintGlow(
	objc: NativeObjCBridge,
	content: NativeObjectHandle,
	frame: Rect | undefined,
	radius: number,
	color: number[] | undefined,
) {
	'worklet';
	let glow = objc.call(content, 'viewWithTag:', GLOW_TAG) as NativeObjectHandle | null;

	if (!frame) {
		if (glow) objc.call(glow, 'setHidden:', true);
		return;
	}

	if (!glow) {
		glow = objc.alloc('UIView');
		objc.call(glow, 'setTag:', GLOW_TAG);
		objc.call(glow, 'setUserInteractionEnabled:', false);
		objc.call(content, 'insertSubview:atIndex:', glow, 0);

		const layer = objc.call(glow, 'layer') as NativeObjectHandle;

		objc.call(layer, 'setCornerRadius:', radius);
		send(objc, layer, 'setCornerCurve:', 'continuous');
		objc.call(layer, 'setShadowOpacity:', 1);
		objc.call(layer, 'setShadowRadius:', MENTION_GLOW);
		objc.call(layer, 'setShadowOffset:', objc.struct('CGSize', { width: 0, height: 0 }));

	}

	// Mentions glow gold; replies and jumps glow in the colour Discord would have tinted them.
	if (!color) return;

	objc.call(glow, 'setBackgroundColor:', uiColor(objc, color, 0.18));

	try {
		objc.call(objc.call(glow, 'layer') as NativeObjectHandle, 'setShadowColor:', objc.call(uiColor(objc, color, 0.9), 'CGColor'));
	} catch {
		// Without a shadow color the tinted fill still marks the message.
	}

	objc.call(glow, 'setFrame:', cgRect(objc, frame));
	objc.call(glow, 'setHidden:', false);

	try {
		const path = objc.call(
			objc.getClass('UIBezierPath')!,
			'bezierPathWithRoundedRect:cornerRadius:',
			cgRect(objc, { x: 0, y: 0, width: frame.width, height: frame.height }),
			radius,
		) as NativeObjectHandle;

		objc.call(objc.call(glow, 'layer') as NativeObjectHandle, 'setShadowPath:', objc.call(path, 'CGPath'));
	} catch {
		// The glow then follows the fill's shape.
	}
}

/** The view inside a reaction pill that Discord draws its box on: its `ReactionView`. */
function reactionBoxOf(objc: NativeObjCBridge, pill: NativeObjectHandle): NativeObjectHandle | undefined {
	'worklet';
	const stack = listOf(objc, objc.call(pill, 'subviews'));

	for (let step = 0; step < 12 && stack.length; step++) {
		const view = stack.shift()!;
		const name = objc.className(view) ?? '';

		if (name.endsWith('.ReactionView')) return view;
		if (Number(objc.call(view, 'tag')) !== PILL_TAG) stack.push(...listOf(objc, objc.call(view, 'subviews')));
	}

	return undefined;
}

/** Puts glass behind each reaction pill, in place of Discord's grey fill. */
function glassPills(state: BubbleState, reactions: NativeObjectHandle) {
	'worklet';
	const { objc } = state;
	const clear = objc.call(objc.getClass('UIColor')!, 'clearColor');

	for (const pill of pillsOf(objc, reactions)) {
		const bounds = rectOf(objc.call(pill, 'bounds'));
		let glass = listOf(objc, objc.call(pill, 'subviews')).find((child) => Number(objc.call(child, 'tag')) === PILL_TAG);

		if (!glass) {
			glass = objc.create('UIVisualEffectView', 'initWithEffect:', [glassEffect(state, 'other')]);
			objc.call(glass, 'setTag:', PILL_TAG);
			objc.call(glass, 'setUserInteractionEnabled:', false);
			objc.call(glass, 'setClipsToBounds:', true);
			objc.call(pill, 'insertSubview:atIndex:', glass, 0);
		}

		objc.call(pill, 'setBackgroundColor:', clear);
		objc.call(glass, 'setFrame:', cgRect(objc, { ...bounds, x: 0, y: 0 }));

		// Discord's own box around the emoji and count goes; a reaction that's yours gets blue glass instead.
		const box = reactionBoxOf(objc, pill);
		const mine = Boolean(box && state.mine.get(hashOf(objc, box)));
		const kind = mine ? 'own' : 'other';

		if (box) {
			objc.call(box, 'setBackgroundColor:', clear);
			objc.call(objc.call(box, 'layer') as NativeObjectHandle, 'setBorderWidth:', 0);
		}

		const glassHash = hashOf(objc, glass);

		if (state.pillKinds.get(glassHash) !== kind) {
			objc.call(glass, 'setEffect:', glassEffect(state, kind));
			state.pillKinds.set(glassHash, kind);
		}

		const layer = objc.call(glass, 'layer') as NativeObjectHandle;

		objc.call(layer, 'setCornerRadius:', bounds.height / 2);
		send(objc, layer, 'setCornerCurve:', 'continuous');
	}
}

/**
 * Keeps the avatar column in Discord's layout, which lays its text out for the column's width, and hides or shows it.
 * The row moves left instead, so the space it leaves never shows.
 */
function showAvatarColumn(objc: NativeObjCBridge, cell: NativeObjectHandle, show: boolean) {
	'worklet';
	const column = ivar(objc, cell, '_avatarWrapperView') ?? ivar(objc, cell, '_avatarView');

	if (!column) return;

	// 2.3.0 took the column out of the layout, which made text run wider than Discord laid it out; put it back.
	includeInLayout(objc, column, true);
	objc.call(column, 'setAlpha:', show ? 1 : 0);
}

/** Card-like media (polls, link embeds) that become glass cards in place of their solid fill. */
function isCard(name: string): boolean {
	'worklet';
	const lower = name.toLowerCase();

	return lower.includes('poll') || lower.includes('embed') || lower.includes('file');
}

/**
 * Turns a poll or embed into a glass card: the solid fill it and its full-size children paint gives way to glass,
 * with your own tint on your polls.
 */
function glassCard(state: BubbleState, card: NativeObjectHandle, own: boolean) {
	'worklet';
	const { objc } = state;
	const clear = objc.call(objc.getClass('UIColor')!, 'clearColor');
	const bounds = rectOf(objc.call(card, 'bounds'));
	let glass = listOf(objc, objc.call(card, 'subviews')).find((child) => Number(objc.call(child, 'tag')) === CARD_TAG);

	if (!glass) {
		// Cards take plain glass, without the bubbles' frosted backing, so they read as glass on a dark theme too.
		glass = objc.create('UIVisualEffectView', 'initWithEffect:', [glassEffect(state, own ? 'own' : 'card')]);
		objc.call(glass, 'setTag:', CARD_TAG);
		objc.call(glass, 'setUserInteractionEnabled:', false);
		objc.call(glass, 'setClipsToBounds:', true);
		objc.call(card, 'insertSubview:atIndex:', glass, 0);
	}

	// The card's colour may be painted by the card itself or by a view just inside it.
	objc.call(card, 'setBackgroundColor:', clear);

	for (const child of listOf(objc, objc.call(card, 'subviews'))) {
		if (Number(objc.call(child, 'tag')) === CARD_TAG) continue;

		const frame = rectOf(objc.call(child, 'frame'));

		if (frame.width >= bounds.width - 2 && frame.height >= bounds.height - 2) {
			objc.call(child, 'setBackgroundColor:', clear);

			// An embed's coloured stripe down its left edge, which reads as a stray line on glass.
			for (const inner of listOf(objc, objc.call(child, 'subviews'))) {
				const stripe = rectOf(objc.call(inner, 'frame'));

				if (stripe.width > 0 && stripe.width <= 4 && stripe.height >= frame.height - 2) objc.call(inner, 'setAlpha:', 0);
			}
		}
	}

	objc.call(glass, 'setFrame:', cgRect(objc, { ...bounds, x: 0, y: 0 }));

	const layer = objc.call(glass, 'layer') as NativeObjectHandle;

	objc.call(layer, 'setCornerRadius:', RADIUS);
	send(objc, layer, 'setCornerCurve:', 'continuous');
}

/** Hides the corner line that joins a reply preview to its message; in a bubble the preview sits inside it. */
function hideSpine(objc: NativeObjCBridge, reply: NativeObjectHandle) {
	'worklet';
	const stack = listOf(objc, objc.call(reply, 'subviews'));

	for (let visited = 0; stack.length && visited < 24; visited++) {
		const view = stack.pop()!;

		if ((objc.className(view) ?? '').includes('Spine')) {
			objc.call(view, 'setAlpha:', 0);
			continue;
		}

		stack.push(...listOf(objc, objc.call(view, 'subviews')));
	}
}

function restoreHolders(objc: NativeObjCBridge, touched: Touched) {
	'worklet';
	for (const key of ['reactions', 'mediaHolder'] as const) {
		const view = touched[key];

		if (view) setBoundsOrigin(objc, view, 0, key === 'reactions' ? 0 : rectOf(objc.call(view, 'bounds')).y);

		touched[key] = null;
	}

	if (touched.highlight) objc.call(touched.highlight, 'setAlpha:', 1);

	touched.highlight = null;
}

/** Moves a view's children so a span of them drawn at `drawn` lands at `target`, measured back from where Discord put them. */
function moveChildren(objc: NativeObjCBridge, view: NativeObjectHandle, drawnX: number, targetX: number, shift: number) {
	'worklet';
	const bounds = rectOf(objc.call(view, 'bounds'));
	// `drawnX` was measured with the view's current offset; Discord's own spot is that plus the offset.
	const original = drawnX + bounds.x;

	setBoundsOrigin(objc, view, Math.round(original + shift - targetX), bounds.y);
}

/** Styles one row after Discord lays it out. */
function decorate(state: BubbleState, cell: NativeObjectHandle) {
	'worklet';
	const { objc, options } = state;
	const content = objc.call(cell, 'contentView') as NativeObjectHandle | null;

	if (!content) return;

	const touched = touchedOf(state, objc, cell);
	const { id } = messageIdOf(objc, cell);
	const own = Boolean(id && state.own.has(id));
	const hideName = Boolean(id && state.hiddenNames.has(id));
	const cellBounds = rectOf(objc.call(cell, 'bounds'));
	// The row lays out in the room it was sized with, even if what the channel says has changed since.
	const extra =
		touched.sized && touched.sized.id === id
			? { top: touched.sized.top, time: touched.sized.time }
			: extraHeight(state, id);
	const tucked = touched.sized && touched.sized.id === id ? Boolean(touched.tucked) : Boolean(id && state.reacted.has(id));

	setNameHidden(objc, cell, touched, hideName, false);
	setAlpha(objc, ivar(objc, cell, '_timestampLabel'), touched, 'time', options.centeredTimes);

	const avatarColumn = ivar(objc, cell, '_avatarWrapperView') ?? ivar(objc, cell, '_avatarView');

	if (avatarColumn) objc.call(avatarColumn, 'setAlpha:', 0);

	const table = objc.call(cell, 'superview') as NativeObjectHandle | null;

	if (table) collapseDividers(state, table);

	restoreHolders(objc, touched);

	// Measure the reply preview where Discord put it, so moving it never builds on the last move.
	const replyHolder = ivar(objc, cell, '_headerView');

	if (replyHolder && touched.reply) setBoundsOrigin(objc, replyHolder, 0, rectOf(objc.call(replyHolder, 'bounds')).y);

	touched.reply = false;

	const measured = contentRect(objc, cell, content);
	const bubble = bubbleOf(state, content);
	const emoji = Boolean(id && state.emoji.has(id));
	const reply = ivar(objc, cell, '_headerView');
	const header = ivar(objc, cell, '_messageHeaderView');
	const headerShown = Boolean(header && !Boolean(objc.call(header, 'isHidden')));
	const replyShown = Boolean(reply && !Boolean(objc.call(reply, 'isHidden')));
	const preview = reply && replyShown ? contentRect(objc, cell, content, reply).rect : undefined;
	// The name rides inside the bubble with the text; over a message of only media it stays a plain label above it.
	const nameRect =
		header && headerShown && !hideName && measured.textRect
			? contentRect(objc, cell, content, header).rect
			: undefined;

	if (reply && replyShown) hideSpine(objc, reply);

	const textRect = measured.textRect && nameRect ? union(measured.textRect, nameRect) : measured.textRect;
	const anchor = textRect ?? measured.mediaRect ?? measured.rect;

	if (!anchor || !bubble) {
		if (bubble) objc.call(bubble, 'setHidden:', true);
		paintGlow(objc, content, undefined, RADIUS, undefined);
		setBoundsOrigin(objc, content, 0, -extra.top);
		touched.last = anchor ? 'no bubble view' : 'no content found';
		return;
	}

	const highlight = highlightOf(objc, content);
	const mentioned = Boolean(highlight && !Boolean(objc.call(highlight, 'isHidden')) && Number(objc.call(highlight, 'alpha')) > 0.01);

	// Read the tint Discord gave the row (gold for a mention, its own colour for a reply or jump) before hiding it.
	const tint = mentioned && highlight ? rgbaOf(objc, objc.call(highlight, 'backgroundColor')) : undefined;
	const glowColor = tint && tint[3]! > 0.01 ? [tint[0]!, tint[1]!, tint[2]!] : MENTION;

	if (mentioned && highlight) {
		objc.call(highlight, 'setAlpha:', 0);
		touched.highlight = highlight;
	}

	const gap = options.tight ? 1 : 3;
	const left = MARGIN;
	const right = cellBounds.width - MARGIN;
	let frame: Rect | undefined;

	// A forward puts its embed between text above and text below: then the bubble wraps the embed too.
	const enclosed = Boolean(
		textRect &&
			measured.mediaRect &&
			measured.mediaRect.y > textRect.y &&
			measured.mediaRect.y + measured.mediaRect.height <= textRect.y + textRect.height + 2,
	);
	const wrapped = enclosed && textRect && measured.mediaRect ? union(textRect, measured.mediaRect) : textRect;

	// The bubble wraps the text and the name; media sits on its own beside it, like in Messages.
	if (textRect && wrapped) {
		const below = measured.reactionsRect ? measured.reactionsRect.y - ACCESSORY_GAP : Number.POSITIVE_INFINITY;
		const mediaTop =
			!enclosed && measured.mediaRect && measured.mediaRect.y > textRect.y ? measured.mediaRect.y - ACCESSORY_GAP : Number.POSITIVE_INFINITY;
		const above = preview ? preview.y + preview.height + ACCESSORY_GAP : Number.NEGATIVE_INFINITY;
		const top = Math.max(textRect.y - V_PAD, -extra.top + extra.time + gap, Math.min(above, textRect.y - 1));
		const bottom = Math.min(
			textRect.y + textRect.height + V_PAD,
			cellBounds.height - extra.top - gap,
			Math.max(Math.min(below, mediaTop), textRect.y + textRect.height + 1),
		);

		frame = {
			x: wrapped.x - H_PAD,
			y: top,
			width: Math.max(MIN_WIDTH, wrapped.width + H_PAD * 2),
			height: Math.max(0, bottom - top),
		};
	}

	// Each row's content moves as one: yours to the right edge, everyone else's to the left.
	const lead = frame ?? measured.mediaRect ?? anchor;
	const shift = own ? Math.round(right - (lead.x + lead.width)) : Math.round(left - lead.x);

	setBoundsOrigin(objc, content, -shift, -extra.top);

	// Media lines up on its own: flush right under your bubble, flush left under theirs (inside it, in a forward).
	const inset = enclosed ? H_PAD : 0;
	const placedMedia = measured.mediaRect
		? { ...measured.mediaRect, x: own ? right - inset - measured.mediaRect.width : left + inset }
		: undefined;

	if (measured.media && measured.mediaRect && placedMedia) {
		const holder = objc.call(measured.media, 'superview') as NativeObjectHandle | null;
		const layer = objc.call(measured.media, 'layer') as NativeObjectHandle;

		objc.call(layer, 'setCornerRadius:', RADIUS);
		send(objc, layer, 'setCornerCurve:', 'continuous');
		objc.call(measured.media, 'setClipsToBounds:', true);

		if (isCard(objc.className(measured.media) ?? '')) glassCard(state, measured.media, own);

		if (holder) {
			moveChildren(objc, holder, measured.mediaRect.x, placedMedia.x, shift);
			touched.mediaHolder = holder;
		}
	}

	// The reply preview sits above the bubble, along its left edge, or its right edge on your own replies.
	if (reply && preview) {
		const width = Math.min(preview.width, right - left);
		const target = own ? right - width : left + (frame ? H_PAD : 0);

		moveChildren(objc, reply, preview.x, Math.max(left, target), shift);
		touched.reply = true;
	}

	// Tapbacks tuck onto the bubble's bottom corner, like in Messages: under its left corner for yours, its right
	// corner for theirs.
	if (measured.reactions && measured.reactionsRect) {
		// Where the thing they tuck onto ends up: the picture on a media message, else the bubble.
		const edge = tucked && placedMedia ? placedMedia : frame ? { ...frame, x: frame.x + shift } : (placedMedia ?? { ...anchor, x: anchor.x + shift });
		const width = measured.reactionsRect.width;
		const target = tucked
			? own
				? Math.max(left, edge.x - 6)
				: Math.min(right - width, edge.x + edge.width - width + 6)
			: own
				? right - width
				: left;

		moveChildren(objc, measured.reactions, measured.reactionsRect.x, target, shift);
		setBoundsOrigin(objc, measured.reactions, rectOf(objc.call(measured.reactions, 'bounds')).x, tucked ? TUCK : 0);
		objc.call(content, 'bringSubviewToFront:', objc.call(measured.reactions, 'superview') as NativeObjectHandle);
		touched.reactions = measured.reactions;
		glassPills(state, measured.reactions);
	}

	const kind: GlassKind = mentioned ? 'mention' : own ? 'own' : 'other';

	if (touched.effect !== kind) {
		objc.call(bubble, 'setEffect:', glassEffect(state, kind));
		touched.effect = kind;
	}

	// A run starts where Discord shows a name or a reply; where it ends comes from the channel's messages.
	const start = headerShown || replyShown || !state.known || !id || state.runStarts.has(id);
	const end = !state.known || !id || state.runEnds.has(id);
	const join = options.tight ? JOIN_RADIUS : RADIUS;
	const near = (first: boolean) => (first ? RADIUS : join);
	// Corners in the order top left, top right, bottom left, bottom right; runs join on the sender's side.
	const corners: [number, number, number, number] = own
		? [RADIUS, near(start), RADIUS, near(end)]
		: [near(start), RADIUS, near(end), RADIUS];

	if (frame) {
		shapeBubble(state, bubble, touched, corners);
		objc.call(bubble, 'setFrame:', cgRect(objc, frame));
	}

	objc.call(bubble, 'setHidden:', emoji || !frame);
	objc.call(content, 'sendSubviewToBack:', bubble);
	paintGlow(objc, content, mentioned && !emoji ? (frame ?? measured.mediaRect) : undefined, RADIUS, glowColor);

	const glow = objc.call(content, 'viewWithTag:', GLOW_TAG) as NativeObjectHandle | null;

	if (glow) objc.call(content, 'sendSubviewToBack:', glow);

	const r = (rect?: Rect) => (rect ? `${Math.round(rect.x)},${Math.round(rect.y)} ${Math.round(rect.width)}x${Math.round(rect.height)}` : '-');

	touched.last = `text ${r(textRect)} media ${r(measured.mediaRect)} reply ${r(preview)} reactions ${r(measured.reactionsRect)} (${measured.reactions ? objc.className(measured.reactions) : '-'}) → bubble ${r(frame)}, shift ${shift}`;

	const text = id && extra.time >= TIME_ROOM ? state.times.get(id) : undefined;
	const label = timeLabelOf(objc, cell, Boolean(text));

	if (label) {
		objc.call(label, 'setHidden:', !text);

		if (text) {
			objc.call(label, 'setText:', text);
			objc.call(label, 'setFrame:', cgRect(objc, { x: 0, y: ROW_PAD + 5, width: cellBounds.width, height: 14 }));
			objc.call(cell, 'bringSubviewToFront:', label);
		}
	}

	// "Delivered" under your latest message, right-aligned under it, in the room the row was sized with.
	const status = id && state.status?.id === id ? state.status.text : undefined;
	const statusLabel = statusLabelOf(objc, cell, Boolean(status));

	if (statusLabel) {
		objc.call(statusLabel, 'setHidden:', !status);

		if (status) {
			const failed = status === 'Not Delivered';

			objc.call(statusLabel, 'setText:', status);
			objc.call(
				statusLabel,
				'setTextColor:',
				failed
					? objc.call(objc.getClass('UIColor')!, 'systemRedColor')
					: objc.call(objc.getClass('UIColor')!, 'secondaryLabelColor'),
			);
			objc.call(
				statusLabel,
				'setFrame:',
				cgRect(objc, { x: MARGIN, y: cellBounds.height - STATUS_ROOM - ROW_PAD + 2, width: cellBounds.width - MARGIN * 2 - 4, height: 13 }),
			);
			objc.call(cell, 'bringSubviewToFront:', statusLabel);
		}
	}

	showStamp(state, cell, id && id === state.revealed ? 1 : 0);
}

/** Puts back what the plugin changed on a row, before Discord reuses it for another message. */
function reset(state: BubbleState, cell: NativeObjectHandle) {
	'worklet';
	const { objc } = state;
	const touched = touchedOf(state, objc, cell);
	const content = objc.call(cell, 'contentView') as NativeObjectHandle | null;

	setNameHidden(objc, cell, touched, false, false);
	setAlpha(objc, ivar(objc, cell, '_timestampLabel'), touched, 'time', false);
	const reply = ivar(objc, cell, '_headerView');

	if (reply && touched.reply) setBoundsOrigin(objc, reply, 0, rectOf(objc.call(reply, 'bounds')).y);

	touched.reply = false;
	restoreHolders(objc, touched);

	if (content) {
		setBoundsOrigin(objc, content, 0, 0);
		paintGlow(objc, content, undefined, RADIUS, undefined);

		const bubble = objc.call(content, 'viewWithTag:', BUBBLE_TAG) as NativeObjectHandle | null;

		if (bubble) objc.call(bubble, 'setHidden:', true);
	}

	const label = timeLabelOf(objc, cell, false);

	if (label) objc.call(label, 'setHidden:', true);

	const statusLabel = statusLabelOf(objc, cell, false);

	if (statusLabel) objc.call(statusLabel, 'setHidden:', true);

	const stamp = objc.call(cell, 'viewWithTag:', STAMP_TAG) as NativeObjectHandle | null;

	if (stamp) objc.call(stamp, 'setAlpha:', 0);
}

function visibleCells(objc: NativeObjCBridge): NativeObjectHandle[] {
	'worklet';
	const app = objc.call(objc.getClass('UIApplication')!, 'sharedApplication') as NativeObjectHandle;
	const stack = listOf(objc, objc.call(app, 'windows'));
	const cells: NativeObjectHandle[] = [];
	let visited = 0;

	while (stack.length && visited < 6000) {
		const view = stack.pop()!;

		visited += 1;

		if (objc.className(view) === CELL) {
			cells.push(view);
			continue;
		}

		for (const child of listOf(objc, objc.call(view, 'subviews'))) stack.push(child);
	}

	return cells;
}

/**
 * @description Hooks Discord's message rows so each one is sized and styled as an iMessage bubble.
 * @param scope The UI scope whose hooks go when the plugin stops.
 * @param options The settings that shape the bubbles.
 */
export function installBubbles(scope: NativeUIScope, options: BubbleOptions) {
	'worklet';
	const objc = scope.objc;

	if (!objc) return;

	const state: BubbleState = {
		objc,
		options,
		known: false,
		dm: false,
		own: new Set(),
		hiddenNames: new Set(),
		runStarts: new Set(),
		runEnds: new Set(),
		emoji: new Set(),
		times: new Map(),
		reacted: new Set(),
		stamps: new Map(),
		mine: new Map(),
		pillKinds: new Map(),
		swipe: {},
		touched: new Map(),
		effects: {},
		dividers: new Set(),
		errors: [],
	};

	holder()[STATE_KEY] = state;

	objc.hook(CELL, 'sizeThatFits:', {
		replace: ({ self, args, original }) => {
			let extra = 0;

			try {
				const { id } = messageIdOf(objc, self);

				// The name row leaves Discord's layout before it sizes the row, so the row closes up where it was.
				const touched = touchedOf(state, objc, self);
				const room = extraHeight(state, id);

				setNameHidden(objc, self, touched, Boolean(id && state.hiddenNames.has(id)), true);
				showAvatarColumn(objc, self, false);
				touched.sized = { id, top: room.top, time: room.time };
				touched.tucked = Boolean(id && state.reacted.has(id));
				extra = room.total;
			} catch (error) {
				note(state, error);
			}

			const size = sizeOf(original(...args));

			return objc.struct('CGSize', { width: size.width, height: size.height + extra });
		},
	});
	objc.hook(CELL, 'layoutSubviews', {
		after: ({ self }) => {
			try {
				decorate(state, self);
			} catch (error) {
				note(state, error);

				try {
					touchedOf(state, objc, self).last = `error: ${String(error)}`;
				} catch {
					// The report shows the error at the top instead.
				}
			}
		},
	});
	objc.hook(CELL, 'prepareForReuse', {
		after: ({ self }) => {
			try {
				reset(state, self);
			} catch (error) {
				note(state, error);
			}
		},
	});

	// Extras hook after the core layout hooks, each on its own: one Discord changed never stops the bubbles.
	const optionalHook = (cls: string, selector: string, handlers: Record<string, unknown>) => {
		try {
			objc.hook(cls, selector, handlers as never);
		} catch (error) {
			note(state, `${cls} ${selector}: ${String(error)}`);
		}
	};

	const counts: Record<string, number> = {};
	const seen = (key: string, value: unknown) => {
		counts[key] = (counts[key] ?? 0) + 1;
		state.swipe[key] = `${counts[key]}× last ${value === undefined ? '-' : JSON.stringify(unbox(value))}`;
	};

	// Discord gives a reaction you've added a blue fill; the fill never lands, and the pill gets blue glass instead.
	const reactionView = 'DiscordChatComponentsSwift.ReactionView';

	if (objc.getClass(reactionView)) {
		optionalHook(reactionView, 'setBackgroundColor:', {
			replace: ({ self, args, original }: { self: NativeObjectHandle; args: unknown[]; original: (...values: unknown[]) => unknown }) => {
				try {
					const rgba = rgbaOf(objc, args[0]);

					state.mine.set(hashOf(objc, self), Boolean(rgba && rgba[3]! > 0.05 && rgba[2]! > rgba[0]! + 0.15));
				} catch (error) {
					note(state, error);
				}

				return original(objc.call(objc.getClass('UIColor')!, 'clearColor'));
			},
		});
	}

	// Pressing a message shrinks it a little, like in Messages, instead of Discord's grey wash.
	const press = ({ self, args }: { self: NativeObjectHandle; args: unknown[] }) => {
		try {
			const content = objc.call(self, 'contentView') as NativeObjectHandle | null;
			const scale = args[0] ? PRESS_SCALE : 1;

			if (content) objc.call(content, 'setTransform:', objc.struct('CGAffineTransform', { a: scale, b: 0, c: 0, d: scale, tx: 0, ty: 0 }));
			seen('press', args[0]);

			// A quick tap shows that message's time beside it; tapping it again, or another message, moves it on.
			if (args[0]) {
				state.pressedAt = Date.now();
			} else if (state.pressedAt !== undefined && Date.now() - state.pressedAt < TAP_MS) {
				const { id } = messageIdOf(objc, self);

				state.revealed = id && state.revealed !== id ? id : undefined;
				state.pressedAt = undefined;

				for (const cell of visibleCells(objc)) {
					showStamp(state, cell, messageIdOf(objc, cell).id === state.revealed && state.revealed ? 1 : 0);
				}
			} else {
				state.pressedAt = undefined;
			}
		} catch (error) {
			note(state, error);
		}

		return undefined;
	};

	optionalHook(CELL, 'setHighlighted:animated:', { replace: press });
	// Selection has no look of its own either; it never toggles the time, or one tap would toggle it twice.
	optionalHook(CELL, 'setSelected:animated:', { replace: () => undefined });

	// Swiping a message left (Discord's swipe-to-reply) shows its time beside it as the swipe goes, like Messages.
	// The reply view sits just past the row's right edge and slides in as you swipe; how far it has come is the progress.
	if (objc.getClass('DCDSwipeToReplyView')) {
		optionalHook('DCDSwipeToReplyView', 'layoutSubviews', {
			after: ({ self }: { self: NativeObjectHandle }) => {
				try {
					const content = objc.call(self, 'superview') as NativeObjectHandle | null;
					const cell = content ? (objc.call(content, 'superview') as NativeObjectHandle | null) : null;

					if (!content || !cell || objc.className(cell) !== CELL) return;

					const width = rectOf(objc.call(content, 'bounds')).width;
					const frame = rectOf(objc.call(self, 'frame'));
					const travelled = Math.max(width - frame.x, frame.width);
					const progress = Math.min(1, Math.max(0, travelled / 60));

					seen('swipe', travelled);

					const { id } = messageIdOf(objc, cell);

					showStamp(state, cell, id && id === state.revealed ? 1 : progress);
				} catch (error) {
					note(state, error);
				}
			},
		});
	}
}

/**
 * @description Hands the UI thread what the open channel's messages say, and lays the rows on screen out again.
 * @param conversation Whose messages are whose, where runs start and end, emoji-only messages and centered times.
 */
export function setConversation(conversation: ConversationState) {
	'worklet';
	const state = holder()[STATE_KEY];

	if (!state) return;

	// Rows only need laying out again when something they show changed, not on every message.
	const signature = [
		conversation.dm,
		conversation.own.join(),
		conversation.hiddenNames.join(),
		conversation.runStarts.join(),
		conversation.runEnds.join(),
		conversation.emoji.join(),
		Object.keys(conversation.times).join(),
		conversation.reacted.join(),
		conversation.status ? `${conversation.status.id}:${conversation.status.text}` : '',
	].join('|');
	const resized =
		conversation.reacted.join() !== [...state.reacted].join() ||
		(conversation.status?.id ?? '') !== (state.status?.id ?? '');
	const changed = signature !== state.signature;

	state.signature = signature;
	state.known = true;
	state.dm = conversation.dm;
	state.own = new Set(conversation.own);
	state.hiddenNames = new Set(conversation.hiddenNames);
	state.runStarts = new Set(conversation.runStarts);
	state.runEnds = new Set(conversation.runEnds);
	state.emoji = new Set(conversation.emoji);
	state.times = new Map(Object.entries(conversation.times));
	state.reacted = new Set(conversation.reacted);
	state.stamps = new Map(Object.entries(conversation.stamps));
	state.status = conversation.status;

	if (!changed) return;

	try {
		const cells = visibleCells(state.objc);

		for (const cell of cells) state.objc.call(cell, 'setNeedsLayout');

		// A row that gains or loses its "Delivered" label or tucked tapbacks changes height; the table measures again.
		const table = resized && cells[0] ? (state.objc.call(cells[0], 'superview') as NativeObjectHandle | null) : null;

		if (table && state.objc.respondsTo(table, 'beginUpdates')) {
			state.objc.call(table, 'beginUpdates');
			state.objc.call(table, 'endUpdates');
		}
	} catch (error) {
		note(state, error);
	}
}

/** Size and spacing of the typing bubble, like the one Messages shows while someone types. */
const TYPING = { width: 58, height: 36, dot: 8, gap: 4, bottom: 10 };

/** Makes the glass bubble with three pulsing dots, once. */
function makeTyping(state: BubbleState, container: NativeObjectHandle): NativeObjectHandle | null {
	'worklet';
	const { objc } = state;
	const effect = glassEffect(state, 'other');

	if (!effect) return null;

	const bubble = objc.create('UIVisualEffectView', 'initWithEffect:', [effect]);
	const layer = objc.call(bubble, 'layer') as NativeObjectHandle;

	objc.call(bubble, 'setTag:', TYPING_TAG);
	objc.call(bubble, 'setUserInteractionEnabled:', false);
	objc.call(bubble, 'setClipsToBounds:', true);
	objc.call(layer, 'setCornerRadius:', TYPING.height / 2);
	send(objc, layer, 'setCornerCurve:', 'continuous');

	const content = objc.call(bubble, 'contentView') as NativeObjectHandle;
	const color = objc.call(objc.getClass('UIColor')!, 'secondaryLabelColor');
	const span = TYPING.dot * 3 + TYPING.gap * 2;

	for (let index = 0; index < 3; index++) {
		const dot = objc.alloc('UIView');
		const dotLayer = objc.call(dot, 'layer') as NativeObjectHandle;

		objc.call(dot, 'setBackgroundColor:', color);
		objc.call(dotLayer, 'setCornerRadius:', TYPING.dot / 2);
		objc.call(
			dot,
			'setFrame:',
			cgRect(objc, {
				x: (TYPING.width - span) / 2 + index * (TYPING.dot + TYPING.gap),
				y: (TYPING.height - TYPING.dot) / 2,
				width: TYPING.dot,
				height: TYPING.dot,
			}),
		);

		try {
			const pulse = objc.call(objc.getClass('CABasicAnimation')!, 'animationWithKeyPath:', 'opacity') as NativeObjectHandle;
			const number = objc.getClass('NSNumber')!;

			objc.call(pulse, 'setFromValue:', objc.call(number, 'numberWithFloat:', 1));
			objc.call(pulse, 'setToValue:', objc.call(number, 'numberWithFloat:', 0.25));
			objc.call(pulse, 'setDuration:', 0.6);
			objc.call(pulse, 'setAutoreverses:', true);
			objc.call(pulse, 'setRepeatCount:', 1e9);
			objc.call(pulse, 'setTimeOffset:', index * 0.2);
			objc.call(dotLayer, 'addAnimation:forKey:', pulse, 'typing');
		} catch (error) {
			note(state, error);
		}

		objc.call(content, 'addSubview:', dot);
	}

	objc.call(container, 'addSubview:', bubble);

	return bubble;
}

/**
 * @description Shows or hides the typing bubble at the bottom left of the chat, in place of Discord's typing text.
 * @param typing Whether anyone other than you is typing in the open channel.
 */
export function setTyping(typing: boolean) {
	'worklet';
	const state = holder()[STATE_KEY];

	if (!state) return;

	const { objc } = state;

	try {
		const cells = visibleCells(objc);
		const table = cells[0] ? (objc.call(cells[0], 'superview') as NativeObjectHandle | null) : null;
		const container = table ? (objc.call(table, 'superview') as NativeObjectHandle | null) : null;

		if (!container) return;

		let bubble = objc.call(container, 'viewWithTag:', TYPING_TAG) as NativeObjectHandle | null;

		if (!bubble && typing) bubble = makeTyping(state, container);
		if (!bubble) return;

		// The chat runs on under the message bar, so sit just above where its last message ends, not at the very bottom.
		const tableFrame = rectOf(objc.call(table!, 'frame'));
		const inset = unbox(send(objc, table!, 'adjustedContentInset')) as { bottom?: number };
		const floor = tableFrame.y + tableFrame.height - Number(inset.bottom ?? 0);

		objc.call(
			bubble,
			'setFrame:',
			cgRect(objc, { x: MARGIN, y: floor - TYPING.height - TYPING.bottom, width: TYPING.width, height: TYPING.height }),
		);
		objc.call(bubble, 'setHidden:', !typing);
		objc.call(container, 'bringSubviewToFront:', bubble);
		state.typing = bubble;
	} catch (error) {
		note(state, error);
	}
}

/**
 * @description Gives every row on screen back Discord's own look, when the plugin stops.
 */
export function removeBubbles() {
	'worklet';
	const state = holder()[STATE_KEY];

	if (!state) return;

	if (state.typing) state.objc.call(state.typing, 'removeFromSuperview');

	for (const cell of visibleCells(state.objc)) {
		try {
			reset(state, cell);
			showAvatarColumn(state.objc, cell, true);

			const content = state.objc.call(cell, 'contentView') as NativeObjectHandle | null;
			const bubble = content
				? (state.objc.call(content, 'viewWithTag:', BUBBLE_TAG) as NativeObjectHandle | null)
				: null;

			if (bubble) state.objc.call(bubble, 'removeFromSuperview');
		} catch (error) {
			note(state, error);
		}
	}

	holder()[STATE_KEY] = undefined;
}

function describeTree(objc: NativeObjCBridge, root: NativeObjectHandle, lines: string[]) {
	'worklet';
	const stack: { view: NativeObjectHandle; depth: number }[] = [{ view: root, depth: 0 }];
	let count = 0;

	while (stack.length && count < 140) {
		const { view, depth } = stack.pop()!;
		const frame = rectOf(objc.call(view, 'frame'));
		const hidden = Boolean(objc.call(view, 'isHidden'));
		const alpha = Number(objc.call(view, 'alpha'));
		const name = objc.className(view) ?? '?';
		const flags = [
			hidden ? 'hidden' : '',
			alpha < 1 ? `alpha ${alpha.toFixed(2)}` : '',
			objc.respondsTo(view, 'layoutManager') ? 'layoutManager' : '',
			objc.respondsTo(view, 'attributedText') ? 'attributedText' : '',
		]
			.filter(Boolean)
			.join(' ');

		count += 1;
		lines.push(
			`${'  '.repeat(depth + 1)}${name} ${Math.round(frame.x)},${Math.round(frame.y)} ${Math.round(frame.width)}x${Math.round(frame.height)}${flags ? ` [${flags}]` : ''}`,
		);

		if (depth < 12) {
			const children = listOf(objc, objc.call(view, 'subviews'));

			for (let index = children.length - 1; index >= 0; index--) stack.push({ view: children[index]!, depth: depth + 1 });
		}
	}
}

/**
 * @description Describes the message rows on screen, for pasting to Claude when bubbles look wrong. Message text is left out.
 * @returns The report.
 */
function describeBubblesUnsafe(): string {
	'worklet';
	const state = holder()[STATE_KEY];

	if (!state) return 'iMessage Bubbles is not running on this thread.';

	const { objc } = state;
	const lines = [
		'# iMessage Bubbles 2.8.1',
		`known ${state.known} dm ${state.dm} own ${state.own.size} hiddenNames ${state.hiddenNames.size} runs ${state.runStarts.size}/${state.runEnds.size} emoji ${state.emoji.size} times ${state.times.size}`,
		`glass ${Boolean(objc.getClass('UIGlassEffect'))} corners ${Boolean(objc.getClass('UICornerConfiguration'))}`,
		`status ${state.status ? `${state.status.text} on ${state.status.id}` : 'none'} reacted ${state.reacted.size} mine ${[...state.mine.values()].filter(Boolean).length}/${state.mine.size} typing ${state.typing ? 'made' : 'none'}`,
		...Object.entries(state.swipe).map(([key, value]) => `diag ${key}: ${value}`),
		...state.errors.map((error) => `error: ${error}`),
	];
	const cells = visibleCells(objc).slice(0, 8);
	const table = cells[0] ? (objc.call(cells[0], 'superview') as NativeObjectHandle | null) : null;

	if (table) {
		const kinds = [...new Set(listOf(objc, objc.call(table, 'subviews')).map((view) => objc.className(view) ?? '?'))];

		lines.push(`table ${objc.className(table)} rows: ${kinds.join(', ')}`, `collapsed dividers: ${[...state.dividers].join(', ') || 'none'}`);
	}

	for (const cell of cells) {
		const { id, path } = messageIdOf(objc, cell);
		const touched = state.touched.get(hashOf(objc, cell));
		const header = ivar(objc, cell, '_messageHeaderView');
		const content = objc.call(cell, 'contentView') as NativeObjectHandle | null;
		const model = send(objc, cell, 'viewModel') as NativeObjectHandle | null | undefined;

		lines.push(
			'',
			`## row ${Math.round(rectOf(objc.call(cell, 'frame')).y)} (${path})`,
			`own ${Boolean(id && state.own.has(id))} hideName ${Boolean(id && state.hiddenNames.has(id))} start ${Boolean(id && state.runStarts.has(id))} end ${Boolean(id && state.runEnds.has(id))} header ${header ? (Boolean(objc.call(header, 'isHidden')) ? 'hidden' : 'shown') : 'none'}`,
			`viewModel ${model ? objc.className(model) : 'none'}${model ? ` id selectors: ${['messageId', 'messageID', 'id', 'identifier', 'message'].filter((selector) => objc.respondsTo(model, selector)).join(', ') || 'none'}` : ''}`,
			`last: ${touched?.last ?? 'not styled'}`,
		);

		if (content) describeTree(objc, content, lines);
	}

	return lines.join('\n');
}

export function describeBubbles(): string {
	'worklet';
	try {
		return describeBubblesUnsafe();
	} catch (error) {
		return `native report failed: ${String(error)}`;
	}
}

export default { describeBubbles, installBubbles, removeBubbles, setConversation, setTyping };
