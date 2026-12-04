---
title: First steps
description: Signing in, the layout of the app, and the few things worth setting up on day one.
---

## Signing in

![The login page](../../../assets/screens/login.png)

Log in with your username and password. Your password **never leaves the browser**: it derives a login secret for the server and, separately, the key that unlocks your encryption keys. See [Signing in and two-factor](/security/sign-in/).

**Public computer:** tick *Public computer: don't keep my keys after I close this tab* on a shared or borrowed machine. Your keys then live only in memory and disappear with the tab. Without it, they stay in this browser (as keys that scripts can't export) until you log out.

## Around the app

- **Sidebar:** *Channels*, *Direct messages* and *People*. The `+` buttons create a channel or start a DM, and clicking a person opens a DM with them. Numbers show unread messages.
- **Header:** the conversation's name and topic, its members (with [safety numbers](/security/safety-numbers/)) and the `⋯` menu: topic, invite, notifications, export, leave.
- **Search:** the field at the top, or <kbd>Ctrl</kbd>+<kbd>K</kbd> / <kbd>⌘</kbd>+<kbd>K</kbd>. It searches [on your device](/use/search/).
- **Your menu** (top right): profile, admin panel (for admins), notifications, layout, theme, installing the app, password, two-factor authentication, recovery key and logging out.

![The user menu](../../../assets/screens/user-menu.png)

The dot next to your name shows the connection: green when connected.

## Worth doing on day one

1. **Save your recovery key** if you skipped it. A dot on your avatar reminds you until you do. *Your menu → Recovery key*. Without it, a forgotten password means losing your message history.
2. **Turn on two-factor authentication.** *Your menu → Two-factor authentication*. [How](/security/sign-in/#two-factor-authentication).
3. **Set your name and picture.** *Your menu → Profile*. [Details](/use/profile/).
4. **Choose your notifications.** *Your menu → Notifications*. [Details](/use/notifications/).
5. **Install the app** on your phone for push notifications. [Details](/use/mobile/).

## Layout and theme

*Layout* switches between **Compact** (the default: one line per author, dense) and **Cards**. *Theme* switches between dark and light. Both are saved in this browser.

![hytte in the light theme](../../../assets/screens/chat-light.png)
