import { metro } from '@unbound-app/api';

/**
 * iOS text sizes from smallest to largest, with the slider percentage each stands for. Large (100%) is the iOS
 * default; Discord's native chat sizes its text from whichever one it sees.
 */
const CATEGORIES: [number, string][] = [
	[80, 'UICTContentSizeCategoryS'],
	[90, 'UICTContentSizeCategoryM'],
	[100, 'UICTContentSizeCategoryL'],
	[110, 'UICTContentSizeCategoryXL'],
	[120, 'UICTContentSizeCategoryXXL'],
	[135, 'UICTContentSizeCategoryXXXL'],
	[150, 'UICTContentSizeCategoryAccessibilityM'],
];

let lastReport = 'text size: follows iOS';

/** The iOS text size nearest a slider percentage, or `null` at 100% so Discord keeps following the system setting. */
export function sizeCategoryFor(percent: number): string | null {
	if (!Number.isFinite(percent) || percent === 100) {
		lastReport = 'text size: follows iOS';
		return null;
	}

	let best = CATEGORIES[0]!;

	for (const entry of CATEGORIES) if (Math.abs(entry[0] - percent) < Math.abs(best[0] - percent)) best = entry;

	lastReport = `text size: ${percent}% → ${best[1]}`;
	return best[1];
}

type ZustandHook = { getState?(): Record<string, unknown>; setState?(state: Record<string, unknown>): void };

/**
 * Undoes the Android-only font scale that iMessage Bubbles 2.5.0 and 2.5.1 wrote, which iOS ignores but Discord keeps.
 */
export function undoAndroidFontScale() {
	try {
		const actions = metro.findByFilePath('modules/a11y/AccessibilityActionCreators.tsx', { lazy: false }) as
			| { setFontSize?(size: number): void }
			| undefined;
		const store = (
			metro.findByFilePath('modules/user_settings/appearance/native/FontScaleStore.tsx', { lazy: false }) as
				| { useFontScaleStore?: ZustandHook }
				| undefined
		)?.useFontScaleStore;
		const state = store?.getState?.();

		if (state?.isClassicChatFontScaleEnabled === true || state?.fontScale !== 1) {
			store?.setState?.({
				persistedFontScale: 1,
				persistedIsClassicChatFontScaleEnabled: false,
				fontScale: 1,
				isClassicChatFontScaleEnabled: false,
			});
			actions?.setFontSize?.(16);
		}
	} catch {
		// Nothing to undo on builds without these modules.
	}
}

export function textSizeReport(): string {
	return lastReport;
}
