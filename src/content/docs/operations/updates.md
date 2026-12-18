---
title: Updates
description: How to upgrade hytte safely across binaries, packages and Docker.
---

hytte is a single binary with embedded web assets. Database migrations run automatically on startup inside a transaction, so upgrading is just replacing the binary (or image) and restarting.

**Back up your data directory first.** See [Data and backups](/operations/backups/).

## Built-in self-update (`--update`)

On startup, release builds check GitHub Releases in the background and log a notice if a newer version is available. To update the binary in place:

```sh
hytte --update
```

`hytte --update` downloads the latest release archive for your OS and architecture from GitHub Releases, verifies the embedded Ed25519 signature (`checksums.txt.sig`) over `checksums.txt`, checks the archive's SHA-256, replaces the running binary atomically, and prints the release notes. Run it with `sudo` if hytte is installed in `/usr/local/bin` or `/usr/bin`, then restart the service.

### Updating `hytte-tui` and `hytte-bot`

Both companion binaries use the same signed updater (`hyttechat.com/hytte/pkg/update`):

```sh
hytte-tui --update
hytte-bot --update     # or: hytte-bot update
```

`hytte-tui` also checks GitHub Releases in the background on release builds and prints a non-intrusive notice on exit when a newer version is available.

## Install script

Re-run the [install script](/install/binary/#install-script-linux-macos-freebsd) to fetch and verify the latest release, then restart hytte:

```sh
curl -fsSL https://hyttechat.com/install.sh | sh
```

## Debian / Ubuntu (`.deb`) and Fedora / RHEL (`.rpm`)

Download the new package from [Releases](https://github.com/hytte-chat/hytte/releases) and install it over the existing one:

```sh
# Debian / Ubuntu
sudo apt install ./hytte_<version>_linux_amd64.deb
sudo systemctl restart hytte

# Fedora / RHEL
sudo dnf upgrade ./hytte_<version>_linux_amd64.rpm
sudo systemctl restart hytte
```

Your `/etc/hytte/hytte.env` and `/var/lib/hytte` are preserved.

## Docker

Pull the new tag and recreate the container:

```sh
docker compose pull
docker compose up -d
```

Check the [changelog](https://github.com/hytte-chat/hytte/blob/main/CHANGELOG.md) before jumping across minor versions.

## `go install`

```sh
go install hyttechat.com/hytte@latest
```

## Check the running version

```sh
hytte -v
```

Browsers load the updated frontend automatically on reload (static asset URLs are cache-busted by version).

## Upgrading from pre-E2E-v2 development builds

If you ran an early development build from before key-based end-to-end encryption (schema versions 1–3), hytte cannot migrate plaintext or passphrase-encrypted messages automatically. On startup it moves the old database to `hytte.db.pre-e2e-v2` (and `uploads` to `uploads.pre-e2e-v2`) and initializes a fresh database.
