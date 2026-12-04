---
title: Desktop app
description: Wrap your hytte server as a standalone desktop client with a system tray icon using Nativefier.
---

In addition to installing hytte as a [browser PWA](/use/mobile/), you can package your hytte server as a dedicated Electron desktop application with a system tray icon using the maintained [ABuljko/nativefier](https://github.com/ABuljko/nativefier) fork.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- [ABuljko/nativefier](https://github.com/ABuljko/nativefier) installed globally (or run from a local checkout):

```sh
npm install -g github:ABuljko/nativefier
```

## Build the client

Grab hytte's `icon-192.png` from your server (`https://chat.example.com/static/images/icon-192.png`) or from the repository (`internal/server/static/images/icon-192.png`), then run:

```sh
nativefier \
  --electron-version 45.6.0 \
  --name "hytte-client" \
  --update \
  --tray \
  --icon icon-192.png \
  https://chat.example.com
```

Replace `https://chat.example.com` with your hytte URL (for local testing, `http://localhost:8000` works too).

| Flag | What it does |
|---|---|
| `--electron-version 45.6.0` | Pins a recent Electron release with current Chromium WebCrypto and WebAuthn support |
| `--name "hytte-client"` | Sets the application name and output folder |
| `--update` | Enables in-app Electron/Nativefier update handling |
| `--tray` | Keeps hytte running in the system tray |
| `--icon icon-192.png` | Uses hytte's cabin icon for the app and tray |

Nativefier creates a self-contained directory (`hytte-client-linux-x64/`, `hytte-client-darwin-arm64/`, `hytte-client-win32-x64/`, etc.) containing the executable you can launch directly or pin to your dock/application menu.

:::note[HTTPS still required for remote servers]
Electron enforces the same secure-origin rules as Chrome: WebCrypto works on `https://` and `http://localhost`, but not on plain `http://` LAN addresses.
:::
