---
title: Threads and mentions
description: Side conversations in threads, following them, and getting someone's attention.
---

## Threads

**Reply in thread** on any message in a channel, group or DM opens the thread panel on the right. Replies stay in the thread, so the main conversation stays readable. Threads are one level deep: you can't start a thread inside a thread.

![A thread next to the main conversation](../../../assets/screens/thread.png)

Under the first message you see the number of replies, when the last one came in, and whether you **follow** the thread.

### Following

You follow a thread automatically when you start it, reply to it, or are mentioned in it. Toggle it with the **Following** button in the thread's header.

New replies in threads you follow show:

- as a separate counter next to the conversation in the sidebar,
- as **2 new** on the thread under its first message,
- as a **new thread replies →** button that jumps to the next one,
- and as a notification, depending on your [settings](/use/notifications/).

## Mentions

Type `@` and pick someone from the list. Mentioning someone highlights the message for them, makes them follow the thread, and notifies them under the default settings.

| Mention | Notifies |
|---|---|
| `@name` | That person |
| `@channel`, `@all` | Everyone in the conversation |
| `@here` | Everyone in the conversation who is active right now |

You confirm `@channel`, `@all` and `@here` before sending in conversations with more than 10 members. An admin can let only admins notify everyone (*Admin → Settings*). Other people's broadcast mentions are then shown but don't notify.

:::note[Mentions are decided on your device]
The server can't read messages, so it doesn't know who was mentioned. Each person's browser decrypts the message and decides whether it mentions them, the same way it handles [keywords](/use/notifications/#keywords).
:::

## Presence and typing

The dot on an avatar shows whether someone is **active** (green), **away** after 10 minutes without input (yellow), or **offline** (grey). "… is typing" appears under the conversation while someone writes. Presence and typing are [metadata](/security/model/#what-the-server-and-anyone-in-the-middle-sees): the server sees them.
