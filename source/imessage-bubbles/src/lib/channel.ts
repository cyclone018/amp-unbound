import type { NativeBridge } from '@unbound-app/api/native';
import { flux } from '@unbound-app/api';
import { settings } from '@unbound-app/settings';

import { conversationState, type ChatMessage } from '~/lib/conversation';
import { bubbles } from '~/native/bubbles';

type Store = {
	addChangeListener?(listener: () => void): void;
	removeChangeListener?(listener: () => void): void;
};

const MessageStore = flux.getStore('Message') as Store & {
	getMessages?(channelId: string): { toArray?(): ChatMessage[] } | undefined;
};
const SelectedChannelStore = flux.getStore('SelectedChannel') as Store & { getChannelId?(): string | undefined };
const ChannelStore = flux.getStore('Channel') as Store & { getChannel?(id: string): { type?: number } | undefined };
const UserStore = flux.getStore('User') as Store & { getCurrentUser?(): { id?: string } | undefined };
const TypingStore = flux.getStore('Typing') as Store & { getTypingUsers?(channelId: string): Record<string, unknown> | undefined };

/** Discord's one-on-one DM channel type. */
const DM_CHANNEL = 1;
/** How long a burst of store changes is waited out before the rows are told, in milliseconds. */
const SETTLE_MS = 60;

/** How strongly each Frost choice backs the glass. */
const FROST: Record<string, number> = { subtle: 0, frosted: 0.6, solid: 1 };

const TINTS: Record<string, number[] | null> = {
	blue: [10 / 255, 132 / 255, 1, 0.55],
	green: [48 / 255, 209 / 255, 88 / 255, 0.55],
	none: null,
};

let native: NativeBridge | undefined;
let scope: { dispose(): void } | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;
let lastMessages: unknown;
let lastChannel: string | undefined;
let lastTyping = false;

/** Shows the typing bubble while anyone but you types in the open channel. */
function pushTyping() {
	if (!native) return;

	const channelId = SelectedChannelStore.getChannelId?.();
	const selfId = UserStore.getCurrentUser?.()?.id;
	const typing = channelId
		? Object.keys(TypingStore.getTypingUsers?.(channelId) ?? {}).some((userId) => userId !== selfId)
		: false;

	if (typing === lastTyping) return;

	lastTyping = typing;
	native.ui.run(bubbles.setTyping, typing);
}

function push(force = false) {
	timer = undefined;

	if (!native) return;

	const channelId = SelectedChannelStore.getChannelId?.();
	const messages = channelId ? MessageStore.getMessages?.(channelId) : undefined;

	if (!force && messages === lastMessages && channelId === lastChannel) return;

	lastMessages = messages;
	lastChannel = channelId;

	const state = conversationState(messages?.toArray?.() ?? [], {
		selfId: UserStore.getCurrentUser?.()?.id,
		dm: Boolean(channelId && ChannelStore.getChannel?.(channelId)?.type === DM_CHANNEL),
		dmNames: settings.dmNames === true,
		centeredTimes: settings.centeredTimes !== false,
		bigEmoji: settings.bigEmoji !== false,
		now: Date.now(),
	});

	native.ui.run(bubbles.setConversation, state);
}

function schedule() {
	timer ??= setTimeout(push, SETTLE_MS);
}

function pushAll() {
	push(true);
}

/**
 * @description Starts the bubbles: hooks the message rows on the UI thread and keeps them told about the open channel.
 * @param bridge The plugin's native bridge.
 */
export function startBubbles(bridge: NativeBridge) {
	if (!bridge.objc) return;

	native = bridge;

	const ui = bridge.ui.createScope();

	scope = ui;
	bridge.ui.run(bubbles.installBubbles, ui, {
		ownTint: TINTS[String(settings.ownTint)] ?? TINTS.blue!,
		clear: settings.glassStyle === 'clear',
		frost: FROST[String(settings.frost ?? 'frosted')] ?? FROST.frosted!,
		tight: settings.tightGroups !== false,
		centeredTimes: settings.centeredTimes !== false,
	});

	MessageStore.addChangeListener?.(schedule);
	SelectedChannelStore.addChangeListener?.(schedule);
	TypingStore.addChangeListener?.(pushTyping);
	SelectedChannelStore.addChangeListener?.(pushTyping);
	pushAll();
}

/**
 * @description Stops the bubbles and gives the rows on screen back Discord's look.
 */
export function stopBubbles() {
	MessageStore.removeChangeListener?.(schedule);
	SelectedChannelStore.removeChangeListener?.(schedule);
	TypingStore.removeChangeListener?.(pushTyping);
	SelectedChannelStore.removeChangeListener?.(pushTyping);
	lastTyping = false;

	if (timer) clearTimeout(timer);

	timer = undefined;
	lastMessages = undefined;
	lastChannel = undefined;

	if (native) native.ui.run(bubbles.removeBubbles);

	scope?.dispose();
	scope = undefined;
	native = undefined;
}

/**
 * @description Reads how the rows on screen are laid out.
 * @returns The report, or `undefined` while the bubbles aren't running.
 */
export async function bubbleReport(): Promise<string | undefined> {
	if (!native) return undefined;

	return native.ui.call(bubbles.describeBubbles);
}

/** What the JS side knows about the open conversation, which needs no trip to the UI thread. */
export function conversationReport(): string {
	const channelId = SelectedChannelStore.getChannelId?.();
	const messages = channelId ? MessageStore.getMessages?.(channelId)?.toArray?.() ?? [] : [];

	return [
		'# iMessage Bubbles (JS)',
		`running ${native !== undefined ? "yes" : "no"} channel ${channelId ?? 'none'} messages ${messages.length}`,
		`settings tint ${String(settings.ownTint ?? 'blue')} tight ${String(settings.tightGroups !== false)} times ${String(settings.centeredTimes !== false)} emoji ${String(settings.bigEmoji !== false)}`,
	].join('\n');
}
