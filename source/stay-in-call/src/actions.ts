import { metro, toasts } from '@unbound-app/api';

import { status } from '~/lib/idle';

/** Copies what the plugin found and changed, for pasting to Claude. */
export function copyReport() {
	try {
		const report = [
			'# Stay In Call 2.0.0',
			`manager: ${status.found}`,
			`timers replaced: ${status.replaced.join(', ') || '-'}`,
			`fields: ${status.shape || '-'}`,
		].join('\n');

		(metro.common.Clipboard as { setString(value: string): void }).setString(report);
		toasts.success('REPORT_COPIED');
	} catch (error) {
		toasts.error('REPORT_FAILED', error);
	}
}
