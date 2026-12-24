import { metro, toasts } from '@unbound-app/api';

import { status } from '~/lib/idle';

/** Copies what was switched off and the last few hang-ups, for pasting to Claude. */
export function copyReport() {
	try {
		const report = [
			'# Stay In Call 1.1.0',
			`manager: ${status.found}`,
			`silenced methods: ${status.silenced.join(', ') || '-'}`,
			`silenced actions: ${status.actions.join(', ') || '-'}`,
			'recent leave attempts:',
			...(status.hangups.length ? status.hangups : ['-']),
		].join('\n');

		(metro.common.Clipboard as { setString(value: string): void }).setString(report);
		toasts.success('REPORT_COPIED');
	} catch (error) {
		toasts.error('REPORT_FAILED', error);
	}
}
