import { defineSettings, setting } from '@unbound-app/settings/schema';

export default defineSettings({
	ownTint: setting.choice({
		default: 'blue',
		title: 'OWN_TINT',
		subtitle: 'OWN_TINT_SUBTITLE',
		displayAs: 'segmented',
		options: { blue: 'TINT_BLUE', green: 'TINT_GREEN', none: 'TINT_NONE' },
		requiresRestart: true,
	}),
	glassStyle: setting.choice({
		default: 'regular',
		title: 'GLASS_STYLE',
		subtitle: 'GLASS_STYLE_SUBTITLE',
		displayAs: 'segmented',
		options: { regular: 'GLASS_REGULAR', clear: 'GLASS_CLEAR' },
		requiresRestart: true,
	}),
	frost: setting.choice({
		default: 'frosted',
		title: 'FROST',
		subtitle: 'FROST_SUBTITLE',
		displayAs: 'segmented',
		options: { subtle: 'FROST_SUBTLE', frosted: 'FROST_FROSTED', solid: 'FROST_SOLID' },
		requiresRestart: true,
	}),
	tightGroups: setting.boolean({
		default: true,
		title: 'TIGHT_GROUPS',
		subtitle: 'TIGHT_GROUPS_SUBTITLE',
		requiresRestart: true,
	}),
	centeredTimes: setting.boolean({
		default: true,
		title: 'CENTERED_TIMES',
		subtitle: 'CENTERED_TIMES_SUBTITLE',
		requiresRestart: true,
	}),
	bigEmoji: setting.boolean({
		default: true,
		title: 'BIG_EMOJI',
		subtitle: 'BIG_EMOJI_SUBTITLE',
		requiresRestart: true,
	}),
	dmNames: setting.boolean({
		default: false,
		title: 'DM_NAMES',
		subtitle: 'DM_NAMES_SUBTITLE',
		requiresRestart: true,
	}),
	copyReport: setting.button({
		title: 'COPY_REPORT',
		subtitle: 'COPY_REPORT_SUBTITLE',
		action: 'copyReport',
	}),
});
