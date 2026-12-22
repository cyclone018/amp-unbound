import type { PluginContext } from '@unbound-app/api/native';

import { metro, patcher } from '@unbound-app/api';

import { startBubbles, stopBubbles } from '~/lib/channel';
import { undoAndroidFontScale } from '~/lib/text-size';

/** Discord's "… is typing" line under the chat, which the typing bubble replaces. */
const TYPING_INDICATOR = 'modules/chat/native/TypingIndicator.tsx';

function hideTypingText() {
	try {
		const module = metro.findByFilePath(TYPING_INDICATOR, { lazy: false }) as Record<string, unknown> | undefined;
		const key = module && (typeof module.default === 'function' ? 'default' : Object.keys(module).find((name) => typeof module[name] === 'function'));

		if (module && key) patcher.react.instead(module, key, () => null);
	} catch (error) {
		logger.warn('Typing text left as is:', error);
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
