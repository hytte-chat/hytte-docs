---
title: Binary, script or go install
description: Install hytte as a single binary on Linux, macOS, Windows or FreeBSD.
---

hytte is one static binary with everything embedded: the web app, fonts, icons and a pure-Go SQLite. It needs no runtime dependencies. `cloudflared` is optional (see [Quick tunnels](/install/tunnels/)).

## Install script (Linux, macOS, FreeBSD)

```sh
curl -fsSL https://hyttechat.com/install.sh | sh
```

The script picks the right download for your OS and CPU (amd64, arm64, armv7), verifies the [cosign](https://docs.sigstore.dev/cosign/system_config/installation/) signature of `checksums.txt` pinned to hytte's release workflow, and checks the archive's SHA-256. It fails closed if `cosign` is not installed (pass `--skip-verify` or `HYTTE_SKIP_VERIFY=1` to bypass, not recommended). It installs to `/usr/local/bin` (with `sudo` if needed), or to `~/.local/bin` when neither root nor `sudo` is available.

| Variable | Meaning |
|---|---|
| `HYTTE_VERSION` | A release tag such as `v0.1.0` (default: the latest release) |
| `HYTTE_INSTALL_DIR` | Where to put the binary |
| `HYTTE_SKIP_VERIFY` | Set to `1` (or pass `--skip-verify`) to bypass cosign verification if `cosign` is unavailable |

Prefer to read it first? It's [short](https://github.com/hytte-chat/hytte/blob/main/install.sh):

```sh
curl -fsSLO https://hyttechat.com/install.sh
less install.sh && sh install.sh
```

## Download a release

Every [release](https://github.com/hytte-chat/hytte/releases) has archives for:

| OS | amd64 | arm64 | armv7 |
|---|---|---|---|
| Linux | ✓ | ✓ | ✓ |
| macOS | ✓ | ✓ | |
| Windows (`.zip`) | ✓ | ✓ | |
| FreeBSD | ✓ | ✓ | |

…plus `.deb` and `.rpm` packages ([Debian, RPM and systemd](/install/systemd/)), `checksums.txt` and its signature.

### Verify a download

```sh
sha256sum --ignore-missing -c checksums.txt
```

The checksums are signed with [cosign](https://docs.sigstore.dev/) keyless signing from the release workflow, so you can check that the file came from hytte's GitHub Actions:

```sh
cosign verify-blob \
  --bundle checksums.txt.sigstore.json \
  --certificate-identity-regexp '^https://github\.com/hytte-chat/hytte/\.github/workflows/release\.yml@refs/tags/v.+' \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  checksums.txt
```

## With Go

With [Go 1.26+](https://go.dev/dl/):

```sh
go install hyttechat.com/hytte@latest     # installs to $(go env GOPATH)/bin
go run hyttechat.com/hytte@latest -t      # or build and run in one go
```

## From source

```sh
git clone https://github.com/hytte-chat/hytte && cd hytte
go build -ldflags "-X main.version=$(git describe --tags)"
```

## Check it

```sh
hytte -v
hytte -h
```

Next: [HTTPS](/install/https/), a [tunnel](/install/tunnels/) or a [reverse proxy](/install/reverse-proxy/), because the browser needs a secure address. Then create the first account with `hytte -u NAME`.
