import { patcher } from '@unbound-app/api';

import { guardCalls } from '~/lib/guard';
import { disableIdleManager } from '~/lib/idle';

let unguard: (() => void) | undefined;

export function start() {
	disableIdleManager();
	unguard = guardCalls();
}

export function stop() {
	unguard?.();
	unguard = undefined;
	patcher.unpatchAll();
}
