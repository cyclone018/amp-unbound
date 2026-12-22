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

/** Discord module paths worth knowing about for the typing text, sheets, menus, the emoji picker and settings rows. */
const LOOK_FOR =
	/typing|Typing|ActionSheet|action_sheet|ContextMenu|context_menu|LongPress|long_press|ExpressionPicker|expression_picker|EmojiPicker|emoji_picker|BottomSheet|bottom_sheet|TableRow|FormRow|SettingsRow|highlight|Highlight|Pressable/;

/** Copies the paths and exports of those Discord modules, for pasting to Claude. */
export async function copyModules() {
	try {
		const paths = [...metro.data.filePaths.keys()].filter((path) => LOOK_FOR.test(path)).sort();
		const lines = [`# modules (${paths.length} of ${metro.data.filePaths.size})`];

		// Paths only: loading this many modules to read their exports stalls Discord.
		lines.push(...paths.slice(0, 800));

		(metro.common.Clipboard as { setString(value: string): void }).setString(lines.join('\n'));
		toasts.success('REPORT_COPIED');
	} catch (error) {
		toasts.error('REPORT_FAILED', error);
	}
}
