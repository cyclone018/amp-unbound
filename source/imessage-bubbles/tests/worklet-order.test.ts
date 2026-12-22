import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

// A worklet copies in the functions it calls when it is made, so a function it calls must be defined above it;
// one defined below arrives as `undefined` and fails with "undefined is not a function" on the device.
describe('UI-thread worklets', () => {
	test('call only functions defined above them', () => {
		const source = readFileSync(`${import.meta.dir}/../src/native/ios/bubbles.ts`, 'utf8') as string;
		const definitions = [...source.matchAll(/^(?:export )?function (\w+)\(/gm)].map((match) => ({
			name: match[1]!,
			at: match.index!,
		}));
		const problems = definitions.flatMap((definition, index) => {
			const body = source.slice(definition.at, definitions[index + 1]?.at ?? source.length).split('\n').slice(1).join('\n');

			return definitions
				.slice(index + 1)
				.filter((later) => new RegExp(`\\b${later.name}\\(`).test(body))
				.map((later) => `${definition.name} calls ${later.name}`);
		});

		expect(problems).toEqual([]);
	});
});

// A worklet doesn't copy in constants named only in a default parameter, so such a default fails when it is used.
describe('UI-thread worklet defaults', () => {
	for (const file of ['bubbles.ts']) {
		test(`${file} has no default parameters that name module constants`, () => {
			const source = readFileSync(`${import.meta.dir}/../src/native/ios/${file}`, 'utf8') as string;
			const signatures = [...source.matchAll(/^(?:export )?function \w+\(([^)]*)\)/gm)].map((match) => match[1]!);

			expect(signatures.filter((params) => /=\s*[A-Z][A-Z0-9_]{2,}/.test(params))).toEqual([]);
		});
	}
});
