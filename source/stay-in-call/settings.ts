import { defineSettings, setting } from '@unbound-app/settings/schema';

export default defineSettings({
	copyReport: setting.button({
		title: 'COPY_REPORT',
		subtitle: 'COPY_REPORT_SUBTITLE',
		action: 'copyReport',
	}),
});
