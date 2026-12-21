---
title: Audio & video huddles
description: End-to-end encrypted WebRTC voice, camera video, and screen sharing inside any channel or DM.
---

Start a live voice, video, or screen-share **huddle** in any public channel, private channel, DM, or group DM by clicking the **Huddle** button in the conversation header.

Media travels peer-to-peer over **WebRTC (DTLS-SRTP encrypted)** in a full mesh (up to 12 participants per room). The server relays only authenticated room membership and SDP/ICE signaling over your existing WebSocket connection and never touches audio or video payloads.

## Joining and controls

Before joining, hytte opens a **pre-join device picker**:

- **Microphone & live level meter:** Verify your microphone is capturing audio before entering the call.
- **Speaker & Test tone:** On Chromium-based browsers (`setSinkId`), select a specific output device and click **Test** to play a short chime (helpful for USB headsets). On Firefox, audio plays through your system's default output device.
- **Audio-first:** Cameras stay off until you explicitly toggle **Camera**; stopping your camera releases the hardware capture track completely.
- **Controls & shortcuts:**
  - `M` — Mute / unmute microphone (or retry mic access if you joined listen-only)
  - **PTT** (`Space`) — Push-to-Talk mode (hold `Space` to talk)
  - **Camera** — Toggle webcam video
  - **Share** — Share your screen or window (with optional tab/system audio)
  - **Theater** / `F` (Fullscreen) — Expand the huddle stage or double-click any tile
  - **Minimize** — Collapse the huddle into the sidebar mini-bar so you can browse other channels and threads while staying connected

## Multi-device handoff & companion mode

If you are already in a huddle on another browser tab or device, opening the pre-join modal on a second device detects it automatically and offers two modes:

- **Move huddle to this device (default):** Cleanly disconnects your other device (*"Huddle moved to another device"*) and moves the call here without audio echo.
- **Join as companion / presenter:** Joins the same huddle with microphone and speaker muted so you can present your screen or camera from one device while using a headset on another.

A single account can hold at most **2 simultaneous connections** in the same huddle.

## NAT traversal (STUN & TURN)

Most peers connect directly using STUN (hytte defaults to `stun:stun.cloudflare.com:3478`). For users behind strict corporate firewalls, VPNs, or multi-NAT setups (such as Qubes OS AppVMs), configure a **TURN relay**:

### Option 1: Built-in single-binary TURN (`--turn-enable`)

hytte includes an embedded pure-Go STUN/TURN server (`pion/turn`, UDP + TCP) so you still only deploy one binary:

```sh
HYTTE_TURN_ENABLE=true
HYTTE_TURN_PUBLIC_IP=203.0.113.10
HYTTE_TURN_PORT=3478
HYTTE_TURN_MIN_PORT=49152
HYTTE_TURN_MAX_PORT=49252
```

Open **UDP + TCP 3478** and **UDP 49152–49252** on your server firewall.

The embedded relay only forwards to public addresses (plus private ones when `HYTTE_TURN_PUBLIC_IP` is itself private, for LAN-only setups). It never relays to loopback, link-local/cloud-metadata addresses or the server's own other addresses. Credentials handed to clients are valid for 4 hours, which also caps how long a relayed call lasts.

:::caution[Cloudflare Tunnel & proxied domains]
Cloudflare Tunnel (`--tunnel`) and orange-clouded Cloudflare DNS records only forward HTTP/WebSocket traffic, not UDP or TURN. If your `--domain` points through Cloudflare, run an external TURN server on a separate non-proxied hostname (Option 2) instead of `--turn-enable`.
:::

### Option 2: External TURN server (e.g. Coturn)

```sh
HYTTE_TURN_URL=turn:turn.example.com:3478,turns:turn.example.com:5349
HYTTE_TURN_SECRET=your-shared-coturn-auth-secret
```

hytte generates time-limited RFC-style HMAC-SHA1 TURN REST credentials automatically (`--use-auth-secret` in Coturn). See [Command-line options](/install/options/#huddles-webrtc-stun--turn) for all flags.

## Linux & Qubes OS AppVM tips

- **Qubes microphone attachment:** Qubes disconnects microphone input from AppVMs by default. Attach `dom0:mic` (or `sys-audio:mic`) via the Qubes Devices widget or `qvm-device mic attach <appvm> dom0:mic`, or pass a USB headset directly from `sys-usb` (`qvm-usb attach <appvm> sys-usb:<id>`).
- **Secure context:** Browsers only expose `navigator.mediaDevices` over `https://` or `http://localhost`.
- **Autoplay permission:** In Firefox/LibreWolf, allow audio autoplay for your hytte origin so remote participants are heard immediately.
- **Networking:** AppVMs behind `sys-firewall` → `sys-net` sit behind multiple NAT hops — enable TURN on the server (and ensure outbound UDP/TCP `3478` or `443` is allowed in the AppVM's Qubes firewall rules).
