/** A timer in the shape of Discord's `Timeout` that never fires. */
export const DEAD_TIMER = Object.freeze({
	start() {},
	stop() {},
	isStarted: () => false,
});

type TimerLike = { start: unknown; stop: unknown };

function isTimer(value: unknown): value is TimerLike {
	return Boolean(value) && typeof value === 'object' && typeof (value as TimerLike).start === 'function' && typeof (value as TimerLike).stop === 'function';
}

/**
 * @description Finds the idle timers a manager holds: `idleTimeout` (what Vencord stops on desktop), or failing that any
 * own field shaped like Discord's `Timeout`.
 * @param manager The idle manager instance.
 * @returns The names of the fields holding timers.
 */
export function timerFields(manager: object): string[] {
	const record = manager as Record<string, unknown>;

	if (isTimer(record.idleTimeout)) return ['idleTimeout'];

	return Object.getOwnPropertyNames(manager).filter((key) => isTimer(record[key]));
}

/**
 * @description Stops a manager's idle timers and swaps in ones that never fire, the way Vencord's patch returns before
 * `this.idleTimeout = new Timeout(...)`. Only this one object changes; nothing shared with other Discord code is touched.
 * @param manager The idle manager instance.
 * @returns The fields it replaced.
 */
export function killTimers(manager: object): string[] {
	const record = manager as Record<string, unknown>;
	const fields = timerFields(manager);

	for (const key of fields) {
		try {
			(record[key] as { stop(): void }).stop();
		} catch {
			// Already stopped.
		}

		record[key] = DEAD_TIMER;
	}

	return fields;
}
