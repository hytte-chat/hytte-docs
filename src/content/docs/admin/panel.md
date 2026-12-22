---
title: The admin panel
description: Managing users, channels, reports, server settings and the audit log.
---

Admins open the panel from **Your menu → Admin** (top right). A badge next to *Admin* shows the number of open reports.

Because conversations are end-to-end encrypted, admins **can't read messages** from the panel. They act on metadata (accounts, channels, settings) and on the specific messages members choose to report.

## Users

![The Users tab in the admin panel](../../../assets/screens/admin-users.png)

Lists every active, pending (*not set up*) and disabled account, with badges for **owner**, **admin**, **disabled**, **not set up** and **2FA**.

- **Add user:** creates a pending account (with an optional admin-only email address) and produces a [one-time setup link](/admin/accounts/#setup-links), emailing it automatically if [SMTP](/admin/email/) is active.
- **Make admin / Remove admin:** changes a user's role (requires password step-up). You can't demote yourself, an owner (unless you are an owner), or the last active admin.
- **Setup link / Resend invite:** generates a 24-hour one-time link to set or reset a user's password (emailing it to the user's stored address when SMTP is active) and notifies the user. Does not bypass 2FA.
- **Email:** adds, updates or clears the user's optional email address (visible only to admins and cleared automatically on account deletion).
- **Reset 2FA:** removes all second factors and logs the user out (use *Settings → Two-factor authentication* for your own account).
- **Disable / Enable:** locks an account out reversibly or restores access (disabling also marks public channels for key rotation).
- **Delete:** permanently removes the account and its 1:1 DMs while keeping messages in shared conversations as from a deleted user.

Every admin action requires confirmation, and role changes or actions targeting another admin require re-entering your password.

## Channels

Lists public and private channels with member counts, message counts and topics. Direct messages and group DMs are private and aren't listed here.

- **Rename:** changes a channel's name (`a-z`, `0-9`, `-`, `_`, 1–32 characters).
- **Archive / Restore:** hides a channel from the sidebar without deleting its history, or brings it back.
- **Delete:** permanently removes the channel and all its messages.

`#general` can be renamed, but can't be archived or deleted.

## Reports

Members can report any message from its hover/long-press menu (**Report to admins**) and add a short reason. When they do, their browser sends the **decrypted text of that single message** along with the reason to the server. Admins see only what was reported, never the surrounding conversation.

Because the server cannot read ciphertext, reported text is labeled **reporter-submitted (unverified)**. The server also snapshots the original encrypted envelope on the report: if the viewing admin is a member of that conversation, their browser automatically decrypts and checks the Ed25519 signature, showing a **verified against channel ciphertext** or **mismatch** badge.

For each open report, an admin can:

- **Remove message:** deletes the message for everyone in the conversation (if it's a thread root, its thread is deleted too) and marks the report resolved.
- **Dismiss:** leaves the message alone and closes the report.

Resolving a report removes the reported text and ciphertext snapshot from it; the reason, the decision and who made it stay in the list for 90 days. When a reported message disappears under its channel's retention, its ciphertext snapshot is removed from the report too (an open report keeps the reporter's text until it is resolved). Pinned messages are not exempt from retention.

Admins can also delete any message directly in conversations they belong to.

## Groups

Lists every [user group](/use/threads-mentions/#user-groups) with its handle, name, description and members. Admins can create, edit and delete any group and change its members, whatever the *User groups* setting says. Every change is recorded in the audit log.

## Bots, Storage & Backups

- **Bots:** Create scoped E2E bot accounts, assign channels, and issue or revoke bearer tokens. See [Bots and webhooks (hytte-bot)](/admin/bots/).
- **Storage:** View SQLite DB + WAL size, encrypted upload usage by user and conversation, and clean up orphaned files or prune old uploads (password step-up + audit logged).
- **Backups (owner-only):** Download a live hot `.tar.gz` snapshot, manage scheduled backups in `--backup-dir`, or upload and restore an archive with full pre-flight SHA-256 + SQLite integrity verification and clean in-process reload. See [Data and backups](/operations/backups/).

## Settings

![The Settings tab in the admin panel](../../../assets/screens/admin-settings.png)

| Setting | Options | Default |
|---|---|---|
| **Sign-up** | *Invite only* · *Anyone* | Invite only |
| **New channels** | *Everyone* · *Admins only* (DMs are always allowed) | Everyone |
| **Two-factor authentication** | *Optional* · *Required* | Optional |
| **Concurrent sessions** | *Multi-device allowed* · *Single session only* | Multi-device allowed |
| **Disposable rooms (`/room`)** | *Members only* · *Anyone with link* · *Disabled* | Members only |
| **User groups** | *Admins only* · *Everyone* (who may create [user groups](/use/threads-mentions/#user-groups)) | Admins only |
| **`@channel`, `@all`, `@here`** | *Everyone* · *Admins only* | Everyone |
| **Pinning messages** | *Everyone* · *Admins only* | Everyone |
| **Custom server emoji** | *Admins only* · *Everyone* | Admins only |

When **Two-factor authentication** is switched to *Required*, anyone who hasn't set up 2FA is disconnected and sees only the 2FA setup screen until they add an authenticator app or security key.

When **Concurrent sessions** is switched to *Single session only*, every new password, OIDC, or passkey login automatically revokes and disconnects all earlier sessions for that account. Leave it on *Multi-device allowed* if people use the web app alongside mobile PWA or [`hytte-tui`](/use/tui/).

If a setting was passed as a command-line flag at startup (`-r` / `--open-registration` or `--require-mfa`), it is marked **set by flag** and locked in the panel. Remove the flag and restart to manage it from the panel again.

Below the policy rows, instance **owners** can configure **Email invites (SMTP)** ([SMTP docs](/admin/email/)), **Single Sign-On (OIDC)** (with discovery testing), and **Workspace branding** (custom name, logo, and login welcome message) — all protected by password step-up and recorded in the audit log.

SSO sign-in is a first factor only: members who enrolled their own 2FA still complete it after the identity provider, unless `--oidc-trust-idp-mfa` is set. When an admin claim is configured (`--oidc-admin-claim` / `--oidc-admin-value`), the identity provider is the source of truth in both directions: an admin whose claim disappears loses the admin role at their next SSO sign-in (owners and the last admin are kept). Members link or unlink SSO in *Your menu → Single sign-on*; both need the password, and linking signs out the member's other devices and sends a security alert.

## Audit log

Records every admin action (both from the panel and from CLI commands like `--make-admin`): who did it, what they did, on which target, and when. Entries are kept for **one year**; the panel shows the most recent 200.
