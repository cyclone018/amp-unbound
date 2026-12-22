import type { PluginContext } from '@unbound-app/api/native';

import { metro, patcher } from '@unbound-app/api';

import { startBubbles, stopBubbles } from '~/lib/channel';
import { undoAndroidFontScale } from '~/lib/text-size';

/** Discord's "… is typing" line under the chat, which the typing bubble replaces. */
const TYPING_INDICATOR = /TypingIndicator|TypingUsers/;

/** Patches a component export to render nothing, whether it is a plain function or wrapped in `memo`/`forwardRef`. */
function silence(owner: Record<string, unknown>, key: string): boolean {
	const value = owner[key] as { type?: unknown; render?: unknown } | undefined;

	if (typeof value === 'function') {
		patcher.react.instead(owner, key, () => null);
		return true;
	}

	if (value && typeof value === 'object') {
		if (typeof value.type === 'function' || (value.type && typeof value.type === 'object')) return silence(value as Record<string, unknown>, 'type');
		if (typeof value.render === 'function') return silence(value as Record<string, unknown>, 'render');
	}

	return false;
}

function hideTypingText() {
	const paths = [...metro.data.filePaths.keys()].filter((path) => TYPING_INDICATOR.test(path) && path.includes('native'));

	for (const path of paths) {
		try {
			const module = metro.findByFilePath(path, { lazy: false }) as Record<string, unknown> | undefined;

			if (!module) continue;
			if (!silence(module, 'default')) {
				for (const key of Object.keys(module)) silence(module, key);
			}
		} catch (error) {
			logger.warn('Typing text left as is:', path, error);
		}
	}
}

export function start(context: PluginContext) {
	undoAndroidFontScale();
	hideTypingText();
	startBubbles(context.native);
}

export function stop() {
	stopBubbles();
	patcher.unpatchAll();
}
