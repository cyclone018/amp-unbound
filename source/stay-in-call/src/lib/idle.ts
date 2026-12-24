import { metro, patcher } from '@unbound-app/api';

import { actionHandlers, methodsToSilence } from '~/lib/silence';

/** What the plugin found and switched off, for the call report. */
export const status = {
	found: 'not looked for yet',
	silenced: [] as string[],
	actions: [] as string[],
	hangups: [] as string[],
};

/** Lists what an object holds at each level of its prototype chain, for the call report. */
function describe(target: object): string {
	const levels: string[] = [];
	let level: object | null = target;

	for (let depth = 0; level && level !== Object.prototype && depth < 4; depth++) {
		const name = (level as { constructor?: { name?: string } }).constructor?.name ?? '?';
		const keys = Object.getOwnPropertyNames(level).map((key) => {
			const value = Object.getOwnPropertyDescriptor(level!, key);

			return `${key}:${value?.get ? 'get' : typeof value?.value}`;
		});

		levels.push(`[${name}] ${keys.slice(0, 30).join(' ')}`);
		level = Object.getPrototypeOf(level);
	}

	return levels.join(' | ');
}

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

		status.found = `CallIdleManager (${typeof manager === 'function' ? 'class' : 'instance'}) ${describe(manager)}`;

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

