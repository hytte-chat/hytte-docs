---
title: Recovery key
description: The one thing to keep safe, and how to get back in after a forgotten password.
---

Your password unlocks your encryption keys, and the server can't reset it for you without losing them. The **recovery key** is a second way to unlock them.

![The recovery key screen after registration](../../../assets/screens/recovery-key.png)

It's 52 letters and digits in groups of four (32 random bytes). A copy of your keys, encrypted with it, is stored on the server. The server never sees the recovery key itself.

## Save it

You're shown a recovery key right after creating your account: **Copy** or **Download** it, and keep it in a password manager or printed somewhere safe. *Skip for now* is allowed, but until you save one, a dot on your avatar and a mark in *Your menu → Recovery key* remind you.

*Your menu → Recovery key → Create recovery key* makes a new one at any time, for example if the old one leaked. The old one then stops working. hytte can't show an existing recovery key again, so if you've lost yours, create a new one.

## Forgot your password?

1. Ask an admin for a **setup link** (*Admin → Users → Setup link*, or `hytte -u` for new accounts). It works once and for 24 hours.
2. Open it. hytte asks for your **recovery key** and a new password.
3. With the recovery key, your keys are restored and everything stays as it was. Your contacts see no change.

**Without the recovery key**, leave the field empty. You get a password and **new keys**:

- Your contacts see a **"security key changed"** warning for you, and anyone who had [verified](/security/safety-numbers/) you needs to do it again.
- Messages are locked at first. When another member of a conversation is online, their browser shares the conversation's keys with your new key, and the history becomes readable again.
- Anything only your old key could open is gone for good. That includes conversations where no other member with the keys is left, and your notification keywords.

That's the price of an admin, or a server, not being able to read your messages.

:::tip
Two-factor authentication is a separate thing: if you lose your authenticator app or security key, use a [backup code](/security/sign-in/#backup-codes), or ask an admin to reset your two-factor methods. That doesn't touch your keys.
:::
