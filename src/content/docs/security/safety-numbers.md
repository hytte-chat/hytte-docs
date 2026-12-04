---
title: Safety numbers
description: Verify that you're talking to the right people, and what a "security key changed" warning means.
---

The server tells your browser everyone's public keys. A **safety number** lets you check that it told the truth, so the keys really belong to the person and not to someone the server slipped in.

![The safety number with another person](../../../assets/screens/safety-number.png)

## Compare

Open the safety number with someone:

- in a 1:1 DM: **⋯ → Safety number**;
- from their profile: click their name or avatar;
- from a conversation's **Members** list: **verify** next to their name.

You both see the **same 60 digits** (12 groups of 5). Compare them in person, on a video call, or over another channel you trust. If they match, click **Mark as verified**: your conversations with that person are encrypted for the right keys, and nobody, not even the server, can read along.

"Verified" is stored on your device, and only you see it. Verified people get a check mark in member lists. Undo it with **Mark as not verified**.

## "Security key changed"

hytte remembers everyone's keys the first time it sees them ("trust on first use"). If someone's key changes later, you see a warning: a toast, a badge in your DM with them, and a note on their profile and in member lists. A verified mark is removed.

A key change usually has an ordinary cause: they [reset their account without the recovery key](/security/recovery-key/#forgot-your-password). It could also mean that someone is impersonating them with the server's help. **Ask them** through another channel, and compare the safety number again.

## How the number is made

Each person's half is 30 digits: an iterated SHA-512 (5,200 rounds) over their username and both of their public keys (X25519 and Ed25519). The two halves are put in alphabetical order of the usernames, so both sides see the same 60 digits. The construction follows Signal's. [More about the keys](/security/encryption/).
