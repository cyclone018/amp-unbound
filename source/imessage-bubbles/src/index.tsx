import type { PluginContext } from '@unbound-app/api/native';

import { settings } from '@unbound-app/settings';

import { startBubbles, stopBubbles } from '~/lib/channel';
import { applyTextSize, restoreTextSize } from '~/lib/text-size';

export function start(context: PluginContext) {
	applyTextSize(Number(settings.textSize ?? 100));
	startBubbles(context.native);
}

export function stop() {
	stopBubbles();
	restoreTextSize();
}
