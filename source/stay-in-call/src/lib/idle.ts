import { metro } from '@unbound-app/api';

import { killTimers } from '~/lib/timer';

/** What the plugin found and changed, for the call report. */
export const status = {
	found: 'not looked for yet',
	replaced: [] as string[],
	shape: '',
};

/** Lists an object's own fields and their types, for the call report. */
function describe(target: object): string {
	const name = (target as { constructor?: { name?: string } }).constructor?.name ?? '?';
	const keys = Object.getOwnPropertyNames(target).map((key) => {
		const descriptor = Object.getOwnPropertyDescriptor(target, key);

		return `${key}:${descriptor?.get ? 'get' : typeof descriptor?.value}`;
	});

	return `[${name}] ${keys.slice(0, 40).join(' ')}`;
}

/**
 * @description Port of Vencord's DisableCallIdle for DM calls: Discord's CallIdleManager hangs up a DM call through its
 * idle timer a few minutes after you're left alone, so the timer is stopped and replaced with one that never fires.
 */
export function disableCallIdle() {
	try {
		const module = metro.findByProps('CallIdleManager', { lazy: false }) as Record<string, unknown> | undefined;
		const handle = module?.CallIdleManager;
		const manager = (metro.getLoadedModule(handle) ?? handle) as object | undefined;

		if (!manager || typeof manager !== 'object') {
			status.found = manager ? `CallIdleManager is a ${typeof manager}, not an instance` : 'CallIdleManager not found in this Discord build';
			return;
		}

		status.shape = describe(manager);
		status.replaced = killTimers(manager);
		status.found = status.replaced.length ? 'CallIdleManager' : 'CallIdleManager, but it holds no idle timer';
	} catch (error) {
		status.found = `lookup failed: ${error}`;
	}
}
