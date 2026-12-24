import { flux, metro, patcher } from '@unbound-app/api';

import { actionHandlers, methodsToSilence } from '~/lib/silence';

/** What the plugin found and switched off, for the call report. */
export const status = {
	found: 'not looked for yet',
	silenced: [] as string[],
	actions: [] as string[],
	hangups: [] as string[],
};

/** Private calls: a one-on-one DM and a group DM. */
const PRIVATE = new Set([1, 3]);

/**
 * @description Switches off Discord's CallIdleManager, which hangs up a DM call a few minutes after everyone else leaves.
 * It stops listening first, then every one of its methods (including starting up again) does nothing.
 */
export function disableIdleManager() {
	try {
		const module = metro.findByProps('CallIdleManager', { lazy: false }) as Record<string, unknown> | undefined;
		const manager = module?.CallIdleManager as object | undefined;

		if (!manager) {
			status.found = 'CallIdleManager not found in this Discord build';
			return;
		}

		status.found = `CallIdleManager (${typeof manager === 'function' ? 'class' : 'instance'})`;

		if (typeof manager === 'object') {
			try {
				(manager as { _terminate?: () => void })._terminate?.();
			} catch (error) {
				status.found += `, stopping it threw: ${error}`;
			}

			const actions = (manager as { actions: Record<string, unknown> }).actions;

			for (const key of actionHandlers(manager)) {
				patcher.instead(actions as never, key as never, (() => undefined) as never);
				status.actions.push(key);
			}
		}

		for (const { owner, key } of methodsToSilence(manager)) {
			patcher.instead(owner as never, key as never, (() => undefined) as never);
			status.silenced.push(key);
		}
	} catch (error) {
		status.found = `lookup failed: ${error}`;
	}
}

/**
 * @description Notes each time Discord leaves a private call, with where it came from, so a hang-up that still gets
 * through can be traced. It never blocks one, since hanging up yourself looks the same.
 * @returns A function that stops watching.
 */
export function watchHangups(): () => void {
	return flux.onAction('VOICE_CHANNEL_SELECT' as never, ((action: { channelId?: string | null }) => {
		try {
			if (action.channelId) return;

			const voice = flux.getStore('SelectedChannel' as never) as { getVoiceChannelId?: () => string | null } | undefined;
			const id = voice?.getVoiceChannelId?.();
			const channels = flux.getStore('Channel' as never) as { getChannel?: (id: string) => { type?: number } | undefined } | undefined;
			const channel = id ? channels?.getChannel?.(id) : undefined;

			if (channel && channel.type !== undefined && !PRIVATE.has(channel.type)) return;

			const where = (new Error().stack ?? '').split('\n').slice(2, 8).map((line) => line.trim()).join(' < ');

			status.hangups.unshift(`${new Date().toLocaleTimeString()} left call ${id ?? '?'}: ${where}`);
			status.hangups.length = Math.min(status.hangups.length, 5);
		} catch {
			// Only a note for the report.
		}
	}) as never);
}
