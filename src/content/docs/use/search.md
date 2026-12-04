---
title: Search
description: Search messages on your device, with filters for people, conversations, dates and attachments.
---

Click the search field at the top or press <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>⌘</kbd>+<kbd>K</kbd> on a Mac). Results appear in the panel on the right, grouped by conversation. Click one to jump to the message.

![Search results on the device](../../../assets/screens/search.png)

## Search runs on your device

The server only has ciphertext, so it can't search. Your browser builds its own search index from the messages it decrypts:

- After you log in, it **works through your history in the background**, newest first, without slowing the app down. The panel shows how far it got ("… messages searchable on this device").
- The index is stored in the browser (IndexedDB) and **encrypted** with a key derived from your identity key, so it's unreadable on disk without you.
- Each device builds its own index. A new phone starts from scratch.
- On a **public computer** session, nothing is stored. Search only covers the messages loaded in that tab, and the panel says so.

## Filters

Combine words with filters. The field suggests them as you type.

| Filter | Finds |
|---|---|
| `from:ingrid` | Messages by a person |
| `in:#release`, `in:@lars` | Messages in a conversation |
| `has:file`, `has:image`, `has:link` | Messages with an attachment, image or link |
| `before:2026-11-01` | Before a day, month (`2026-11`) or year (`2026`) |
| `after:2026-10` | After a day, month or year |
| `during:2026-11` | Within a day, month or year |
| `is:thread` | Replies in threads only |
| `mentions:me` | Messages that mention you |

For example, `deploy from:lars in:#release after:2026-11` finds Lars's messages about deploys in `#release` since November.
