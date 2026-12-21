import { metro, toasts } from '@unbound-app/api';

import { bubbleReport } from '~/lib/channel';

/** Copies how the message rows on screen are laid out, for pasting to Claude when bubbles look wrong. */
export async function copyReport() {
	try {
		const report = await bubbleReport();

		if (!report) {
			toasts.warning('REPORT_FAILED');
			return;
		}

		(metro.common.Clipboard as { setString(value: string): void }).setString(report);
		toasts.success('REPORT_COPIED');
	} catch (error) {
		toasts.error('REPORT_FAILED', error);
	}
}
