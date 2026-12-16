---
title: Your profile
description: Name, nickname, picture and the link preview setting.
---

*Your menu → Profile*:

![The profile dialog](../../../assets/screens/profile.png)

| Field | |
|---|---|
| **Picture** | PNG, JPEG, WebP or GIF. Crop it to a square in the browser. The server re-encodes it to 256 × 256 px and strips all metadata (EXIF, location). Without one, hytte shows your initials. |
| **Username** | Fixed. It's your login and your `@handle` for mentions. |
| **Full name** | Optional, e.g. *Ingrid Berg*. |
| **Nickname** | Optional, shown instead of the full name. |
| **Email** | Optional and **private** (visible only to you and server admins, never to other members). When [SMTP](/admin/email/) is enabled, saving or changing your email sends a 24-hour verification link; accounts set up via an invited setup link start verified automatically. |
| **Link previews** | *Create previews for links I send*. See [Link previews](/use/link-previews/#turning-it-off). |

hytte shows the nickname if there is one, otherwise the full name, otherwise the username. The `@username` appears next to it where it matters, because nicknames don't have to be unique.

Click anyone's name or avatar to see their profile, start a DM, or compare [safety numbers](/security/safety-numbers/).

:::note
Your name and picture are **visible to everyone on the server and aren't end-to-end encrypted**. Your optional email address stays private to you and server admins.
:::

Password, two-factor authentication and the recovery key are in the same menu. See [Signing in and two-factor](/security/sign-in/) and [Recovery key](/security/recovery-key/).
