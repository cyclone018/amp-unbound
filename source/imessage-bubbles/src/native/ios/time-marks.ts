import type { NativeObjCBridge, NativeObjectHandle } from '@unbound-app/api/native';

import { messageIdOf } from '~/native/ios/message-id';

const STATE_KEY = '__unboundIMessageTimes';

/** How much taller a row grows to fit a centered time above it, in points. */
export const TIME_ROOM = 26;
/** The centered time label's tag. */
export const TIME_LABEL_TAG = 0x1e5501;
const LABEL_TOP = 7;
const LABEL_HEIGHT = 14;
const FONT_SIZE = 11;
/** `NSTextAlignmentCenter`. */
const ALIGN_CENTER = 1;

/**
 * `marks` holds each message's label; `sized` the messages whose row grew to fit one, since a row that Discord sized
 * before its mark came keeps its height until Discord sizes it again.
 */
type TimeState = { marks: Map<string, string>; sized: Set<string> };

type BoxedRect = { value?: BoxedRect; size?: BoxedRect; width?: number };

type StateHolder = Record<typeof STATE_KEY, TimeState | undefined>;

function state(): TimeState {
	'worklet';
	const holder = globalThis as unknown as StateHolder;

	holder[STATE_KEY] ??= { marks: new Map(), sized: new Set() };

	return holder[STATE_KEY]!;
}

/**
 * @description Sets which messages show a centered time above them, and its text.
 * @param marks Each message's label by its id; an empty record turns centered times off.
 */
export function setTimeMarks(marks: Record<string, string>) {
	'worklet';
	const current = state();

	current.marks = new Map(Object.entries(marks));

	for (const id of current.sized) {
		if (!current.marks.has(id)) current.sized.delete(id);
	}
}

/**
 * @description Tells how much taller a row grows for a centered time above it.
 * @param objc The Objective-C bridge.
 * @param cell The message cell.
 * @param sizing Whether Discord is sizing the row now, so a marked row grows; otherwise only a row sized with the room keeps it.
 * @returns The extra height in points.
 */
export function timeRoom(objc: NativeObjCBridge, cell: NativeObjectHandle, sizing: boolean): number {
	'worklet';
	const current = state();

	if (current.marks.size === 0) return 0;

	const id = messageIdOf(objc, cell);

	if (!id) return 0;

	if (sizing) {
		if (!current.marks.has(id)) {
			current.sized.delete(id);

			return 0;
		}

		current.sized.add(id);

		return TIME_ROOM;
	}

	return current.sized.has(id) ? TIME_ROOM : 0;
}

/**
 * @description Shows the centered time at the top of a row that has room for it, and hides it on any other row.
 * @param objc The Objective-C bridge.
 * @param cell The message cell.
 * @param messageId The message the cell shows.
 */
export function paintTimeMark(
	objc: NativeObjCBridge,
	cell: NativeObjectHandle,
	messageId: string | undefined,
) {
	'worklet';
	const current = state();
	const text = messageId && current.sized.has(messageId) ? current.marks.get(messageId) : undefined;
	let label = objc.invoke(cell, 'viewWithTag:', [TIME_LABEL_TAG]) as NativeObjectHandle | null;

	if (!text) {
		if (label) objc.invoke(label, 'setHidden:', [true]);

		return;
	}

	if (!label) {
		label = objc.call(objc.getClass('UILabel') as NativeObjectHandle, 'new') as NativeObjectHandle | null;

		if (!label) return;

		objc.invoke(label, 'setTag:', [TIME_LABEL_TAG]);
		objc.invoke(label, 'setTextAlignment:', [ALIGN_CENTER]);
		objc.invoke(label, 'setFont:', [
			objc.invoke(objc.getClass('UIFont') as NativeObjectHandle, 'systemFontOfSize:', [FONT_SIZE]),
		]);
		objc.invoke(label, 'setTextColor:', [
			objc.invoke(objc.getClass('UIColor') as NativeObjectHandle, 'secondaryLabelColor', []),
		]);
		objc.invoke(label, 'setUserInteractionEnabled:', [false]);
		objc.invoke(cell, 'addSubview:', [label]);
	}

	const raw = objc.invoke(cell, 'bounds', []) as BoxedRect | null;
	const rect = raw?.value ?? raw;
	const width = Number((rect?.size?.value ?? rect?.size ?? rect)?.width ?? 0);

	objc.invoke(label, 'setText:', [text]);
	objc.invoke(label, 'setFrame:', [
		objc.struct('CGRect', { origin: { x: 0, y: LABEL_TOP }, size: { width, height: LABEL_HEIGHT } }),
	]);
	objc.invoke(label, 'setHidden:', [false]);
	objc.invoke(cell, 'bringSubviewToFront:', [label]);
}

export default { paintTimeMark, setTimeMarks, timeRoom };
