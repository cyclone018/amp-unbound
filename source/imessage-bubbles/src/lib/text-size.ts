import { metro } from '@unbound-app/api';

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
