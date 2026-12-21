# iMessage Bubbles

A modified version of Unbound's first-party **Chat Bubbles** plugin
(https://github.com/marioparaschiv/unbound, `packages/plugins/chat-bubbles`, commit fef9676),
licensed under the GNU General Public License v3.0. This version is also GPL-3.0; see LICENSE.

Changes from the original, by Abyssal (cyclone018) with Claude, December 2026:

- A fixed iMessage layout in place of the original's settings page: glass bubbles with continuous
  corners, your own messages on the right tinted iMessage blue (or SMS green, or the theme),
  everyone else on the left with their name above a run and their avatar beside its last bubble.
- Your own name, badges, time and avatar hidden; in one-on-one DMs the other person's too.
- Each message's time hidden, with a centered time ("Today 9:41 PM") above messages sent an hour or
  more after the one before.
- Tight grouping, and no bubble behind messages of only emoji.
- Reply previews above your own bubbles end at the bubble's right edge.
- Shared helpers vendored into `src/shared`.
