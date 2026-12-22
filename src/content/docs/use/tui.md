---
title: Terminal client (hytte-tui)
description: End-to-end encrypted terminal chat client for hytte.
---

[`hytte-tui`](https://github.com/hytte-chat/hytte-tui) is a full-screen, keyboard-driven terminal client built with Bubble Tea on top of hytte's Go E2E SDK (`hyttechat.com/hytte/pkg/client`). Messages, reactions, polls, attachments and local search are encrypted and signed right in your terminal — identical to the browser app.

:::note[Web-only features]
[Audio & video huddles](/use/huddles/) and [disposable rooms](/use/disposable-rooms/) (`/room`) are intentionally **web UI features** and are not included in `hytte-tui`.
:::

## Install

Download a prebuilt binary (Linux, macOS, Windows, FreeBSD) from the [`hytte-tui` releases](https://github.com/hytte-chat/hytte-tui/releases), or install with Go:

```sh
go install hyttechat.com/hytte-tui@latest
```

## Sign in

```sh
hytte-tui -s https://chat.example.com -u alice
```

You can also set `HYTTE_SERVER` and `HYTTE_USER` in your environment.

- **Keyring session persistence:** After signing in with your password (and TOTP or backup code when 2FA is enabled), `hytte-tui` saves your session and unlocked identity keys in the OS keyring (`go-keyring`) so later launches skip the password. On headless servers or SSH sessions without a keyring, it asks for your password on every start — no secret is ever written to disk.
- **Safety numbers & TOFU:** Other members' public keys are pinned locally on first sight. If someone's key changes, a warning banner appears and `Ctrl+V` lets you compare [safety numbers](/security/safety-numbers/) and approve the new key.
- **Signing out:** Run `/logout` inside the TUI or `hytte-tui --logout` to revoke the session, delete the keyring entry and wipe the local encrypted search cache.

## Features & keybindings

### Global
| Key | Action |
|---|---|
| `Ctrl+K` | Quick switcher (channels, DMs, start a DM) |
| `Ctrl+F` | Local encrypted search (`from:`, `in:`, `has:file`, `is:thread`) |
| `Ctrl+T` | Open / close thread pane |
| `Ctrl+U` | Interactive file picker to encrypt & upload a file |
| `Ctrl+V` | Inspect safety numbers & approve changed keys |
| `Ctrl+B` | Toggle sidebar |
| `Alt+Up` / `Alt+Down` | Previous / next conversation |
| `Ctrl+C` / `Ctrl+Q` | Quit immediately |

### Composer (`INSERT`) & Navigation (`NORMAL`)
Press `Esc` to switch from the composer to vim-style navigation, and `i` to return.

| Key | Action |
|---|---|
| `Enter` / `Ctrl+J` | Send message / insert newline (`Shift+Enter` and `Alt+Enter` also work where supported) |
| `Tab` | Complete `:emoji:` or `@mention` suggestions |
| `j` / `k` / `g` / `G` | Move selection / load older history / jump to latest |
| `t` / `Enter` | Open thread for the selected message |
| `r` / `e` / `d` | React / edit / delete selected message |
| `y` / `Y` / `J` / `L` | Copy permalink / plaintext / jump mark / open URL in browser |
| `o` | Open folder picker to decrypt & save attachment |
| `p` | Decrypt & play video/audio (`mpv`/`ffplay`/`vlc`) or view image externally |
| `1`–`9` | Vote on the selected poll, or run that action of a bot message |
| `Q` | Quote-reply to the selected message (then type; `Esc` cancels) |
| `?` / `q` | Show all shortcuts / quit (in `NORMAL` mode) |

### Sidebar (`Tab` to focus it)

| Key | Action |
|---|---|
| `f` | Add or remove the conversation from Favourites |
| `m` | Move the conversation to a section, or a new one |
| `K` / `J` | Move it up / down in a section in your own order |
| `S` | Manage sections: `n` new, `r` rename, `s` sort (your order, A–Z, recent), `K`/`J` reorder, `d` delete |

Favourites and sections are the same as in the web app and stay in sync with it. Collapsed sections are shown expanded in the TUI.

### Commands

| Command | Action |
|---|---|
| `/schedule <when> <text>` | Schedule a message for this conversation or thread. *when*: `in 30m`, `in 2h`, `15:30`, `9am`, `tomorrow`, `tomorrow 14:00`, `mon 9:00`, `2027-01-05 08:00` |
| `/scheduled` | Your scheduled messages: `s` send now, `r` reschedule, `e` edit, `x` cancel |
| `/fav`, `/move`, `/sections` | Favourite or move the open conversation, manage sections |
| `/<command>` | Run a bot's slash command (`Tab` completes, `/name@bot` when names clash) |
| `/act N` | Run button or menu option *N* of the selected bot message |
| `/dismiss` | Hide bot replies that only you see |
| `/poll "Q" "A" "B"`, `/dm <user>`, `/react`, `/upload`, `/download`, `/search`, `/verify`, `/logout` | As in the help (`?`) |

Quote-replies show as `│ @alice: excerpt` above the reply, forwards as *↪ Forwarded from @alice*, and voice messages as `🎤 Voice message 0:42` (`p` plays, `o` saves). Mentions of a [user group](/use/threads-mentions/#user-groups) you're in are marked `@ you` and notify you. Recording voice messages is web-only.

## Inline images & clickable links

- **Images, GIFs & video thumbnails:** `hytte-tui` auto-detects **Kitty Graphics Protocol** (with `U+10EEEE` Unicode placeholders), **Sixel**, and **iTerm2** inline images, falling back to Unicode half-blocks on older terminals. Override with `-images kitty|sixel|iterm2|halfblocks|off`.
- **Unbroken links:** Long URLs are rendered as compact single-line OSC 8 hyperlinks so `Ctrl+Click` opens the full URL without line-wrap corruption (press `L` as a fallback to open in your browser).

## Useful flags

| Flag | Default | Description |
|---|---|---|
| `-s`, `-server` | `$HYTTE_SERVER` | Server URL |
| `-u`, `-user` | `$HYTTE_USER` | Username |
| `-no-keyring` | `false` | Never read or write the OS keyring |
| `-fresh` | `false` | Ignore saved keyring session and sign in again |
| `-logout` | `false` | Sign out, clear keyring & search cache, then exit |
| `-images` | `auto` | Inline image protocol (`auto`, `kitty`, `sixel`, `iterm2`, `halfblocks`, `off`) |
| `-no-cache` | `false` | Keep the local encrypted search index in memory only |
| `-notify` / `-bell` | `true` | Desktop notifications / terminal bell for mentions and DMs |
| `-downloads` | `.` | Starting folder for decrypted attachment downloads |
| `-update` | `false` | Verify Ed25519 + SHA-256 and update `hytte-tui` in place |
