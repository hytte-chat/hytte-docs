---
title: Messages
description: Writing, formatting, editing, reactions, files and GIFs.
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
- **Copy** the text.
- **Edit** or **Delete** your own messages. An edited message shows *(edited)*. Deleting the first message of a thread deletes its replies too, after you confirm.
- **Report to admins**: on other people's messages. See [Reports](/admin/panel/#reports).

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
