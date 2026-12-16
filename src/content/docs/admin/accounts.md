---
title: Accounts and roles
description: Invite-only vs open sign-up, one-time setup links, admins and resetting accounts.
---

hytte has three roles: **members**, **admins** and **owners**.

## The first admin (owner)

The **first account** created on a fresh server is automatically an **owner** (and admin). Regular admins cannot demote, disable, delete, reset 2FA for, or issue setup links for an owner.

If you need to promote someone from the server's command line (for example, if the only admin lost access), run:

```sh
hytte --make-admin alice
hytte --make-owner alice   # also grants the owner role
```

Pass `-d <data-dir>` if your data directory isn't the default `.hytte`. The command updates the database, records an entry in the audit log and exits. You can also promote or demote admins in the [admin panel](/admin/panel/#users) (role changes and actions targeting another admin require re-entering your password).

A server always keeps at least one active admin: hytte won't let you demote, disable or delete the last one.

## Invite-only vs open sign-up

By default, **sign-up is invite-only**: the login page only lets existing accounts sign in, and an admin creates accounts with setup links.

You can switch to open sign-up in two ways:

- In the [admin panel](/admin/panel/#settings): *Settings → Sign-up → Anyone*.
- At startup with `-r` / `--open-registration`: this sets the value and locks it in the admin panel (*set by flag*) so it stays predictable across restarts.

## Setup links

Because hytte never handles passwords on the server, admins don't set or reset passwords directly. Instead, hytte generates a **one-time setup link** valid for **24 hours**.

When the user opens the link in their browser, they choose their password, and their browser generates (or recovers) their encryption keys.

### Creating an account

- **From the admin panel:** *Users → Add user*, enter the username (and an optional email address), and copy the setup link — or let hytte email it automatically when [Email invites (SMTP)](/admin/email/) is configured. For pending accounts with a stored address, *Resend invite* mints and emails a fresh 24-hour link.
- **From the command line:**

```sh
hytte --create-user alice
```

This prints a URL like `https://0.0.0.0:8000/auth/setup#<token>`. Replace the host with the public address your team uses (such as your domain or tunnel URL) and send it to the user over a private channel.

### Resetting a forgotten password

If someone forgets their password, generate a new setup link for their account in *Admin → Users → Setup link*. Issuing a setup link immediately notifies the user (via a dismissible security banner and Web Push if subscribed). If the account has two-factor authentication enrolled, the setup link **does not bypass 2FA** — the user still completes their second factor after setting the new password (use *Reset 2FA* separately if they lost both).

- **With their recovery key:** they enter their [recovery key](/security/recovery-key/) on the setup page, prove possession of their existing identity key, and choose a new password. Existing sessions are revoked; contacts see no key-change warning.
- **Without their recovery key:** they choose a new password and get a fresh identity key pair. Contacts see a *"security key changed"* warning and **keys are not shared automatically** — a member in each conversation explicitly approves sharing either **new messages only** (rotating to a fresh epoch) or **full history**.

## Resetting two-factor authentication

If a user loses both their authenticator/security key and their backup codes:

- **In the admin panel:** *Users → Reset 2FA*.
- **From the command line:**

```sh
hytte --reset-mfa alice
```

This removes all TOTP secrets, passkeys, security keys and backup codes for that account and logs them out everywhere. If the server requires 2FA, they will be prompted to set it up again on their next sign-in.

## Disabling vs deleting an account

- **Disable** (*Users → Disable*) is reversible. It immediately ends all active sessions and prevents the user from signing in until an admin clicks **Enable**. Their profile, memberships and messages stay untouched.
- **Delete** (*Users → Delete*) is permanent. It removes the account, its keys, sessions, 2FA factors, avatar and 1:1 DMs. Messages the user wrote in channels and group conversations stay in place, shown as from a **deleted user**, and remaining members rotate the keys of private channels and groups they belonged to.
