import { metro } from '@unbound-app/api';

/** Discord's desktop-style font size, in points, that its scale is measured against. */
const BASE_FONT_SIZE = 16;

type A11yActions = { setFontSize?(size: number): void };
type ZustandHook = { getState?(): Record<string, unknown>; setState?(state: Record<string, unknown>): void };

let previousFontSize: number | undefined;
let previousScale: Record<string, unknown> | undefined;
let lastReport = 'text size: not applied';

function find<T>(path: string): T | undefined {
	try {
		return metro.findByFilePath(path, { lazy: false }) as T | undefined;
	} catch {
		return undefined;
	}
}

/**
 * @description Scales Discord's message text through its own accessibility font size and font-scale store, so the
 * chat lays its text out again at the new size instead of stretching precomputed layouts.
 * @param percent The size as a percentage of Discord's default (100 leaves it alone).
 */
export function applyTextSize(percent: number) {
	const scale = Math.min(Math.max(percent, 70), 200) / 100;
	const notes: string[] = [];

	const actions = find<A11yActions>('modules/a11y/AccessibilityActionCreators.tsx');
	const store = find<{ default?: Record<string, unknown> }>('modules/a11y/AccessibilityStore.tsx')?.default;
	const fontStore = find<{ useFontScaleStore?: ZustandHook }>('modules/user_settings/appearance/native/FontScaleStore.tsx')
		?.useFontScaleStore;

	if (percent === 100 && previousFontSize === undefined && previousScale === undefined) {
		lastReport = 'text size: 100% (Discord default, untouched)';
		return;
	}

	if (actions?.setFontSize) {
		const current = Number((store as { fontSize?: number } | undefined)?.fontSize ?? BASE_FONT_SIZE);

		previousFontSize ??= current;
		actions.setFontSize(Math.round(BASE_FONT_SIZE * scale));
		notes.push(`fontSize ${current} → ${Math.round(BASE_FONT_SIZE * scale)}`);
	} else notes.push('setFontSize missing');

	const state = fontStore?.getState?.();

	if (state && fontStore?.setState) {
		const keys = Object.keys(state).filter((key) => /scale/i.test(key) && typeof state[key] === 'number');
		// The store's own scale only applies while its "classic chat font scale" switch is on.
		const switches = Object.keys(state).filter((key) => /enabled/i.test(key) && typeof state[key] === 'boolean');
		const before = JSON.stringify(state);

		previousScale ??= Object.fromEntries([...keys, ...switches].map((key) => [key, state[key]]));

		const next: Record<string, unknown> = {};

		// Some builds store the scale as a percentage (100) rather than a ratio (1).
		for (const key of keys) next[key] = Number(previousScale[key] ?? 1) > 5 ? Math.round(scale * 100) : scale;
		for (const key of switches) next[key] = true;

		fontStore.setState(next);
		notes.push(`fontScaleStore ${before} → ${JSON.stringify(fontStore.getState?.() ?? {})}`);
	} else notes.push('fontScaleStore missing');

	lastReport = `text size: ${Math.round(scale * 100)}% — ${notes.join('; ')}`;
}

/** Puts Discord's own text size back the way it was before the plugin changed it. */
export function restoreTextSize() {
	const actions = find<A11yActions>('modules/a11y/AccessibilityActionCreators.tsx');
	const fontStore = find<{ useFontScaleStore?: ZustandHook }>('modules/user_settings/appearance/native/FontScaleStore.tsx')
		?.useFontScaleStore;

	if (previousFontSize !== undefined) actions?.setFontSize?.(previousFontSize);
	if (previousScale && Object.keys(previousScale).length) fontStore?.setState?.(previousScale);

	previousFontSize = undefined;
	previousScale = undefined;
}

export function textSizeReport(): string {
	return lastReport;
}
