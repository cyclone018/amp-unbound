# Chat Bubbles (Glass)

A modified version of **Chat Bubbles**, a first-party plugin from [Unbound](https://github.com/unbound-app/client)
by eternal, Rosie<3 and adrian, licensed under the GNU General Public License v3.0. This fork is distributed under the
same license.

Changes from the original:

- Your own messages are drawn against the right edge (iMessage style). Your avatar is hidden, or sits on the right.
- On your own messages, the name and badges are replaced by a right-aligned "12:57 · You" label (a toggle).
- Defaults to translucent, blurred bubbles (35% opacity, light blur), which the Liquid Glass plugin turns into glass.
- Shared helper modules are vendored into `src/shared`, and a few native bridge arguments carry explicit types, so it
  builds with the published Unbound CLI.
