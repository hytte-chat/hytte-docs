---
title: Disposable rooms
description: Ephemeral, password-based blind-relay rooms with zero server storage that auto-burn when everyone leaves.
---

**Disposable rooms** (`/room`) let you spin up an ephemeral, end-to-end encrypted chat room with **zero database or disk storage**. They are designed for short-lived or sensitive conversations — and when enabled for guests, non-technical friends can join by opening a single link without creating an account.

## How it works

1. Open **Disposable room** in the sidebar (or visit `https://<your-server>/room`).
2. Click **Create random room** to generate a 192-bit random secret in the URL fragment (`/room#<secret>`), or enter any shared room password manually.
3. Because URL fragments (`#…`) never leave the browser, **the server never sees the room password or link secret** — not in HTTP logs, proxy logs, or WebSocket URLs. The relay only learns a room ID derived from the password, sent inside the WebSocket connection (never in a URL). Key derivation is salted with the server's address, so one password gives unrelated rooms on different servers.

   A typed password is only as strong as its guessability: the server operator could try to guess a weak one from the room ID. Use **Create random room** for anything sensitive.
4. Your browser runs **Argon2id + HKDF-SHA256** locally to derive three independent values:
   - An opaque 32-hex **`roomId`** sent to `/room/ws?id=<roomId>` purely for routing.
   - An **`AES-256-GCM`** encryption key that never leaves your browser.
   - A short **`XXXX-XXXX` key fingerprint** displayed in the room header so participants can confirm they derived the exact same key.
5. Every message, display name, typing indicator, and optional in-memory image (PNG/JPEG/GIF/WebP up to **5 MiB**) is encrypted client-side and **blind-relayed** in RAM to currently connected peers.

:::note[Web UI only]
Disposable rooms are intentionally a **web UI feature** (just open `/room#<secret>` in any browser — no install or account required). They are not part of [`hytte-tui`](/use/tui/) or `hytte-bot`.
:::

## Zero storage, automatic burn & OOM protection

- **Nothing is persisted:** The server stores zero disposable room messages in SQLite, on disk, or even in RAM history. Late joiners cannot see messages sent before they connected, and browsers never write disposable room messages to IndexedDB or `localStorage`.
- **Auto-burn on last leave:** The instant the last participant closes the tab or clicks **Leave**, the room is deleted from server memory immediately.
- **Manual Burn room:** Any participant can click **Burn room** to wipe every connected browser's screen, close all connections, and destroy the room on the server immediately.
- **Memory safety (5 MiB images on small VPSes):** To keep RAM strictly bounded even on a 1 GB VPS, the server shares one immutable relay buffer across all peers in a room, caps each client's outbound send queue at **16 MiB** (dropping stalled readers cleanly), serializes concurrent large frames (`> 256 KiB`) through a 4-slot semaphore with extra rate-limit cost, and browsers automatically evict older image blobs beyond the most recent 20 images (revoking their object URLs) and 200 messages.

## Access control (Admin → Settings)

Admins control who can access `/room` under **Admin → Settings → Disposable rooms**:

| Mode | Behavior |
|---|---|
| **Members only** *(default)* | Only signed-in hytte accounts can open `/room` and connect to `/room/ws`. Keeps invite-only servers private until opted in. |
| **Anyone with link** | Guests can open a shared `/room#<secret>` link (or enter a shared password) and chat with zero account signup, protected by per-IP and per-connection rate limits. |
| **Disabled** | Turns off `/room` and `/room/ws` completely (`403 Forbidden`) and hides the sidebar shortcut. |
