import { flux, toasts } from '@unbound-app/api';

import { shouldBlock } from '~/lib/rule';
import { status } from '~/lib/idle';

/** Private calls: a one-on-one DM and a group DM. */
const PRIVATE = new Set([1, 3]);

type Stores = {
	selected?: { getVoiceChannelId?: () => string | null };
	channels?: { getChannel?: (id: string) => { type?: number } | undefined };
	voice?: { getVoiceStatesForChannel?: (id: string) => Record<string, unknown> | undefined };
	users?: { getCurrentUser?: () => { id?: string } | undefined };
};

function stores(): Stores {
	return {
		selected: flux.getStore('SelectedChannel' as never) as Stores['selected'],
		channels: flux.getStore('Channel' as never) as Stores['channels'],
		voice: flux.getStore('VoiceState' as never) as Stores['voice'],
		users: flux.getStore('User' as never) as Stores['users'],
	};
}

/** How many people other than you are in a voice channel, or undefined if it can't be read. */
function othersIn(s: Stores, id: string): number | undefined {
	const states = s.voice?.getVoiceStatesForChannel?.(id);
	const me = s.users?.getCurrentUser?.()?.id;

	if (!states) return undefined;

	return Object.keys(states).filter((user) => user !== me).length;
}

let aloneSince: number | undefined;
let lastBlock = 0;

/** Re-reads whether you're alone in your call, starting the clock when you become alone. */
function track() {
	try {
		const s = stores();
		const id = s.selected?.getVoiceChannelId?.();
		const others = id ? othersIn(s, id) : undefined;

		if (!id || others === undefined || others > 0) aloneSince = undefined;
		else aloneSince ??= Date.now();
	} catch {
		// Tracking only; nothing to undo.
	}
}

/**
 * @description Keeps you in a DM call when Discord tries to leave it after you've been alone for a while. Hanging up
 * yourself while alone takes a second tap, and a toast says so.
 * @returns A function that removes the guard.
 */
export function guardCalls(): () => void {
	const offs = [
		flux.onAction('VOICE_STATE_UPDATES' as never, (() => track()) as never),
		flux.onAction('RTC_CONNECTION_STATE' as never, (() => track()) as never),
		flux.interceptAction('VOICE_CHANNEL_SELECT' as never, ((action: { channelId?: string | null }) => {
			// Switching to a call or channel starts the clock again once it has gone through.
			if (action.channelId) {
				aloneSince = undefined;
				setTimeout(track, 2000);
				return false;
			}

			const s = stores();
			const id = s.selected?.getVoiceChannelId?.();

			if (!id) return false;

			const type = s.channels?.getChannel?.(id)?.type;
			const others = othersIn(s, id);
			const now = Date.now();
			const call = {
				private: type !== undefined && PRIVATE.has(type),
				alone: others === 0,
				aloneForMs: aloneSince ? now - aloneSince : 0,
				sinceBlockMs: now - lastBlock,
			};
			const block = shouldBlock(call);
			const where = (new Error().stack ?? '').split('\n').slice(2, 30).map((line) => line.trim().replace(/\(address at .*?(:\d+:\d+)\)/, '$1')).join(' < ');

			status.hangups.unshift(
				`${new Date().toLocaleTimeString()} ${block ? 'BLOCKED' : 'allowed'} leave of ${id} (type ${type}, others ${others}, alone ${Math.round(call.aloneForMs / 1000)}s): ${where}`,
			);
			status.hangups.length = Math.min(status.hangups.length, 6);

			if (block) {
				lastBlock = now;
				toasts.info('KEPT_IN_CALL');
				return true;
			}

			return false;
		}) as never),
	];

	track();

	return () => offs.forEach((off) => off());
}
