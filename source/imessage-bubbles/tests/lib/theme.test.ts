import { flux } from '@unbound-app/api/testing';
import { beforeEach, describe, expect, test } from 'bun:test';
import { settings } from '@unbound-app/settings';

import { currentAppearance, themeMentionColor, watchAppearance } from '~/lib/theme';

beforeEach(() => {
	flux.seed({ Theme: { theme: 'dark' } });
});

describe('the iMessage look', () => {
	test('draws glass bubbles laid out like Messages, yours tinted iMessage blue', () => {
		expect(currentAppearance()).toMatchObject({
			layout: 'dynamic',
			radius: 18,
			grouping: 'grouped',
			groupSpacing: 2,
			avatarLast: true,
			nameInside: false,
			reply: 'icon',
			tail: 'off',
			ownRight: true,
			hideOwnAvatar: true,
			ownYou: true,
			centeredTimes: true,
			bigEmoji: true,
			dmNames: false,
			color: { red: 0x22 / 255, green: 0x22 / 255, blue: 0x22 / 255, alpha: 0.4 },
			ownColor: { red: 10 / 255, green: 132 / 255, blue: 1, alpha: 0.6 },
			blur: 14,
		});
	});

	test('follows the few settings it shows', () => {
		settings.ownTint = 'green';
		settings.glass = 'strong';
		settings.tightGroups = false;
		settings.centeredTimes = false;
		settings.bigEmoji = false;
		settings.dmNames = true;

		expect(currentAppearance()).toMatchObject({
			groupSpacing: 6,
			centeredTimes: false,
			bigEmoji: false,
			dmNames: true,
			color: { alpha: 0.65 },
			ownColor: { red: 48 / 255, green: 209 / 255, blue: 88 / 255, alpha: 0.85 },
		});
	});

	test('keeps the look when an old engine setting is stored', () => {
		settings.radius = 4;
		settings.layout = 'card';

		expect(currentAppearance()).toMatchObject({ radius: 18, layout: 'dynamic' });
	});
});

describe('the default mention color', () => {
	test("falls back to Discord's mention yellow without the theme module", () => {
		expect(themeMentionColor()).toEqual({
			red: 0xf0 / 255,
			green: 0xb2 / 255,
			blue: 0x32 / 255,
		});
	});
});

describe('watching the appearance', () => {
	test('tells the plugin when a bubble setting changes', () => {
		let changes = 0;

		watchAppearance(() => (changes += 1));
		settings.radius = 14;

		expect(changes).toBe(1);
	});

	test('tells the plugin when the theme changes', () => {
		let changes = 0;

		watchAppearance(() => (changes += 1));
		flux.emit('Theme');

		expect(changes).toBe(1);
	});
});
