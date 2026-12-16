# Fluently

**La web, en tu idioma.** Traducción privada y local para Chromium: 59 idiomas,
OCR y PDF locales, sin cuentas y sin servidor de traducción.

[![Sitio web](https://img.shields.io/badge/Sitio_web-live-18181b)](https://yanxreal.github.io/Fluently/)
[![Release](https://img.shields.io/github/v/release/YanxReal/Fluently?label=release)](https://github.com/YanxReal/Fluently/releases/latest)
[![Chromium](https://img.shields.io/badge/Chromium-150%2B-4285F4?logo=googlechrome&logoColor=white)](https://github.com/YanxReal/Fluently/releases/latest)
[![Idiomas](https://img.shields.io/badge/Idiomas-59-18181b)](https://github.com/YanxReal/Fluently/releases/latest)
[![Privacidad](https://img.shields.io/badge/Privacidad-pol%C3%ADtica-16a34a)](https://yanxreal.github.io/Fluently/privacy/)
[![Sponsor](https://img.shields.io/badge/Sponsor-YanxReal-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/YanxReal)

> 🌐 **Idioma:** [English](README.md) | **Español**

Este es el repositorio público de distribución de Fluently. Aloja los builds
oficiales, la política de privacidad y la documentación para usuarios. El código
fuente se mantiene en un repositorio privado.

Fluently es un proyecto independiente y no está afiliado ni respaldado por
Mozilla, Firefox, Google, Microsoft o Internet Archive.

## Visión general

Fluently traduce páginas web, PDF y el texto de las imágenes **dentro de
Chromium**. La traducción se ejecuta en tu dispositivo con los modelos abiertos
de Mozilla. No hay cuenta de traducción, no se sube el texto de las páginas y no
hay ninguna API remota de inferencia.

| | |
|---|---|
| 🔒 **Local por diseño** | El texto se traduce en el navegador y nunca se envía a un servidor de traducción |
| 🌍 **59 idiomas** | 115 direcciones y 58 paquetes del catálogo de Mozilla |
| 🧠 **Bergamot WASM** | La misma familia de motor que usa Firefox, en un documento offscreen |
| 🪶 **Pivote por inglés** | Las combinaciones sin inglés usan inglés como puente, igual que Firefox |
| 🎛️ **Reglas por sitio** | Traducir siempre, no traducir un idioma o no ofrecer traducción en un sitio |
| 🎨 **Interfaz monocroma** | Tailwind CSS v4 + shadcn/ui, HTML semántico e interfaz en los 59 idiomas |
| 📦 **Sin conexión tras descargar** | Los paquetes se guardan en caché local y se verifican con SHA-256 |
| 🛟 **Modelos espejados** | CDN de Mozilla como fuente principal; Internet Archive como respaldo |

## Funciones

- **Traduce cualquier página en Chromium.** Chrome, Edge, Brave, Helium, Vivaldi
  y Opera usan el mismo build Manifest V3.
- **Inferencia local con WebAssembly.** Bergamot se ejecuta en un documento
  offscreen; el texto de la página nunca sale del navegador.
- **Traducción automática o con aviso.** Detecta el idioma de la página y muestra
  un aviso flotante, traduce automáticamente o permanece desactivada.
- **Idioma de origen editable.** Corrige una detección incorrecta desde el popup
  o el aviso flotante sin recargar.
- **Frames, Shadow DOM cerrado y atributos.** Traduce iframes del mismo origen y
  de otro, shadow roots cerrados, `title`, `alt`, `placeholder` y etiquetas ARIA.
- **Contenido dinámico.** Un `MutationObserver` encola menús, diálogos y texto
  añadido después de la primera pasada; la programación idle mantiene la página
  fluida.
- **Glosario local.** Protege nombres de producto y términos preferidos antes de
  traducir y los restaura después.
- **Descargas verificadas.** Checksums del archivo comprimido y descomprimido,
  cancelar/reintentar, reanudación por rangos con OPFS cuando está disponible y
  respaldo CDN de Mozilla + Internet Archive.
- **OCR local para imágenes.** Desactivado por defecto; actívalo en Ajustes
  después de aceptar el aviso de privacidad. Lee imágenes por tamaño, incluidas
  las que están fuera de pantalla, en carga diferida o en carruseles y modales
  ocultos cuando son accesibles, y coloca el texto traducido sobre la imagen
  original. Los 58 modelos OCR están incluidos.
- **Interfaz en todos los idiomas compatibles.** Los nombres muestran primero el
  nombre en inglés y el nativo entre paréntesis, ordenados alfabéticamente.
- **Permisos centrados en la privacidad.** Sin analíticas, cuentas, cookies ni
  código remoto.

## Capturas

| Popup | Ajustes |
|---|---|
| ![Popup de Fluently](docs/images/popup.es.png) | ![Ajustes de Fluently](docs/images/settings.es.png) |

## Descarga

Descarga el paquete más reciente para Chromium o Edge desde
[GitHub Releases](https://github.com/YanxReal/Fluently/releases/latest):

- `fluently-extension-<version>-chromium.zip`
- `fluently-extension-<version>-edge.zip`
- `SHA256SUMS.txt`

Verifica el ZIP con `shasum -a 256 -c SHA256SUMS.txt` antes de instalar. Las
fichas de Chrome Web Store y Microsoft Edge Add-ons están en preparación.
El ZIP de GitHub es un build desempaquetado para instalarlo manualmente en modo
desarrollador; no es un `.crx` firmado y no se actualiza automáticamente. Tras
la certificación, instalar desde la tienda permitirá actualizaciones automáticas.

### Instalar el build sin empaquetar

1. Descomprime el paquete.
2. Abre `chrome://extensions` o `edge://extensions`.
3. Activa el **Modo de desarrollador**.
4. Elige **Cargar descomprimida** y selecciona la carpeta descomprimida.

Requiere Chromium/Edge **150 o superior**.

## Privacidad

- El texto de la página se traduce localmente y **nunca se envía a un servidor de
  traducción**.
- El OCR está desactivado por defecto y solo se ejecuta cuando lo activas. Las
  imágenes se procesan localmente; las imágenes de otro origen se descargan sin
  cookies y solo desde destinos públicos.
- Las preferencias viven en `chrome.storage.local`; los paquetes de idioma se
  guardan en Cache Storage/OPFS y pueden borrarse desde Ajustes.
- Sin cuentas, analíticas, publicidad ni telemetría.

Lee la [Política de privacidad](https://yanxreal.github.io/Fluently/privacy/)
completa.

## Soporte

- **Incidencias:** https://github.com/YanxReal/Fluently/issues
- **Seguridad:** [Política de seguridad](SECURITY.md)
- **Cambios:** [CHANGELOG.md](CHANGELOG.md)
- **Términos:** https://yanxreal.github.io/Fluently/terms/
- **Email:** yanxstudio@icloud.com

## Apoya el proyecto

Fluently es independiente y no tiene anuncios, cuentas ni versión de pago. Si te
ahorra tiempo, puedes apoyar su desarrollo y el de las otras herramientas
publicadas por Yanx Studio mediante GitHub Sponsors.

[![Patrocina Fluently](https://img.shields.io/badge/Patrocina-Fluently-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/YanxReal)

Se aceptan aportaciones mensuales o donaciones únicas. El patrocinio ayuda a cubrir la
infraestructura de publicación, las pruebas y el tiempo de desarrollo. Nunca
desbloquea funciones ni cambia la política de privacidad.

¿Prefieres otra forma de ayudar? Marca el repositorio con una estrella, reporta
un fallo o revisa una traducción. Consulta la
[página de apoyo](https://yanxreal.github.io/Fluently/support/) o
[SPONSORS.es.md](SPONSORS.es.md) para más detalles.

## © Copyright

Fluently © 2026 Yanx Studio. **Todos los derechos reservados.**

Este repositorio distribuye los builds y la documentación oficiales. El código
fuente no está licenciado para su reutilización, modificación, redistribución ni
obras derivadas. Consulta [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md)
para los componentes de terceros.
