import { disableCallIdle } from '~/lib/idle';

export function start() {
	disableCallIdle();
}

export function stop() {
	// The idle timer stays off until Discord restarts.
}
