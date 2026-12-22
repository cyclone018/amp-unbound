import { metro, toasts } from '@unbound-app/api';

import { bubbleReport, conversationReport } from '~/lib/channel';

/** Copies how the message rows on screen are laid out, for pasting to Claude when bubbles look wrong. */
export async function copyReport() {
	try {
		// A report from the UI thread can stall while Discord is busy; after 3 s the JS side's report goes out alone.
		const timeout = new Promise<undefined>((resolve) => setTimeout(() => resolve(undefined), 3000));
		const native = await Promise.race([bubbleReport().catch((error) => `native report failed: ${error}`), timeout]);
		const report = [conversationReport(), native ?? 'native report: timed out'].join('\n\n');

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

