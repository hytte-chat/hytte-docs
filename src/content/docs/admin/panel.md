---
title: The admin panel
description: Managing users, channels, reports, server settings and the audit log.
---

Admins open the panel from **Your menu → Admin** (top right). A badge next to *Admin* shows the number of open reports.

Because conversations are end-to-end encrypted, admins **can't read messages** from the panel. They act on metadata (accounts, channels, settings) and on the specific messages members choose to report.

## Users

![The Users tab in the admin panel](../../../assets/screens/admin-users.png)

Lists every active, pending (*not set up*) and disabled account, with badges for **admin**, **disabled**, **not set up** and **2FA**.

- **Add user:** creates a pending account and produces a [one-time setup link](/admin/accounts/#setup-links).
- **Make admin / Remove admin:** changes a user's role. You can't demote yourself or the last active admin.
- **Setup link:** generates a 24-hour one-time link to set or reset a user's password.
- **Reset 2FA:** removes all second factors and logs the user out.
- **Disable / Enable:** locks an account out reversibly or restores access.
- **Delete:** permanently removes the account and its 1:1 DMs while keeping messages in shared conversations as from a deleted user.

## Channels

Lists public and private channels with member counts, message counts and topics. Direct messages and group DMs are private and aren't listed here.

- **Rename:** changes a channel's name (`a-z`, `0-9`, `-`, `_`, 1–32 characters).
- **Archive / Restore:** hides a channel from the sidebar without deleting its history, or brings it back.
- **Delete:** permanently removes the channel and all its messages.

`#general` can be renamed, but can't be archived or deleted.

## Reports

Members can report any message from its hover/long-press menu (**Report to admins**) and add a short reason. When they do, their browser sends the **decrypted text of that single message** along with the reason to the server. Admins see only what was reported, never the surrounding conversation.

For each open report, an admin can:

- **Remove message:** deletes the message for everyone in the conversation (if it's a thread root, its thread is deleted too) and marks the report resolved.
- **Dismiss:** leaves the message alone and closes the report.

Admins can also delete any message directly in conversations they belong to.

## Settings

![The Settings tab in the admin panel](../../../assets/screens/admin-settings.png)

| Setting | Options | Default |
|---|---|---|
| **Sign-up** | *Invite only* · *Anyone* | Invite only |
| **New channels** | *Everyone* · *Admins only* (DMs are always allowed) | Everyone |
| **Two-factor authentication** | *Optional* · *Required* | Optional |
| **`@channel`, `@all`, `@here`** | *Everyone* · *Admins only* | Everyone |

When **Two-factor authentication** is switched to *Required*, anyone who hasn't set up 2FA is disconnected and sees only the 2FA setup screen until they add an authenticator app or security key.

If a setting was passed as a command-line flag at startup (`-r` / `--open-registration` or `--require-mfa`), it is marked **set by flag** and locked in the panel. Remove the flag and restart to manage it from the panel again.

## Audit log

Records every admin action (both from the panel and from CLI commands like `--make-admin`): who did it, what they did, on which target, and when. Entries are kept for **one year**; the panel shows the most recent 200.
