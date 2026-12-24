import { patcher } from '@unbound-app/api';

import { disableIdleManager, watchHangups } from '~/lib/idle';

let unwatch: (() => void) | undefined;

export function start() {
	disableIdleManager();
	unwatch = watchHangups();
}

export function stop() {
	unwatch?.();
	unwatch = undefined;
	// The idle manager stays stopped until Discord restarts; its methods come back now.
	patcher.unpatchAll();
}
