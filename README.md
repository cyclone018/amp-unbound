# amp-unbound

Plugins and themes for [Unbound](https://github.com/unbound-app), the iOS Discord mod, built for an iOS 26 Liquid Glass look.

## Install

In Discord: **Settings → Plugins (or Themes) → + → Install from URL**, paste a link, then reload Discord from the Unbound toolbox.

The links below point at a fixed commit, so they always install exactly the build listed here.

| Addon | Version | Install link |
| --- | --- | --- |
| iMessage Bubbles | 2.8.1 | `https://raw.githubusercontent.com/cyclone018/amp-unbound/4a8e111/imessage-bubbles/manifest.json` |
| Stay In Call | 1.1.0 | `https://raw.githubusercontent.com/cyclone018/amp-unbound/b65590c/stay-in-call/manifest.json` |
| Liquid Glass | 0.7.4 | `https://raw.githubusercontent.com/cyclone018/amp-unbound/3e855df/liquid-glass/manifest.json` |
| Apple Music Presence | 1.0.0 | `https://raw.githubusercontent.com/cyclone018/amp-unbound/3e855df/manifest.json` |
| iOS Dark (theme) | 1.0.0 | `https://raw.githubusercontent.com/cyclone018/amp-unbound/3e855df/ios-dark/manifest.json` |
| iOS Light (theme) | 1.0.0 | `https://raw.githubusercontent.com/cyclone018/amp-unbound/3e855df/ios-light/manifest.json` |
| Chat Bubbles (Glass) | 1.6.37-glass.9 | `https://raw.githubusercontent.com/cyclone018/amp-unbound/3e855df/chat-bubbles-glass/manifest.json` |

> **Skip iMessage Bubbles 2.5.2.** It froze Discord at launch. If you ever end up on it, Unbound turns on Recovery Mode after three failed launches; install a newer build, then turn Recovery Mode off from the Unbound toolbox.

## What each one does

### iMessage Bubbles
Discord's chat laid out like Messages:
- your messages on the right in blue (or green) Liquid Glass, everyone else's on the left
- **Frost** setting (Subtle / Frosted / Solid) backs the glass so text stays readable over bright wallpapers
- names inside the bubbles, no avatars, tight grouping with joined corners
- reply previews above the bubble, media flush to its side, big emoji without a bubble
- centered times after a gap, no date dividers
- tapbacks tucked onto the bubble's corner, in glass; reactions you've added get blue glass
- "Delivered" under your latest message ("Sending…" / "Not Delivered" while it applies). Discord has no read receipts, so it never says "Read".
- a glass typing bubble with pulsing dots in place of Discord's typing text
- mentions, replies and jumps glow instead of Discord's tinted row; pressing a message shrinks it slightly instead of the grey wash
- swipe a message left to see its time (built on Discord's swipe-to-reply; untested through iPhone Mirroring)

### Liquid Glass
iOS 26 glass across Discord: tab bar, message box, buttons as circles, fields as capsules, cards, the profile card, the You bar, server and channel panels, the voice channel panel, selection highlights as glass capsules, and (with **Glass sheets and menus** on) bottom sheets and long-press menus, with lighter dimming behind them. Hides nameplate art, the Boost Goal bar and doubled channel dividers. Styling runs from UI-thread hooks, so it never polls.

### Apple Music Presence
Shows what's playing in Apple Music as a Discord "Listening" status, with album art from the iTunes Store, a progress bar, and an Open in Apple Music button.

### iOS Dark / iOS Light
Apple system colours for Discord.

## Source
Plugin source lives under `source/`. Builds use the Unbound CLI (`bunx ubd build`).
