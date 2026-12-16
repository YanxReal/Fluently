# Security Policy

Fluently translates pages locally. Page text is processed in the browser and is
not sent to a translation server.

## Supported versions

| Version | Supported |
|---|---|
| Latest tagged release | ✅ |
| Older releases | ❌ |

## Reporting a vulnerability

Please **do not** open a public issue for a security problem.

Use GitHub's private reporting flow:

**Security → Report a vulnerability**
https://github.com/YanxReal/Fluently/security/advisories/new

If GitHub's private reporting flow is unavailable, email
yanxstudio@icloud.com.

Include:

- affected version;
- browser and OS;
- steps to reproduce;
- impact and a suggested fix if available;
- whether the issue involves the content script, background worker, offscreen
  WASM runtime, model downloads, permissions or the build.

You should receive an acknowledgement within a few days. Please allow time for a
fix before public disclosure.

## Security model

- **Explicit consent first.** No page content is read until the user accepts the
  privacy notice shown once in the popup. Automatic detection, translation,
  context menus, PDF text processing and OCR are gated by a versioned consent
  record in `chrome.storage.local`. There is no settings toggle to withdraw it;
  clearing extension data or uninstalling resets the record and stops every
  content feature.
- **Local translation.** The Bergamot WASM runtime runs in an offscreen document
  inside the extension. Page text never leaves the browser.
- **Local OCR (opt-in).** The Tesseract.js worker and LSTM core run in the same
  offscreen document only after the user accepts consent and enables OCR. When a
  page is translated, it selects images by size (visible, offscreen, lazy and
  non-decorative hidden carousel/modal images), bounds and rasterizes them, and
  processes them locally. They are never uploaded, logged or persisted. OCR
  results live only in the closed page overlay until it is removed.
- **Model storage.** `unlimitedStorage` and `navigator.storage.persist()` protect
  multi-GB model packs from quota eviction; they still count toward disk usage
  and can be deleted from Settings. OCR models use Cache Storage
  `fluently-ocr-models-v1` and the Tesseract.js IndexedDB cache.
- **No accounts, analytics or remote translation/OCR API.** Preferences use
  `chrome.storage.local`; models use Cache Storage and IndexedDB.
- **Model downloads.** Translation models use Mozilla's Firefox CDN, with an
  Internet Archive fallback. Every file is checked with the expected compressed
  size, SHA-256 of the compressed file, decompressed size and SHA-256 of the
  decompressed file before it is cached. The 58 OCR `traineddata` files and the
  Tesseract.js runtime are packaged with the extension; OCR downloads no code
  and no models at runtime.
- **OCR input boundary.** Supported formats are PNG, JPEG, WebP, GIF, BMP, AVIF,
  ICO and SVG; they are rasterized locally and capped by dimensions, pixels and
  encoded bytes. A tainted canvas is never read. The background re-fetches the
  original URL only after a consent check and a content-script sender check, and
  only for public HTTP(S) destinations on ports 80/443. Loopback, private,
  link-local, multicast, documentation, metadata and local host names are
  blocked; redirects are followed manually (maximum three hops) and every hop
  and the final URL are revalidated. Cookies are not sent
  (`credentials: 'omit'`), so a page cannot use the extension as an
  authenticated proxy. Host names that resolve to private addresses through
  hostile DNS remain a residual risk because Chromium does not expose DNS
  resolution to extensions; it is bounded by the byte sniffing, size limit,
  closed OCR overlay and opt-in OCR. The OCR overlay uses a closed Shadow DOM.
- **Firefox User-Agent rule.** A narrow `declarativeNetRequest` dynamic rule adds
  a Firefox User-Agent only for model downloads initiated by the extension from
  `firefox-settings-attachments.cdn.mozilla.net`, because the CDN rejects
  Chromium's User-Agent. Page-initiated requests to that host are not modified.
- **No remote code.** The JavaScript and WASM runtimes (Bergamot and
  Tesseract.js) are packaged with the extension. Only translation model weights
  are downloaded at runtime; OCR language data is bundled with the extension.
- **Content script boundary.** The content script only reads and replaces text
  nodes after consent, when the user requests translation, or captures images
  after the user enables OCR. It does not read passwords, cookies, form values
  or `contenteditable` regions before consent.
- **Permissions.** `<all_urls>` is used to translate the page the user chooses,
  read public images for local OCR and reach the Internet Archive model mirror;
  `https://firefox-settings-attachments.cdn.mozilla.net/*` downloads translation
  models from Mozilla's CDN; `offscreen` runs the WASM runtimes; `storage` keeps
  preferences and the consent record; `contextMenus` adds page actions after
  consent; `scripting` injects the content script on demand when a page or frame
  is not already running it; `unlimitedStorage` protects model caches;
  `webNavigation` enumerates frames for iframe translation; `declarativeNetRequest`
  applies the narrow Firefox User-Agent rule to extension-initiated model
  downloads only. OCR adds no new permissions.

## Out of scope

- Vulnerabilities in Chromium, the browser vendor or the operating system.
- Translation quality or model accuracy.
- Malicious pages that attack the browser outside the extension boundary.
- Third-party model files after their SHA-256 checksum has been verified.

## Política de seguridad (ES)

Fluently traduce en el dispositivo y no envía el texto de las páginas a ningún
servidor. Para reportar una vulnerabilidad, usa **Security → Report a
vulnerability** en GitHub; no abras un issue público. Incluye versión, navegador,
sistema operativo, pasos para reproducir e impacto. Los modelos se verifican por
tamaño y SHA-256 antes de usarse, y la regla de User-Agent de Firefox solo se
aplica al CDN de modelos de Mozilla. El OCR está desactivado por defecto y es local: las imágenes
no salen del navegador, no se registran y se acotan antes de pasarlas al worker
empaquetado de Tesseract.js. Hasta aceptar el aviso de privacidad no se lee
contenido de páginas. La descarga cross-origin del OCR no envía cookies, solo
admite destinos públicos, bloquea direcciones privadas y revalida cada
redirección. Si no puedes usar el canal privado de GitHub, escribe a
yanxstudio@icloud.com. Los modelos de OCR van empaquetados con la extensión;
solo se descargan los pesos de traducción.
