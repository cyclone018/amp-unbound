import type { PluginContext } from '@unbound-app/api/native';

import { startBubbles, stopBubbles } from '~/lib/channel';

export function start(context: PluginContext) {
	startBubbles(context.native);
}

export function stop() {
	stopBubbles();
}
