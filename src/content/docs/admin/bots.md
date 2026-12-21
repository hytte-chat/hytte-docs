---
title: Bots and webhooks (hytte-bot)
description: End-to-end encrypted bots, CI notifications, webhook bridges and the Go SDK.
---

hytte supports **end-to-end encrypted bot accounts** without ever introducing plaintext webhooks on the server. A bot is a real E2E identity with its own X25519/Ed25519 keys: messages and files are encrypted and signed on the machine running [`hytte-bot`](https://github.com/hytte-chat/hytte-bot), and the server only ever stores ciphertext.

## Security model

- Bots authenticate with a scoped bearer token (`hytte_bot_…`), cannot access admin or account endpoints, cannot enroll MFA, and display a `BOT` badge in chat.
- **Channel isolation:** A bot only receives wrapped channel keys for conversations an admin explicitly adds it to. It cannot read private channels or DMs it isn't a member of.
- Revoking a bot token in **Admin → Bots** drops its active WebSocket connections immediately.

## 1. Create a bot on your server

Create a bot either in the web UI under **Admin → Bots → Create bot** (selecting its channels there), or from the command line:

```sh
hytte --create-bot deploybot --bot-channels deploys,alerts
```

Both print the bearer token (`hytte_bot_…`) **once**.

## 2. Install and initialize `hytte-bot`

Download a binary from [`hytte-bot` releases](https://github.com/hytte-chat/hytte-bot/releases), pull the Docker image (`ghcr.io/hytte-chat/hytte-bot`), or install with Go:

```sh
go install hyttechat.com/hytte-bot@latest
```

Generate the bot's local identity keys and register the public half with your server:

```sh
hytte-bot init --server https://chat.example.com --token hytte_bot_…
```

This writes the token and private keys to `~/.config/hytte-bot/bot.json` (mode `0600`). Online channel members automatically share the channel keys with the bot.

## 3. Send messages from scripts & CI

```sh
hytte-bot send -c deploys "Deployed **v2.4.1** to prod ✅"
hytte-bot send -c alerts --file report.png "Nightly build failed"
make test 2>&1 | tail -20 | hytte-bot send -c ci
hytte-bot send -c @alice "Your export is ready"
```

For CI pipelines where you don't want a key file on disk, export a single secret once and pass it via `HYTTE_BOT_KEY`:

```sh
hytte-bot export-key
# Store the output as secret HYTTE_BOT_KEY, then in CI:
HYTTE_BOT_KEY="$SECRET" hytte-bot send -c deploys "Deployed $GITHUB_SHA ✅"
```

Run the bot once locally before exporting (for example `hytte-bot channels`), so `export-key` can embed the users' pinned security keys. Without pins, each CI run trusts whatever keys the server shows; the bot then warns and won't share channel keys with anyone. You can also pass pins separately with `HYTTE_BOT_PINS` (a `pins.json` path or its JSON).

Bots never receive a conversation's history automatically. In a **private** channel, a member must approve the bot from the banner in the channel (*Share new messages only* or *Share full history*) before it can read or post, and only members of a private channel can add a bot to it.

## 4. Webhook-to-E2E bridge (`hytte-bot bridge`)

Run `hytte-bot bridge bridge.yaml` on localhost or your LAN to accept standard HTTP webhooks, verify their signature/token, format them into Markdown, **encrypt them end-to-end**, and post them into hytte channels:

| Adapter `type` | Signature / token verification |
|---|---|
| `github` | `X-Hub-Signature-256` (HMAC-SHA256) |
| `gitlab` | `X-Gitlab-Token` |
| `forgejo` / `gitea` | `X-Forgejo-Signature` / `X-Gitea-Signature` |
| `alertmanager` | `Authorization: Bearer` or Basic Auth password |
| `grafana` | `Authorization: Bearer` or Basic Auth password |
| `generic` | `Authorization: Bearer` or `X-Hytte-Token` (supports Go templates) |

Example `bridge.yaml` (use `env:VAR` to read secrets from environment variables):

```yaml
listen: 127.0.0.1:8090
routes:
  - path: /hooks/github
    type: github
    channel: deploys
    secret: env:GITHUB_WEBHOOK_SECRET
  - path: /hooks/alerts
    type: alertmanager
    channel: alerts
    secret: env:ALERTMANAGER_TOKEN
```

Retried deliveries are deduplicated automatically, and `GET /healthz` reports whether the bridge's WebSocket connection to hytte is healthy. See [`examples/bridge.yaml`](https://github.com/hytte-chat/hytte-bot/blob/main/examples/bridge.yaml) for every option.

## Building your own Go client (`pkg/client`, `pkg/e2e`)

hytte exposes its pure-Go cryptography and high-level client SDK directly from the core module:

```go
import (
	"hyttechat.com/hytte/pkg/client"
	"hyttechat.com/hytte/pkg/e2e"
)
```

- `pkg/e2e`: byte-for-byte compatible with the browser's `e2e.js` (verified by shared cross-language golden vectors).
- `pkg/client`: password + TOTP or bot-token auth, reconnecting WebSocket, automatic channel key unwrap/rotation/sharing, TOFU key pinning, messages, threads, reactions, polls, and encrypted files.
- `pkg/update`: signed GitHub Releases self-updater (Ed25519 + SHA-256) used by `hytte --update`, `hytte-tui --update`, and `hytte-bot --update`.
