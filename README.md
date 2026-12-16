# Fluently

**The web, in your language.** Private, on-device translation for Chromium —
59 languages, local OCR and PDF, no accounts and no translation server.

[![Website](https://img.shields.io/badge/Website-live-18181b)](https://yanxreal.github.io/Fluently/)
[![Release](https://img.shields.io/github/v/release/YanxReal/Fluently?label=release)](https://github.com/YanxReal/Fluently/releases/latest)
[![Chromium](https://img.shields.io/badge/Chromium-150%2B-4285F4?logo=googlechrome&logoColor=white)](https://github.com/YanxReal/Fluently/releases/latest)
[![Languages](https://img.shields.io/badge/Languages-59-18181b)](https://github.com/YanxReal/Fluently/releases/latest)
[![Privacy](https://img.shields.io/badge/Privacy-policy-16a34a)](https://yanxreal.github.io/Fluently/privacy/)
[![Sponsor](https://img.shields.io/badge/Sponsor-YanxReal-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/YanxReal)

> 🌐 **Language:** **English** | [Español](README.es.md)

This is the public distribution repository for Fluently. It hosts the official
release builds, the privacy policy and the user-facing documentation. The source
code is maintained privately.

Fluently is an independent project and is not affiliated with or endorsed by
Mozilla, Firefox, Google, Microsoft or Internet Archive.

## Overview

Fluently translates web pages, PDFs and the words inside images **inside
Chromium**. Translation runs on your device using Mozilla's open translation
models. There is no translation account, no page-text upload and no remote
inference API.

| | |
|---|---|
| 🔒 **Local by design** | Page text is translated in the browser and never sent to a translation server |
| 🌍 **59 languages** | 115 directions and 58 language packs from Mozilla's catalog |
| 🧠 **Bergamot WASM** | The same engine family Firefox uses, running in an offscreen document |
| 🪶 **English pivot** | Non-English pairs use English as a bridge, just like Firefox |
| 🎛️ **Per-site rules** | Always translate, never translate a language, or never offer translation on a site |
| 🎨 **Monochrome UI** | Tailwind CSS v4 + shadcn/ui, semantic HTML and a UI in all 59 languages |
| 📦 **Offline after download** | Language packs are cached locally and verified with SHA-256 |
| 🛟 **Mirrored models** | Mozilla CDN primary; Internet Archive fallback |

## Features

- **Translate any page in Chromium.** Chrome, Edge, Brave, Helium, Vivaldi and
  Opera use the same Manifest V3 build.
- **Local WebAssembly inference.** Bergamot runs in an offscreen document; page
  text never leaves the browser.
- **Automatic or prompted translation.** Detect the page language and either
  show a floating prompt, translate automatically or stay off.
- **Editable source language.** Correct a wrong detection from the popup or the
  floating banner without reloading.
- **Frames, closed Shadow DOM and attributes.** Translate same-origin and
  cross-origin iframes, closed shadow roots, `title`, `alt`, `placeholder` and
  ARIA labels.
- **Dynamic content.** A `MutationObserver` queues menus, dialogs and text added
  after the first pass; idle scheduling keeps the page responsive.
- **Local glossary.** Protect product names and preferred terms before
  translation and restore them afterwards.
- **Verified downloads.** Compressed and decompressed checksums, cancel/retry,
  OPFS byte-range resume when available, and a Mozilla CDN + Internet Archive
  fallback.
- **Local OCR for images.** Off by default; enable it in Settings after accepting
  the privacy notice. It reads images by size, including offscreen, lazy and
  hidden carousel/modal images when reachable, then lays the translated text
  over the original. All 58 OCR language models are bundled.
- **UI in every supported language.** Language names show the English name first
  and the native name in parentheses, sorted alphabetically.
- **Privacy-first permissions.** No analytics, accounts, cookies or remote code.

## Screenshots

| Popup | Settings |
|---|---|
| ![Fluently popup](docs/images/popup.en.png) | ![Fluently settings](docs/images/settings.en.png) |

## Download

Download the latest Chromium or Edge package from
[GitHub Releases](https://github.com/YanxReal/Fluently/releases/latest):

- `fluently-extension-<version>-chromium.zip`
- `fluently-extension-<version>-edge.zip`
- `SHA256SUMS.txt`

Verify the ZIP with `shasum -a 256 -c SHA256SUMS.txt` before installing.
Chrome Web Store and Microsoft Edge Add-ons listings are being prepared.
The GitHub ZIP is an unpacked build for manual installation in Developer mode;
it is not a signed `.crx` and does not update automatically. Installing from the
store after certification will provide automatic updates.

### Install the unpacked build

1. Unzip the package.
2. Open `chrome://extensions` or `edge://extensions`.
3. Enable **Developer mode**.
4. Choose **Load unpacked** and select the unpacked folder.

Requires Chromium/Edge **150 or newer**.

## Privacy

- Page text is translated locally and **never sent to a translation server**.
- OCR is off by default and only runs when you enable it. Images are processed
  locally; cross-origin images are fetched without cookies and only from public
  destinations.
- Preferences live in `chrome.storage.local`; language packs are stored in Cache
  Storage/OPFS and can be deleted from Settings.
- No accounts, analytics, advertising or telemetry.

Read the full [Privacy Policy](https://yanxreal.github.io/Fluently/privacy/).

## Support

- **Issues:** https://github.com/YanxReal/Fluently/issues
- **Security:** [Security policy](SECURITY.md)
- **Changelog:** [CHANGELOG.md](CHANGELOG.md)
- **Terms:** https://yanxreal.github.io/Fluently/terms/
- **Email:** yanxstudio@icloud.com

## Support the project

Fluently is independent and has no ads, accounts or paid tier. If it saves you
time, you can support its development and the other tools published by Yanx
Studio through GitHub Sponsors.

[![Sponsor Fluently](https://img.shields.io/badge/Sponsor-Fluently-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/YanxReal)

Monthly and one-time contributions are welcome. Sponsorship helps cover release
infrastructure, testing and development time. It never unlocks features or
changes the privacy policy.

Prefer another way to help? Star the repository, report a bug or review a
translation. See the [support page](https://yanxreal.github.io/Fluently/support/)
or [SPONSORS.md](SPONSORS.md) for details.

## © Copyright

Fluently © 2026 Yanx Studio. **All rights reserved.**

This repository distributes the official builds and documentation. The source
code is not licensed for reuse, modification, redistribution or derivative
works. See [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) for third-party
components.
