---
title: Channels and DMs
description: Public and private channels, direct messages and group conversations.
---

hytte has four kinds of conversations. All of them are end-to-end encrypted in the same way. There is no unencrypted mode and no switch for it.

| Kind | Who's in it | Who can see it exists |
|---|---|---|
| **Channel** `#name` | Everyone on the server | Everyone |
| **Private channel** | People who were invited | Its members |
| **Direct message** | You and one other person | The two of you |
| **Group conversation** | Up to 9 people | Its members |

## Channels

Create one with the `+` next to *Channels*. Names use lowercase letters, digits, `-` and `_`, up to 32 characters, and are unique. Add an optional topic and tick **Private** to make it invite-only.

![The new channel dialog](../../../assets/screens/new-channel.png)

`#general` exists from the start and can't be archived or deleted. Admins can limit who may create channels (*Admin → Settings → New channels*). Everyone can always start DMs.

The `⋯` menu in the header has **Set topic**, **Invite people** (private channels), **Members**, **Notifications** for this conversation, **Export (JSON)** and **Leave** (private channels and groups).

## Direct messages and groups

Click a person under *People*, or use the `+` next to *Direct messages* and pick up to 8 others for a group. The header of a 1:1 DM has the [safety number](/security/safety-numbers/) for that person.

## How keys reach new members

Each conversation has its own encryption key. The server stores only copies of the key that are encrypted for each member's personal key, so it can't use them itself.

- **When you join** a channel, are invited or are added to a group, your browser asks for the key. Any member who is online shares it automatically, including the keys for older messages, so you can read the full history. Until then, messages show **🔒 Waiting for the key** and unlock as soon as the key arrives.
- **When someone leaves** or is removed, the next member who comes online creates a **new key** for the remaining members. Messages after that point are unreadable for the person who left, even if they kept a copy of the database.
- The **Members** list in the header shows who is in a conversation and so can read along. Check it in private conversations.

This happens in the background. You never handle keys yourself. The details are in [How the encryption works](/security/encryption/#channel-keys).

## Export

**⋯ → Export (JSON)** downloads the conversation, decrypted by your browser, as a JSON file. The server only ever hands out the ciphertext. Your browser decrypts it locally.
