/** Methods every Discord manager shares that must keep working, or the manager can't be torn down. */
const KEEP = new Set(['constructor', '_terminate']);

/**
 * @description Lists the methods on a manager (an instance or a class) to turn into no-ops: its own methods and those of
 * its class, but not the ones it inherits from plain objects.
 * @param target The manager instance or class.
 * @returns Pairs of the object that owns each method and the method's name.
 */
export function methodsToSilence(target: object): { owner: Record<string, unknown>; key: string }[] {
	const found: { owner: Record<string, unknown>; key: string }[] = [];
	const seen = new Set<string>();
	const start = typeof target === 'function' ? (target as { prototype: object }).prototype : target;

	// Walk the instance and up to two class levels (the idle manager and Discord's shared Manager base).
	let level: object | null = start;

	for (let depth = 0; level && level !== Object.prototype && depth < 3; depth++) {
		for (const key of Object.getOwnPropertyNames(level)) {
			if (KEEP.has(key) || seen.has(key)) continue;

			const descriptor = Object.getOwnPropertyDescriptor(level, key);

			if (descriptor && typeof descriptor.value === 'function') {
				seen.add(key);
				found.push({ owner: level as Record<string, unknown>, key });
			}
		}

		level = Object.getPrototypeOf(level);
	}

	return found;
}

/**
 * @description Lists the handlers in a manager's `actions` map, which it subscribes to Flux with.
 * @param target The manager instance.
 * @returns The action types it listens for.
 */
export function actionHandlers(target: object): string[] {
	const actions = (target as { actions?: Record<string, unknown> }).actions;

	if (!actions || typeof actions !== 'object') return [];

	return Object.keys(actions).filter((key) => typeof actions[key] === 'function');
}
