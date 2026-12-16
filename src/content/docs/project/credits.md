---
title: License and credits
description: MIT license and the open-source projects hytte is built on.
---

## License

hytte is licensed under the **MIT License**, © 2026 Patrick Hener. See [`LICENSE.md`](https://github.com/hytte-chat/hytte/blob/main/LICENSE.md) in the repository for the full text.

## Built with

### Go packages

- **[modernc.org/sqlite](https://pkg.go.dev/modernc.org/sqlite)** — pure-Go SQLite, keeping hytte CGo-free
- **[github.com/coder/websocket](https://github.com/coder/websocket)** — WebSocket server
- **[github.com/go-webauthn/webauthn](https://github.com/go-webauthn/webauthn)** — WebAuthn security keys and passkeys
- **[github.com/go-acme/lego](https://github.com/go-acme/lego)** — Let's Encrypt ACME client
- **[github.com/wneessen/go-mail](https://github.com/wneessen/go-mail)** — SMTP client for optional setup-link emails
- **[golang.org/x/crypto](https://pkg.go.dev/golang.org/x/crypto)**, **[golang.org/x/image](https://pkg.go.dev/golang.org/x/image)**, **[golang.org/x/net](https://pkg.go.dev/golang.org/x/net)** — bcrypt/SSH, avatar resizing, HTML parsing
- **[rsc.io/qr](https://pkg.go.dev/rsc.io/qr)** — QR code generation for TOTP setup

### Browser libraries (vendored)

- **[hash-wasm](https://github.com/Daninet/hash-wasm)** — WebAssembly Argon2id key derivation (MIT)
- **[marked](https://marked.js.org/)** — Markdown rendering (MIT)
- **[DOMPurify](https://github.com/cure53/DOMPurify)** — HTML sanitization (Apache-2.0 / MPL-2.0)
- **[highlight.js](https://highlightjs.org/)** — syntax highlighting for code blocks (BSD-3-Clause)

### Look and feel

- **[Nord](https://www.nordtheme.com/)** — color palette
- **[Fira Code](https://github.com/tonsky/FiraCode)** — monospace typeface (OFL-1.1)
- **[Astro Starlight](https://starlight.astro.build/)** — powers this documentation site
