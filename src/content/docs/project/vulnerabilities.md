---
title: Reporting a vulnerability
description: How to report security issues privately, what's in scope and what versions are supported.
---

If you find a security issue in hytte, please report it **privately** through GitHub:

**[Report a vulnerability on GitHub](https://github.com/hytte-chat/hytte/security/advisories/new)** (*Security* tab → *Report a vulnerability*).

Please **don't open a public issue** for a security bug.

## What to include

- What you found and the impact you see.
- Steps to reproduce it (a proof of concept or test case helps).
- The version of hytte (`hytte -v`) and, if relevant, the browser and OS.

You'll get an answer within a week. Fixes for confirmed issues are released as soon as they are ready, and you'll be credited in the advisory unless you'd rather not be.

## In scope

- Anything that lets someone read or forge messages, files or reactions without the keys.
- Bypassing authentication, two-factor authentication, CSRF checks or admin authorization.
- Accessing channels, files, avatars or data you aren't authorized to see.
- Running script in another user's browser (XSS, CSP bypasses).
- SSRF or proxy abuse in the link-preview fetcher or media proxy.

Before reporting something about the browser threat model, check the [Security model](/security/model/#limits-stated-honestly): the fact that a malicious server can serve modified JavaScript is an inherent property of web apps and is documented there.

## Supported versions

Only the **latest release** receives security fixes. Before 1.0 there are no maintenance branches — please [update](/operations/updates/) to the latest version.
