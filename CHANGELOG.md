# Changelog

## 1.0.0 — 2026-12-13

First stable release.

### Translation

- Local page translation in 59 languages, with direct pairs and English pivot
  pairs from Mozilla's translation catalog.
- Automatic, prompted and off detection modes, with per-language and per-site
  rules.
- Iframes, open and closed Shadow DOM, dynamic content and accessible
  attributes.
- Editable source language, restore-original action and a local glossary.
- Verified language-pack downloads with cancel, retry and resumable OPFS
  transfers.

### PDF and images

- Built-in PDF reader with text extraction, password support, progress,
  cancellation and translation in 59 languages.
- Local OCR for images, disabled by default and bundled with all 58 language
  models.
- OCR overlays use a closed Shadow DOM and never expose recognized text to the
  page.

### Privacy and security

- One-time privacy notice in the popup before any page content is read.
- Page text, PDF text, image text and translations stay on the device.
- No accounts, analytics, advertising, telemetry or remote code.
- Model downloads are verified with compressed and decompressed SHA-256.
- Cross-origin OCR fetches omit cookies, block private destinations and
  revalidate redirects.

### Interface

- Monochrome Tailwind CSS v4 + shadcn/ui interface in 59 languages, including
  RTL and CJK.
- Responsive popup and Settings, accessible focus states, persistent notices and
  keyboard-friendly menus.
- Localized licenses and privacy policy.

### Build

- Chromium 150 or newer (Chrome, Edge, Brave, Helium, Vivaldi and Opera).
- Manifest V3 build with Chrome and Edge packages.
- TypeScript, i18n parity, unit tests, headless smoke tests and axe checks in CI.
