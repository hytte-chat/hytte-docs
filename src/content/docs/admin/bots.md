---
title: Bots and webhooks (hytte-bot)
description: End-to-end encrypted bots, CI notifications, webhook bridges, slash commands, buttons and the Go SDK.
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

## 5. Slash commands and buttons

A bot can publish slash commands. People find them by typing `/` in a conversation the bot is in; when two bots have the same command, or a bot's command clashes with a built-in one, it's offered as `/name@bot`.

- **Commands are private to the bot.** The command and its arguments are encrypted to the bot's key and signed by the person who ran it. The server relays them without storing them. The bot checks the signature against the key it has pinned for that person, so it can trust *who* ran the command, for example before a deploy. A command older than 2 minutes, or one it has seen before, is refused.
- **Answers.** The bot can post a normal message, or a reply **only the sender sees** (not stored, gone after a reload). If the bot is offline, people see that straight away.
- **Buttons and menus.** A bot's message can carry up to 15 buttons (*primary*, *danger* or plain, optionally asking for confirmation) or a menu of up to 25 options. They only show on bot messages whose signature checks out. A click is encrypted and signed like a command; the bot usually updates its message afterwards, e.g. *✅ approved by @alice*.
- **Private channels.** The bot's commands only appear once a member has [approved the bot](#3-send-messages-from-scripts--ci) in that channel.

A bot registers up to 50 commands (`PUT /bot/commands`, names of 1–32 of `a–z`, `0–9`, `-` and `_`, descriptions and usage up to 100 characters). With the Go SDK:

```go
c.RegisterCommands(ctx, []client.BotCommand{
	{Name: "deploy", Description: "Request a deploy (needs approval)", Usage: "<env>"},
})
c.Handle(client.Handlers{
	Command: func(x *client.CommandCtx) {
		// x.Invoker is verified; x.Args is the rest of the line.
		x.Reply(ctx, e2e.MessagePayload{
			Text: "@" + x.Invoker + " wants to deploy to **" + x.Args + "**",
			UI: &e2e.UI{Buttons: []e2e.UIButton{
				{ID: "approve", Label: "Approve", Style: "primary"},
				{ID: "deny", Label: "Deny", Style: "danger", Confirm: "Deny this deploy?"},
			}},
		})
	},
	Interaction: func(x *client.InteractionCtx) {
		x.Update(ctx, "✅ "+x.Action+" by @"+x.Invoker, nil)
	},
})
```

`x.Respond(ctx, text, true)` answers only the sender. A complete example with `/roll`, `/whoami` and `/deploy` is in [`examples/commandbot`](https://github.com/hytte-chat/hytte-bot/tree/main/examples/commandbot).

The server sees each bot's command list, and who sent a command or click to which bot, when, and how big it was. It can't read the command, its arguments or which button was clicked.

## Building your own Go client (`pkg/client`, `pkg/e2e`)

hytte exposes its pure-Go cryptography and high-level client SDK directly from the core module:

```go
import (
	"hyttechat.com/hytte/pkg/client"
	"hyttechat.com/hytte/pkg/e2e"
)
```

- `pkg/e2e`: byte-for-byte compatible with the browser's `e2e.js` (verified by shared cross-language golden vectors).
- `pkg/client`: password + TOTP or bot-token auth, reconnecting WebSocket, automatic channel key unwrap/rotation/sharing, TOFU key pinning, messages, threads, reactions, polls, encrypted files, quote-replies and forwards, scheduled messages, user groups, the synced sidebar layout, and bot commands and buttons (both the bot's side and the person's side).
- `pkg/update`: signed GitHub Releases self-updater (Ed25519 + SHA-256) used by `hytte --update`, `hytte-tui --update`, and `hytte-bot --update`.
