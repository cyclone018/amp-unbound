/** How long you've been alone before a hang-up counts as Discord's idle timeout rather than you. */
export const MIN_ALONE_MS = 60_000;
/** A second hang-up this soon after a blocked one is you meaning it, so it goes through. */
export const CONFIRM_MS = 15_000;

/**
 * @description Decides whether to keep you in a call that's about to be left.
 * @param call What's known about the call when the hang-up arrives.
 * @returns Whether to drop the hang-up.
 */
export function shouldBlock(call: { private: boolean; alone: boolean; aloneForMs: number; sinceBlockMs: number }): boolean {
	return call.private && call.alone && call.aloneForMs >= MIN_ALONE_MS && call.sinceBlockMs > CONFIRM_MS;
}
