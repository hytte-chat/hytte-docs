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
| `@group` | The members of a [user group](#user-groups) who are in the conversation |

You confirm `@channel`, `@all` and `@here` before sending in conversations with more than 10 members, and a group mention when it reaches more than 10 people. An admin can let only admins notify everyone (*Admin → Settings*). Other people's broadcast mentions are then shown but don't notify.

:::note[Mentions are decided on your device]
The server can't read messages, so it doesn't know who was mentioned. Each person's browser decrypts the message and decides whether it mentions them, the same way it handles [keywords](/use/notifications/#keywords).
:::

## User groups

A user group gives a team a handle, such as `@backend`, so you can mention everyone in it at once. Group mentions show up in the `@` suggestions with how many people they'd reach in the current conversation. For each member who is in that conversation, a group mention counts exactly like a personal mention: it highlights the message, notifies them and makes them follow the thread. Members who aren't in the conversation aren't told.

Open **User groups** in your user menu to see every group, its members and its description. Click a group mention in a message for the same card, with **Mention** and **Leave**. Who may create groups is an [admin setting](/admin/panel/#settings) (admins only, by default). A group's creator and admins can rename it, change its description and members, or delete it; anyone can leave a group. Admins manage all groups in **Admin → Groups**.

Handles are 1–32 letters, digits, `_` or `-`, can't be the same as a username, and can't be changed later, so older messages keep pointing at the right group. The server knows each group's name and members. As with personal mentions, it can't see when a group is mentioned.

## Presence and typing

The dot on an avatar shows whether someone is **active** (green), **away** after 10 minutes without input (yellow), or **offline** (grey). "… is typing" appears under the conversation while someone writes. Presence and typing are [metadata](/security/model/#what-the-server-and-anyone-in-the-middle-sees): the server sees them.
