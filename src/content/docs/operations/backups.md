---
title: Data and backups
description: What hytte stores on disk, and how to back up and restore it safely.
---

Everything hytte stores lives in a single data directory (`-d` / `--data-dir`, default `.hytte`, or `/var/lib/hytte` with the `.deb`/`.rpm` package, or `/data` in Docker).

## Directory layout

| Path | Contents |
|---|---|
| `hytte.db` | SQLite database (WAL mode): accounts, public and wrapped keys, sessions, channels, encrypted messages and reactions, settings, VAPID push keys and audit log. You can move it elsewhere with `--db`. |
| `uploads/` | Encrypted file attachments, stored under random hex names. |
| `avatars/` | Resized profile pictures (256×256, EXIF stripped). |
| `emoji/` | Custom server emoji images (PNG, WebP, or GIF). |
| `brand/` | Custom workspace logo when configured in Admin → Settings. |
| `tls/` | Self-signed certificate when using `--tls`, and `tls/letsencrypt/` when using `--lets-encrypt`. |
| `known_hosts` | SSH host keys for the built-in `localhost.run` fallback tunnel. |

Because messages, reactions and files are end-to-end encrypted, a backup of this directory contains only ciphertext plus [metadata](/security/model/#what-the-server-and-anyone-in-the-middle-sees). Still, store backups with sensible permissions: the database holds password-wrapped keys, sessions, VAPID/TLS keys and any SMTP credentials saved in the admin panel.

## Backing up

SQLite runs in **WAL mode** (`hytte.db-wal` and `hytte.db-shm` sit next to `hytte.db` while hytte is running). Don't copy `hytte.db` on its own while hytte is live without a proper SQLite backup, or you can end up with a half-flushed database.

### Option 1: Built-in hot backup (recommended, zero downtime)

hytte includes a pure-Go online backup command (`VACUUM INTO`) that snapshots the live database together with `uploads/`, `avatars/`, `emoji/`, and `brand/` into a single `.tar.gz` archive (mode `0600`) with a SHA-256 `manifest.json` — while the server stays online:

```sh
# One-shot backup while hytte is running
hytte -d /var/lib/hytte --backup /var/backups/hytte-$(date +%F).tar.gz
```

Or enable **automatic scheduled backups** directly inside hytte:

```sh
hytte -d /var/lib/hytte \
  --backup-dir /var/backups/hytte \
  --backup-interval 24h \
  --backup-keep 7
```

### Option 2: Admin UI (**Admin → Backups**, owner-only)

Instance owners can manage backups directly from the web UI under **Admin → Backups** (protected by CSRF, password step-up, and audit logging):

- **Download live backup (`.tar.gz`):** Creates a crash-consistent hot snapshot on demand and downloads it straight to your browser.
- **Saved snapshots:** When `--backup-dir` is configured, view existing snapshots, save a new snapshot immediately, download, delete, or restore any saved archive.

### Option 3: Stop, copy, start

```sh
sudo systemctl stop hytte
tar -czf hytte-backup-$(date +%F).tar.gz -C /var/lib hytte
sudo systemctl start hytte
```

## Restoring

### From the Admin UI (zero manual restart)

Under **Admin → Backups** (owner-only), you can upload a `.tar.gz` backup archive or select an existing archive from `--backup-dir`, type `RESTORE`, and enter your password:

1. hytte extracts the archive to a temporary staging directory and verifies every tar path, `manifest.json`, schema compatibility, SHA-256 checksum, and SQLite `PRAGMA integrity_check` **before** touching live state. Corrupt or incompatible archives are rejected cleanly with no disruption.
2. Once verified, hytte gracefully shuts down listeners and WebSockets, closes SQLite, atomically swaps the restored files into place, and reloads in-process (preserving any active `--tunnel`).
3. Connected browsers automatically detect the reload and redirect to `/auth/login`.

### From the command line

Stop hytte, then restore from a built-in backup archive (hytte verifies the SHA-256 manifest, checks SQLite integrity, and clears stale `-wal`/`-shm` files automatically). As a guard against corrupt or malicious archives, extraction stops if an archive would expand to more than 4 GiB or 50× its own size, whichever is larger:

```sh
sudo systemctl stop hytte
hytte -d /var/lib/hytte --restore /var/backups/hytte-2026-12-17.tar.gz --force
sudo systemctl start hytte
```

Ensure ownership matches the user hytte runs as (for example, `chown -R hytte:hytte /var/lib/hytte` for the system package, or UID `65532` for Docker).

## Health checks and Prometheus metrics

- **`GET /healthz`**: Lightweight unauthenticated JSON probe (`{"status":"ok"}`) checking database reachability — suitable for Docker `HEALTHCHECK`, systemd watchdogs, Kubernetes probes and uptime monitors.
- **`--metrics-bind`** (env: `HYTTE_METRICS_BIND`, e.g. `127.0.0.1:9090`): Starts an optional internal HTTP server exposing Prometheus metrics at `/metrics` (active WebSocket connections, active users, active huddles & huddle participants, messages/uploads counters, DB/upload disk usage, Go runtime stats) without ever exposing metrics on your public chat port.
