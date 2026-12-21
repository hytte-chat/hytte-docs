---
title: Email invites (SMTP)
description: Optionally email one-time setup links directly from the admin panel over SMTP.
---

hytte does not require a mail server — every account creation or password reset produces a copyable [one-time setup link](/admin/accounts/#setup-links). If you configure an SMTP server, hytte can also **email those setup links directly** from the admin panel when you add a user or re-issue a link.

Message content stays end-to-end encrypted and is **never** sent by email. hytte sends styled HTML emails (with a plain-text fallback) only for one-time setup/invite links, profile email verifications and owner-triggered SMTP test messages.

## How configuration works

You can configure SMTP **entirely in the admin web UI**, via **environment defaults**, or both:

- **Admin panel (*Admin → Settings → Email invites (SMTP)*):** an **instance owner** can configure every SMTP field — enabled, host, port, encryption mode, username, password, From address and From display name — and click **Send test email** to verify delivery without touching SSH or config files.
- **Environment defaults (`HYTTE_SMTP_*` / `--smtp-*`):** seed the initial values on startup before anything is saved in the panel. Saving in the admin panel overrides the defaults.
- **Write-only password:** there is no `--smtp-pass` CLI flag (keeping the password out of `ps` output), and the password is never returned by the HTTP API once set. Leaving the password field blank on subsequent saves keeps the current password; tick **Clear saved password** to remove it.

:::tip[Set `--domain` for clean links]
Make sure [`--domain`](/install/options/#--domain) (or `HYTTE_DOMAIN`) is set to your public hostname (e.g. `chat.example.com`) so emailed setup links always point to the right address.
:::

## Quick setup

### Option 1: From the admin panel

1. Sign in as an **owner** and open **Your menu → Admin → Settings → Email invites (SMTP)**.
2. Tick **Enable emailing setup links**, fill in your SMTP host, port, encryption mode, optional username/password, and `From` address, and click **Save email settings** (confirming with your owner password).
3. Click **Send test email** to confirm end-to-end delivery.

### Option 2: Environment defaults

You can also pre-seed your SMTP configuration in `~/.config/hytte/env` (mode `0600`), `/etc/default/hytte` (systemd package), or your container environment:

```sh
HYTTE_DOMAIN=chat.example.com
HYTTE_SMTP_HOST=smtp.example.com
HYTTE_SMTP_PORT=587
HYTTE_SMTP_TLS=starttls
HYTTE_SMTP_USER=chat@example.com
HYTTE_SMTP_PASS=your-smtp-app-password
HYTTE_SMTP_FROM=chat@example.com
HYTTE_SMTP_FROM_NAME="hytte"
```

When both `HYTTE_SMTP_HOST` and `HYTTE_SMTP_FROM` are set, hytte enables invite emails automatically unless you explicitly set `HYTTE_SMTP_ENABLED=false` (or turn them off in the admin panel).

## Transport & TLS modes

| `HYTTE_SMTP_TLS` | Default port | When to use |
|---|---|---|
| `starttls` *(default)* | `587` | Standard submission port; upgrades to TLS ≥ 1.2 via mandatory `STARTTLS`. |
| `tls` | `465` | Implicit TLS from initial TCP connect (SMTPS). |
| `none` | `587` | Unencrypted SMTP — use only for a local relay on `127.0.0.1` or internal testing. |

If `HYTTE_SMTP_USER` (or the UI username) is empty, hytte connects without `SMTP AUTH` (useful for trusted localhost relays). When a username is set, hytte authenticates with `AUTH PLAIN` using the configured SMTP password.

## Sending & resending invites

1. **Add user** (*Admin → Users → Add user*): enter a username and an optional email address. If SMTP is active, hytte emails the 24-hour one-time setup link immediately and also displays the link so you can copy it if needed.
2. **Resend invite / Setup link**: stored email addresses appear under the user in *Admin → Users* (visible to admins only, never to regular members). For pending accounts with an email address, **Resend invite** mints a fresh 24-hour link (invalidating the previous unused link) and emails it. For already set-up accounts, **Setup link** emails the reset link and alerts the user via an in-app security banner and Web Push.
3. **Edit or clear email**: click **Email** on any user row in *Admin → Users* to add, change or clear their stored address. Members can also manage their own address in **[Your menu → Profile](/use/profile/)**: completing a setup link verifies an existing address automatically, while changing an address sends a 24-hour verification email before marking it **verified**. Verification emails need a fixed public address (`--domain`, or an active `--tunnel`): hytte never builds a mailed link from the request's `Host` header. Deleting an account automatically wipes its stored email.

Delivery is **best-effort**: if the SMTP server is unreachable or rejects a message, account creation still succeeds and the admin panel warns you to copy and send the displayed link manually.

## Security & privacy notes

- **Owner gating & step-up:** Only an instance **owner** (not a regular admin) can save SMTP settings or trigger test emails, and saving SMTP settings requires password step-up confirmation. All changes are recorded in the [audit log](/admin/panel/#audit-log).
- **Setup link sensitivity:** A setup link is a single-use, 24-hour bearer token (stored hashed with SHA-256 in SQLite). Emailing it means the link transits your SMTP provider and the recipient's mailbox. For existing accounts with 2FA enabled, a setup link **never bypasses 2FA**, and existing conversation history is protected by the user's [recovery key](/security/recovery-key/) and contact key-change approval.
