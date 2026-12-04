---
title: Link previews
description: YouTube embeds, previews for social media links and cards for web pages, without giving up encryption.
---

Paste a link and hytte shows a preview under the message, like this:

- **YouTube** (`youtube.com/watch`, `youtu.be`, Shorts, YouTube Music, playlists, start times): a thumbnail with a play button. The player loads from `youtube-nocookie.com` only when you click it.
- **Instagram, X/Twitter, TikTok, Reddit, Bluesky**: the image or video from the post, played inline. hytte fetches these through "embed fixer" services (such as fxtwitter or kkinstagram) that expose a post's media to link previews. The link in your message stays the original.
- **Any other web page**: a card with the site name, title, description and thumbnail (from the page's OpenGraph tags).

Up to 3 previews per message. Links inside code aren't previewed.

## How it stays private

Previews follow the same model as Signal:

1. **When you send**, your browser asks the hytte server to fetch the links in your message. The server sees the URL and that you asked, but not the message or which conversation it's for.
2. The preview (title, description, thumbnail) is **encrypted into your message** like an attachment.
3. **Readers never trigger a fetch**, so the server doesn't learn who looks at which link, and the sites don't see your readers' IP addresses.
4. Videos stream through the hytte server when someone presses play. The site sees the server, not the reader. The server sees that a media URL was streamed, not from which message.

The server fetches pages carefully: only public `http(s)` addresses (never your internal network), a few seconds and at most 512 KiB per page, with a per-user rate limit. Fetched previews are cached for 24 hours.

## Turning it off

- **Before sending:** remove a preview from the bar above the composer (**Send without this preview**). You can also remove it later by editing the message.
- **For everything you send:** *Your menu → Profile → Create previews for links I send*. When it's off, the server fetches nothing for you. YouTube previews still appear, because they're built from the link alone.
- **On your screen:** hide any preview (**Hide this preview**). That only affects this device.
