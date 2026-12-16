# Third-party notices

Fluently's original source code is © 2026 Yanx Studio. **All rights reserved.**
No license is granted for reuse, modification or redistribution. The following
third-party components keep their own licenses and attributions.

## Translation runtime and models

| Component | License | Notes |
|---|---|---|
| [Bergamot Translator](https://github.com/browsermt/bergamot-translator) | MPL-2.0 | WASM translation runtime bundled with the extension |
| [Mozilla Translations](https://github.com/mozilla/translations) | MPL-2.0 | Official model catalog and language coverage. Model files are downloaded at runtime; not bundled in the repository |

The model files are downloaded from Mozilla's CDN, with a fallback mirror on
[Internet Archive](https://archive.org/details/fluently-models-v2). Fluently is
not affiliated with or endorsed by Mozilla, Firefox, Google, Microsoft
or Internet Archive.

## Extension and UI

| Component | License | Use |
|---|---|---|
| [WXT](https://wxt.dev) | MIT | Browser extension framework |
| [React](https://react.dev) | MIT | Popup and settings UI |
| [React DOM](https://react.dev) | MIT | Browser UI rendering |
| [Tailwind CSS](https://tailwindcss.com) | MIT | Utility-first styling |
| [shadcn/ui](https://ui.shadcn.com) | MIT | UI component source |
| [Radix UI](https://www.radix-ui.com) | MIT | Accessible UI primitives |
| [Lucide](https://lucide.dev) | ISC | Icons |
| [tw-animate-css](https://github.com/Wombosvideo/tw-animate-css) | MIT | shadcn animation utilities |
| [fzstd](https://github.com/101arrowz/fzstd) | MIT | Zstandard decompression |
| [franc-min](https://github.com/wooorm/franc) | MIT | Local language detection fallback |
| [class-variance-authority](https://cva.style) | Apache-2.0 | shadcn/ui variant API |
| [cn](https://github.com/joemaddalone/cn) | MIT | Class-name helper used by shadcn/ui components |
| [PDF.js](https://github.com/mozilla/pdf.js) | Apache-2.0 | PDF text extraction and viewer |
| [Tesseract.js](https://github.com/naptha/tesseract.js) | Apache-2.0 | On-device OCR engine |
| [tesseract.js-core](https://github.com/naptha/tesseract.js-core) | Apache-2.0 | Packaged Tesseract WASM core used by the OCR worker |
| [Tesseract OCR](https://github.com/tesseract-ocr/tesseract) | Apache-2.0 | OCR engine compiled into tesseract.js-core |
| [Leptonica](http://www.leptonica.org/) | BSD-2-Clause | Image-processing dependency compiled into the Tesseract core |
| [tessdata / `@tesseract.js-data`](https://github.com/naptha/tessdata) | MIT (npm wrapper); Apache-2.0 (traineddata) | OCR language data; all 58 models are bundled |

## OCR language data

The OCR module uses the `4.0.0_best_int` LSTM profile from
`@tesseract.js-data` (package version `1.0.0`). The npm wrapper declares MIT;
the bundled `traineddata` files are derived from the Tesseract `tessdata_best`
models, which are licensed under Apache-2.0. Fluently bundles all 58
uncompressed `traineddata` files (about 178 MB installed) with the extension;
OCR downloads no models at runtime. The packaged set is fixed at build time and
verified with pinned sizes and SHA-256. Upstream Tesseract and Leptonica notices
are included in the packaged notice bundle.

## Source code availability

Fluently redistributes the following components unmodified from pinned npm
packages. Their source code is available from their upstream projects:

- [Bergamot Translator](https://github.com/browsermt/bergamot-translator) —
  bundled from `@browsermt/bergamot-translator` 0.4.9; the runtime reports
  `BERGAMOT_VERSION_FULL = "v0.4.5+4917c11"`.
- [Mozilla Translations](https://github.com/mozilla/translations) — model catalog
  and language coverage; model files are downloaded at runtime and keep their
  MPL-2.0 license.
- [Liberation fonts](https://github.com/liberationfonts/liberation-fonts) —
  bundled unmodified from `pdfjs-dist` 6.5.438.

Contact yanxstudio@icloud.com if you need help locating the corresponding source
for an MPL-2.0 or GPL-2.0 component included in a release.

## PDF.js bundled components

PDF.js also bundles additional components with their own license files under
`pdfjs/` in the extension package: OpenJPEG (BSD-2-Clause), PDF.js JBIG2
(Apache-2.0), PDFium JBIG2 and Foxit standard fonts (BSD-3-Clause), QuickJS and
qcms (MIT), Liberation fonts (GPL-2.0 with font exception), Adobe CMaps (Adobe
CMap license) and ICC profiles (CC0 1.0).

## Assets

The bundled application icon and logo are original Fluently artwork. Full
license texts and notices for the bundled components are included in the
extension package as `THIRD_PARTY_NOTICES.txt` and are linked from the in-app
Licenses page. The Firefox name, Mozilla Translations and Mozilla marks belong
to the Mozilla Foundation. All other product names and trademarks belong to
their respective owners.
