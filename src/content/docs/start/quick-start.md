---
title: Quick start
description: Run hytte, create the first account and invite your team in a few minutes.
---

## 1. Start hytte

With [Go 1.26 or newer](https://go.dev/dl/) installed, this builds and starts hytte and prints a public `https://` address:

```sh
go run hyttechat.com/hytte@latest --tunnel
```

No Go? Use the [install script, a release binary](/install/binary/) or [Docker](/install/docker/). The commands below are the same once `hytte` is on your path:

```sh
hytte --tunnel
```

hytte keeps everything in a `.hytte` folder in the current directory: the database, uploaded (encrypted) files and its keys. Use `-d /some/dir` to put it elsewhere.

:::caution[Encryption needs a secure address]
Browsers allow the cryptography hytte uses only on `https://` or on `http://localhost`. A plain `http://192.168.x.x:8000` address on your LAN shows "A secure connection is needed" instead of the chat. Use `--tunnel`, [HTTPS](/install/https/) or a [reverse proxy](/install/reverse-proxy/).
:::

## 2. Create the first account

hytte is **invite-only** by default, so nobody can sign up on a URL they happened to find. Create your own account from a second terminal, in the same directory (or with the same `-d`):

```sh
hytte -u ingrid
```

It prints a one-time setup link, valid for 24 hours:

```text
Created user "ingrid". Send them this setup link (valid for 24h0m0s, works once):

  http://localhost:8000/auth/setup#ade9b266…

Replace the host with the address people use (e.g. the tunnel URL).
```

Open it (with the tunnel's address instead of `localhost:8000`), choose a password of at least 10 characters, and save the **recovery key** you're shown. [Why it matters](/security/recovery-key/).

The first account is the **admin**.

:::tip[Just trying it out?]
`hytte --tunnel -r` turns on open sign-up, so everyone with the link can create an account on the login page. The flag locks the setting; start without `-r` later to make it invite-only again or to manage it in the admin panel.
:::

## 3. Invite your team

Either create accounts one by one (**Admin → Users → Add user** in the app, or `hytte -u NAME`) and send each person their setup link, or open sign-up in **Admin → Settings → Sign-up**.

Everyone lands in `#general`. Their browser receives the keys for it from a member who is online, which takes a moment the very first time.

## What next

- [First steps](/start/first-steps/): finding your way around.
- Running it for real: [Docker](/install/docker/), [systemd](/install/systemd/), [your own domain](/install/cloudflare-tunnel/).
- [Security model](/security/model/): what the encryption protects, and what it doesn't.
