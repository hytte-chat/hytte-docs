---
title: Messages
description: Writing, formatting, editing, reactions, quotes, forwards, voice messages, scheduled messages, files and GIFs.
---

## Writing

| Key | Does |
|---|---|
| <kbd>Enter</kbd> | Send |
| <kbd>Shift</kbd>+<kbd>Enter</kbd> | New line |
| <kbd>↑</kbd> in an empty composer | Edit your last message (<kbd>Esc</kbd> cancels) |
| <kbd>@</kbd> | Mention someone, with suggestions. See [Threads and mentions](/use/threads-mentions/). |
| <kbd>:</kbd> | Emoji by shortcode, e.g. `:coffee:` → ☕ |
| <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>K</kbd> | [Search](/use/search/) |

Messages support **Markdown**: `**bold**`, `*italic*`, `` `code` ``, links, lists, quotes, tables and fenced code blocks with syntax highlighting (` ```go `). Long code blocks fold behind **Show more**. Everything is rendered in your browser and sanitized, so a message can't run scripts.

## Message actions

Hover over a message (or long-press it on a phone):

- **Add reaction**: pick any emoji. Reactions are encrypted too. The server can count matching reactions but can't tell which emoji they are.
- **Reply in thread**: see [Threads](/use/threads-mentions/).
- **Quote reply**: see [Quotes and forwards](#quotes-and-forwards).
- **Forward** to another conversation.
- **Copy** the text.
- **Edit** or **Delete** your own messages. An edited message shows *(edited)*. Deleting the first message of a thread deletes its replies too, after you confirm.
- **Report to admins**: on other people's messages. See [Reports](/admin/panel/#reports).

## Quotes and forwards

**Quote reply** puts a message above your reply. Readers see the quoted message itself, loaded from the conversation, so a quote can't put words in someone's mouth. The excerpt your app embeds is only shown, marked as such, when the original was deleted. In conversations with **message retention** (messages deleted after a set time, in the conversation's `⋯` menu) no excerpt is embedded, so the quote can't outlive the original.

**Forward** sends a message to another conversation, with an optional comment. The text is encrypted again and files are decrypted and uploaded again under new keys, so the copy shares nothing with the original. The copy says who wrote the message, as stated by whoever forwarded it: the original signature can't be checked in another conversation. Mentions in a forward don't notify anyone again. Polls, messages from conversations with message retention, and messages whose sender couldn't be verified can't be forwarded.

## Voice messages

Click the **microphone** in the composer to record (up to 5 minutes), listen to it, then send it or throw it away. The recording is an encrypted attachment like any file (Opus, or AAC in Safari). Readers get a player with a waveform, seeking (also with the arrow keys), 1×, 1.5× and 2× speed and a download button. Nothing is downloaded until someone presses play. Push notifications say *🎤 Voice message*.

Your browser asks for microphone access the first time. Recording needs HTTPS (or `localhost`).

## Scheduled messages

The **clock** next to the send button schedules the message instead of sending it: *In 1 hour*, *Tomorrow 9:00*, *Monday 9:00* or a custom time, at most a year ahead. It works in threads too.

The message is encrypted and signed in your browser when you schedule it. The server keeps the ciphertext and posts it at that time, after checking that you can still post there; if you can't (you left, or the thread was deleted), it's marked as failed with the reason instead. **Scheduled** in the sidebar lists your scheduled messages: **Send now**, **Reschedule**, **Edit** and **Cancel**. A hint above the composer shows how many are waiting in the conversation.

If the conversation's key changes before the time (someone left), one of your open apps encrypts the message again for the new key; it goes out once that's done, with a *sent late* note if the time had already passed. Only messages signed by your own key are re-encrypted, so a server can't get your app to sign someone else's text. You can have up to 100 scheduled messages, 8 MiB in all. In conversations with message retention, files can't be scheduled further ahead than the retention period, because the upload would be deleted first.

The server sees which conversation a scheduled message is for, when it's due and how big it is. See [the security model](/security/model/#what-the-server-and-anyone-in-the-middle-sees).

## Files and images

Attach files with the paperclip, or paste an image straight into the composer. Your browser **encrypts every file** with its own random key before uploading. The server stores ciphertext with no name or type. The key, name, type and size travel inside the encrypted message.

Images show as a preview and open in a lightbox. Videos (MP4, WebM, MOV) and audio (MP3, M4A, AAC, Ogg/Opus, WAV, FLAC, WebM) get an inline player: nothing is downloaded until you press play, then the file is decrypted in your browser and played there, with a download button next to it. Formats your browser can't play, and all other files, download with their real name, decrypted in your browser. The size limit is 50 MiB unless the admin changed it (`--max-upload`).

Pasted images are embedded in the encrypted message itself (up to about 7 MB, attach bigger ones), unless the server runs with `--persist-images`. Then they're uploaded as encrypted files like attachments.

## GIFs

If the server has a [Giphy API key](/install/options/#chat), the composer hint shows `/giphy`:

```text
/giphy happy cabin
```

Your search term goes to the server, which asks Giphy. The GIF you get is sent encrypted like any other message. That means **the server and Giphy see the search term**, but not where you posted the result.

## Signatures and warnings

Every message is signed by its author's key. You might see:

- **🔒 Waiting for the key**: you don't have this conversation's key yet. A member who is online shares it automatically. See [How keys reach new members](/use/conversations/#how-keys-reach-new-members).
- **⚠ unverified** next to the name: the signature doesn't match the sender. The message may not come from who it says. Tell your admin.
- **⚠ This message can't be decrypted**: the message is damaged, or it was encrypted for keys you no longer have, e.g. after a password reset without the [recovery key](/security/recovery-key/).
