import type { PluginContext } from '@unbound-app/api/native';

import { startBubbles, stopBubbles } from '~/lib/channel';
import { undoAndroidFontScale } from '~/lib/text-size';

export function start(context: PluginContext) {
	undoAndroidFontScale();
	startBubbles(context.native);
}

export function stop() {
	stopBubbles();
}
