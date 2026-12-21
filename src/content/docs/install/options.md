---
title: Command-line options
description: Every hytte flag and environment variable.
---

`hytte -h` prints the same list. Short flags can be combined with long ones, and `--flag value` and `--flag=value` both work.

## Server

| Flag | Default | Meaning |
|---|---|---|
| `-p`, `--port` | `8000` | Port to listen on |
| `-b`, `--bind` | `0.0.0.0` (`127.0.0.1` with `--tunnel`) | Address to bind to. Use `127.0.0.1` behind a proxy. With `--tunnel` and no explicit `--bind`/`HYTTE_BIND`, hytte listens on loopback only (the embedded TURN server keeps the public interfaces). |
| `-d`, `--data-dir` | `.hytte` | Directory for the database, uploads and keys. See [Data and backups](/operations/backups/). |
| `--db` | `<data-dir>/hytte.db` | SQLite database path |
| `--max-upload` | `52428800` (50 MiB) | Largest upload in bytes (hard ceiling 250 MiB; per-user storage quota 500 MiB) |
| `--domain` | first `--le-domains` | Stable public hostname, see [below](#--domain) |
| `-t`, `--tunnel` | | Public HTTPS URL via a [quick tunnel](/install/tunnels/) |
| `--tunnel-token` | `$HYTTE_TUNNEL_TOKEN` | [Named Cloudflare tunnel](/install/cloudflare-tunnel/) token. Implies `--tunnel` and needs `--domain`. Deprecated as a CLI flag — use `HYTTE_TUNNEL_TOKEN` or `~/.config/hytte/env`. |
| `--trust-proxy` | off | Behind a reverse proxy: believe `CF-Connecting-IP`, `X-Forwarded-For` (read right to left) and `X-Forwarded-Proto`, but only on connections from loopback or private networks. `--tunnel` trusts loopback only. |
| `--trusted-proxies` | | With `--trust-proxy`: comma-separated proxy IPs/CIDRs to trust instead of private networks (loopback is always trusted) |

### `--domain`

The hostname people use, such as `chat.example.com` (no `https://`, path or port). It:

- enables **passkeys and security keys**, which are bound to a hostname (the WebAuthn relying-party ID). `localhost` works without it;
- enables `Secure` host-only `__Host-hytte-session` cookies and `Strict-Transport-Security` (HSTS);
- is used for generated setup links and Web Push (VAPID).

Set it behind a reverse proxy and with a named tunnel. With Let's Encrypt it defaults to the first of `--le-domains`.

## Chat

| Flag | Default | Meaning |
|---|---|---|
| `-i`, `--persist-images` | off | Upload pasted images as (encrypted) files instead of embedding them in the (encrypted) message |
| `-g`, `--giphy-key` | `$HYTTE_GIPHY_KEY` / `$GIPHY_API_KEY` | [Giphy API key](https://developers.giphy.com), enables `/giphy` (deprecated as a CLI flag — use env/env-file) |

## Accounts

| Flag | Meaning |
|---|---|
| `-r`, `--open-registration` | Anyone can sign up on the login page. Without the flag, the admin panel decides (invite-only until changed there). With the flag, the setting is locked. |
| `--require-mfa` | Every account must set up two-factor authentication. Without the flag, the admin panel decides. With it, the setting is locked. |
| `-u`, `--create-user NAME` | Create an account, print a one-time [setup link](/admin/accounts/#setup-links) and exit |
| `--create-bot NAME` | Create a [bot account](/admin/bots/), print its bearer token once and exit |
| `--bot-channels LIST` | Comma-separated channel names for `--create-bot` (e.g. `deploys,alerts`) |
| `--make-admin NAME` | Make a user an admin and exit. The first account is one automatically. |
| `--make-owner NAME` | Make a user an instance owner (and admin) and exit. The first account is one automatically. |
| `--reset-mfa NAME` | Remove a user's two-factor methods (authenticator app, security keys, passkeys, backup codes) and exit |

The account commands work on the database given by `-d`/`--db`, also while the server is running.

## TLS

| Flag | Default | Meaning |
|---|---|---|
| `-s`, `--tls` | | HTTPS with a [self-signed certificate](/install/https/#self-signed), generated once and kept in `<data-dir>/tls` |
| `--cert`, `--key` | | HTTPS with [your own certificate](/install/https/#your-own-certificate) and key |
| `-l`, `--lets-encrypt` | | HTTPS with [Let's Encrypt](/install/https/#lets-encrypt), auto-renewed |
| `--le-domains` | | Domain(s) for Let's Encrypt, comma-separated |
| `--le-email` | | Contact email for the Let's Encrypt account (optional) |
| `--le-http` | `80` | Local port for the HTTP-01 challenge |
| `--le-tls` | `443` | Local port for the TLS-ALPN-01 challenge |
| `--le-staging` | | Use the Let's Encrypt staging CA for testing |

## Email (SMTP)

Startup defaults for [emailing setup/invite links](/admin/email/). Instance owners can configure or override all SMTP settings (including the password) directly in *Admin → Settings*; on the command line, the SMTP password has no flag (set `HYTTE_SMTP_PASS` in env/env-file or enter it in the admin panel so it stays out of `ps`).

| Flag | Default | Meaning |
|---|---|---|
| `--smtp-host` | | SMTP server hostname |
| `--smtp-port` | `587` (`465` for `tls`) | SMTP server port |
| `--smtp-tls` | `starttls` | Transport encryption: `starttls`, `tls` (implicit), or `none` |
| `--smtp-user` | | Optional SMTP authentication username (password via `HYTTE_SMTP_PASS` or Admin UI) |
| `--smtp-from` | | Envelope and header `From` email address |
| `--smtp-from-name` | | Optional display name for the `From` header |
| `--smtp-enabled` | auto when host+from set | Enable emailing setup links at startup (until overridden in the admin panel) |

## OIDC / SSO

Optional OpenID Connect sign-in (Keycloak, Authentik, Pocket ID, Okta, etc.). Pass the client secret via `HYTTE_OIDC_CLIENT_SECRET` or Admin → Settings so it stays out of `ps`.

| Flag | Default | Meaning |
|---|---|---|
| `--oidc-enabled` | off | Enable OIDC/SSO login button |
| `--oidc-issuer` | | OIDC issuer URL (discovered via `.well-known/openid-configuration`) |
| `--oidc-client-id` | | OIDC client ID |
| `--oidc-scopes` | `openid profile email` | Requested scopes |
| `--oidc-button-label` | | Custom label for the SSO sign-in button |
| `--oidc-auto-register` | off | Automatically provision new hytte accounts on first SSO login |
| `--oidc-admin-claim` | | Token claim checked for admin promotion |
| `--oidc-admin-value` | | Claim value that grants admin role |
| `--oidc-trust-idp-mfa` | off | Trust the identity provider's MFA: SSO sign-ins skip locally enrolled 2FA and satisfy `require_mfa`. Applies only to sessions that signed in through SSO, never to a password or passkey login of an SSO-linked account. When off, SSO users with their own 2FA must still complete it. |
| `--allow-local-login` | off | Keep password and passkey login enabled alongside OIDC |

## Backups and metrics

See [Data and backups](/operations/backups/) for details.

| Flag | Default | Meaning |
|---|---|---|
| `--backup PATH` | | Create a hot `.tar.gz` backup archive and exit |
| `--restore PATH` | | Restore data directory from a `.tar.gz` backup archive and exit (use `--force` to overwrite) |
| `--backup-dir DIR` | | Enable automatic scheduled hot backups into `DIR` |
| `--backup-interval DUR` | `24h` | Interval between scheduled backups |
| `--backup-keep N` | `7` | Number of most recent scheduled backups to retain |
| `--metrics-bind ADDR` | | Optional bind address (e.g. `127.0.0.1:9100`) for Prometheus `/metrics` |

## Huddles (WebRTC STUN / TURN)

See [Audio & video huddles](/use/huddles/) for setup details.

| Flag | Default | Meaning |
|---|---|---|
| `--stun-urls` | `stun:stun.cloudflare.com:3478` | Comma-separated STUN URLs (`none` disables public STUN; omitted automatically when `--turn-enable` is set) |
| `--turn-url` | | External TURN server URL(s), comma-separated (e.g. `turn:turn.example.com:3478,turns:turn.example.com:5349`) |
| `--turn-secret` | `$HYTTE_TURN_SECRET` | Shared HMAC-SHA1 secret for time-limited TURN REST credentials (prefer env/env-file) |
| `--turn-user` | `$HYTTE_TURN_USER` | Static TURN username fallback (password via `HYTTE_TURN_PASS`) |
| `--turn-enable` | off | Start the built-in pure-Go STUN/TURN relay (UDP + TCP) |
| `--turn-port` | `3478` | Embedded TURN listen port (UDP + TCP) |
| `--turn-public-ip` | resolved `--domain` | Public IP advertised by the embedded TURN relay |
| `--turn-realm` | `--domain` or `hytte` | Embedded TURN realm |
| `--turn-min-port` | | Optional UDP relay port range minimum (e.g. `49152`) |
| `--turn-max-port` | | Optional UDP relay port range maximum (e.g. `49252`) |

## Misc

| Flag | Default | Meaning |
|---|---|---|
| `--env-file` | `~/.config/hytte/env` | Env file to load (or `$XDG_CONFIG_HOME/hytte/env`; env: `HYTTE_ENV_FILE`). Pass `""` to disable. Must be mode `0600` owned by the current user on Unix. |
| `--allow-insecure-env` | off | Override the Unix `0600`/owner check on the env file (not recommended) |
| `--no-env-file` | off | Load no env file at all, not even the default one. At startup hytte logs which env file it loaded and every access-related setting it took from it (tunnel, bind, registration, MFA, proxy trust, SSO, TURN, data paths). |
| `--update` | | Verify Ed25519 signature and update hytte to the latest release in place and exit |
| `-v`, `--version` | | Print the version and exit |
| `-h`, `--help` | | Show the help |

## Environment

Every server, chat, account and TLS option can also be set via environment variables, or saved in an env file so you don't have to repeat flags and tokens on every start.

### Env file (`~/.config/hytte/env`)

On startup, hytte automatically loads `$XDG_CONFIG_HOME/hytte/env` if `XDG_CONFIG_HOME` is set, otherwise `~/.config/hytte/env`. If the file doesn't exist (or isn't readable, e.g. under systemd `ProtectHome=yes`), it is silently skipped.

- Use `--env-file /path/to/env` or `HYTTE_ENV_FILE=/path/to/env` to load a different file (fails if the file is missing).
- Use `--env-file ""` or `HYTTE_ENV_FILE=""` to disable env file loading.
- On Unix, the env file **must not** be readable or writable by group/others (`chmod 600 ~/.config/hytte/env`) and must be owned by the user running hytte, or startup fails closed (pass `--allow-insecure-env` only if required by your environment).
- Standard `KEY=VALUE` syntax: blank lines and `#` comments are ignored, optional `export ` prefixes and single/double quotes are supported, and booleans accept `true`/`false`, `1`/`0`, `yes`/`no`, `on`/`off`.

**Precedence** (highest to lowest): **CLI flags** > **process environment** > **env file** > **defaults**.

A full commented template is available in [`examples/env.template`](https://github.com/hytte-chat/hytte/blob/main/examples/env.template). Example `~/.config/hytte/env`:

```sh
HYTTE_BIND=127.0.0.1
HYTTE_DOMAIN=chat.example.com
HYTTE_TUNNEL_TOKEN=eyJh…
GIPHY_API_KEY=your-giphy-key
HYTTE_PERSIST_IMAGES=true
```

### Variables

| Variable | Same as | Notes |
|---|---|---|
| `HYTTE_PORT` | `-p`, `--port` | |
| `HYTTE_BIND` | `-b`, `--bind` | |
| `HYTTE_DATA_DIR` | `-d`, `--data-dir` | |
| `HYTTE_DB` | `--db` | |
| `HYTTE_MAX_UPLOAD` | `--max-upload` | Bytes (hard ceiling 250 MiB) |
| `HYTTE_DOMAIN` | `--domain` | |
| `HYTTE_TUNNEL` | `-t`, `--tunnel` | Boolean |
| `HYTTE_TUNNEL_TOKEN` | `--tunnel-token` | Prefer env/file over the flag so it stays out of `ps` |
| `HYTTE_TRUST_PROXY` | `--trust-proxy` | Boolean |
| `HYTTE_TRUSTED_PROXIES` | `--trusted-proxies` | Comma-separated IPs/CIDRs |
| `HYTTE_PERSIST_IMAGES` | `-i`, `--persist-images` | Boolean |
| `HYTTE_GIPHY_KEY`, `GIPHY_API_KEY` | `-g`, `--giphy-key` | Both work; `HYTTE_GIPHY_KEY` wins within the same source |
| `HYTTE_OPEN_REGISTRATION` | `-r`, `--open-registration` | Boolean; setting it locks the admin panel setting |
| `HYTTE_REQUIRE_MFA` | `--require-mfa` | Boolean; setting it locks the admin panel setting |
| `HYTTE_TLS` | `-s`, `--tls` | Boolean |
| `HYTTE_CERT` | `--cert` | Requires `HYTTE_KEY` |
| `HYTTE_KEY` | `--key` | Requires `HYTTE_CERT` |
| `HYTTE_LETS_ENCRYPT` | `-l`, `--lets-encrypt` | Boolean; requires `HYTTE_LE_DOMAINS` |
| `HYTTE_LE_DOMAINS` | `--le-domains` | Comma-separated |
| `HYTTE_LE_EMAIL` | `--le-email` | |
| `HYTTE_LE_HTTP` | `--le-http` | |
| `HYTTE_LE_TLS` | `--le-tls` | |
| `HYTTE_LE_STAGING` | `--le-staging` | Boolean |
| `HYTTE_SMTP_HOST` | `--smtp-host` | Default until overridden in Admin → Settings |
| `HYTTE_SMTP_PORT` | `--smtp-port` | Default `587` (`465` when `HYTTE_SMTP_TLS=tls`) |
| `HYTTE_SMTP_TLS` | `--smtp-tls` | `starttls`, `tls`, or `none` |
| `HYTTE_SMTP_USER`, `HYTTE_SMTP_USERNAME` | `--smtp-user` | Optional SMTP auth username |
| `HYTTE_SMTP_PASS`, `HYTTE_SMTP_PASSWORD` | *(env or Admin UI)* | Default SMTP auth password (no CLI flag so it stays out of `ps`; overrideable in Admin → Settings) |
| `HYTTE_SMTP_FROM` | `--smtp-from` | Sender email address |
| `HYTTE_SMTP_FROM_NAME` | `--smtp-from-name` | Optional sender display name |
| `HYTTE_SMTP_ENABLED` | `--smtp-enabled` | Boolean; auto-enabled when host and From are set |
| `HYTTE_OIDC_*` | `--oidc-*` | OIDC/SSO startup defaults (`HYTTE_OIDC_CLIENT_SECRET` has no CLI flag) |
| `HYTTE_BACKUP_DIR` | `--backup-dir` | Scheduled hot backup directory |
| `HYTTE_BACKUP_INTERVAL` | `--backup-interval` | Duration (e.g. `24h`) |
| `HYTTE_BACKUP_KEEP` | `--backup-keep` | Retention count |
| `HYTTE_METRICS_BIND` | `--metrics-bind` | Optional internal bind address for `/metrics` |
| `HYTTE_STUN_URLS` | `--stun-urls` | Comma-separated STUN URLs (or `none`) |
| `HYTTE_TURN_URL` | `--turn-url` | External TURN URL(s) |
| `HYTTE_TURN_SECRET` | `--turn-secret` | Shared HMAC-SHA1 TURN REST secret |
| `HYTTE_TURN_USER`, `HYTTE_TURN_PASS` | `--turn-user` / *(env only)* | Static TURN credentials fallback |
| `HYTTE_TURN_ENABLE` | `--turn-enable` | Boolean; start embedded STUN/TURN relay |
| `HYTTE_TURN_PORT` | `--turn-port` | Default `3478` |
| `HYTTE_TURN_PUBLIC_IP` | `--turn-public-ip` | Public IP for embedded TURN relay |
| `HYTTE_TURN_REALM` | `--turn-realm` | Embedded TURN realm |
| `HYTTE_TURN_MIN_PORT`, `HYTTE_TURN_MAX_PORT` | `--turn-min-port`, `--turn-max-port` | Optional UDP relay port range |
| `HYTTE_ENV_FILE` | `--env-file` | Process environment only |

## Examples

```sh
hytte                                         # local, invite-only
hytte -u alice                                # add a user (prints a setup link)
hytte --make-admin alice
hytte -r                                      # open sign-up
hytte -t                                      # public URL via a quick tunnel
hytte -s -t                                   # self-signed HTTPS + tunnel
HYTTE_TUNNEL_TOKEN=… hytte --domain chat.example.com
hytte --cert server.crt --key server.key
hytte -p 443 -l --le-domains chat.example.com
```
