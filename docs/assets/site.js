(function () {
  'use strict';

  var STORAGE_KEY = 'fluently-lang';
  var LANGS = ['en', 'es'];

  var common = {
    en: {
      'meta.title': 'Fluently — Private, on-device translation for Chromium',
      'meta.description':
        'Translate pages, PDFs and images in 59 languages without sending page text to a server. Local Bergamot WASM, a PDF reader and local OCR for Chrome, Edge, Brave and other Chromium browsers.',
      'nav.skip': 'Skip to content',
      'nav.features': 'Features',
      'nav.screenshots': 'Screenshots',
      'nav.privacy': 'Privacy',
      'nav.support': 'Support',
      'nav.github': 'GitHub',
      'nav.download': 'Download',
      'nav.downloadChrome': 'Download for Chromium',
      'nav.menu': 'Menu',
      'nav.language': 'Language',
      'footer.product': 'Product',
      'footer.download': 'Download',
      'footer.releases': 'Releases',
      'footer.changelog': 'Changelog',
      'footer.features': 'Features',
      'footer.resources': 'Resources',
      'footer.privacy': 'Privacy',
      'footer.support': 'Support',
      'footer.terms': 'Terms',
      'footer.security': 'Security',
      'footer.notices': 'Third-party notices',
      'footer.community': 'Community',
      'footer.github': 'GitHub',
      'footer.issues': 'Issues',
      'footer.sponsors': 'Sponsors',
      'footer.email': 'Email',
      'footer.tagline':
        'Private, on-device translation for Chromium. 59 languages, local OCR and PDF.',
      'footer.rights': '© 2026 Yanx Studio. All rights reserved.',
      'footer.back': 'Back to top'
    },
    es: {
      'meta.title': 'Fluently — Traducción privada y local para Chromium',
      'meta.description':
        'Traduce páginas, PDF e imágenes en 59 idiomas sin enviar el texto a un servidor. Bergamot WASM local, lector de PDF y OCR local para Chrome, Edge, Brave y otros navegadores Chromium.',
      'nav.skip': 'Saltar al contenido',
      'nav.features': 'Funciones',
      'nav.screenshots': 'Capturas',
      'nav.privacy': 'Privacidad',
      'nav.support': 'Apoyo',
      'nav.github': 'GitHub',
      'nav.download': 'Descargar',
      'nav.downloadChrome': 'Descargar para Chromium',
      'nav.menu': 'Menú',
      'nav.language': 'Idioma',
      'footer.product': 'Producto',
      'footer.download': 'Descargar',
      'footer.releases': 'Versiones',
      'footer.changelog': 'Cambios',
      'footer.features': 'Funciones',
      'footer.resources': 'Recursos',
      'footer.privacy': 'Privacidad',
      'footer.support': 'Apoyo',
      'footer.terms': 'Términos',
      'footer.security': 'Seguridad',
      'footer.notices': 'Avisos de terceros',
      'footer.community': 'Comunidad',
      'footer.github': 'GitHub',
      'footer.issues': 'Incidencias',
      'footer.sponsors': 'Patrocinadores',
      'footer.email': 'Email',
      'footer.tagline':
        'Traducción privada y local para Chromium. 59 idiomas, OCR y PDF locales.',
      'footer.rights': '© 2026 Yanx Studio. Todos los derechos reservados.',
      'footer.back': 'Volver arriba'
    }
  };

  var page = window.FLUENTLY_PAGE_I18N || { en: {}, es: {} };
  var dictionary = {
    en: Object.assign({}, common.en, page.en || {}),
    es: Object.assign({}, common.es, page.es || {})
  };

  function readStored() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      return null;
    }
  }

  function store(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* Storage can be disabled; the page still switches for this load. */
    }
  }

  function detect() {
    var query = new URLSearchParams(window.location.search).get('lang');
    if (LANGS.indexOf(query) !== -1) return query;

    var stored = readStored();
    if (LANGS.indexOf(stored) !== -1) return stored;

    return (navigator.language || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  }

  function apply(lang) {
    if (LANGS.indexOf(lang) === -1) lang = 'en';
    var strings = dictionary[lang] || dictionary.en;

    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      var key = element.getAttribute('data-i18n');
      if (strings[key] != null) element.textContent = strings[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (element) {
      var key = element.getAttribute('data-i18n-html');
      if (strings[key] != null) element.innerHTML = strings[key];
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (element) {
      element.getAttribute('data-i18n-attr').split(',').forEach(function (pair) {
        var parts = pair.split(':');
        var attribute = (parts[0] || '').trim();
        var key = (parts[1] || '').trim();
        if (attribute && key && strings[key] != null) {
          element.setAttribute(attribute, strings[key]);
        }
      });
    });

    document.querySelectorAll('[data-lang-block]').forEach(function (block) {
      block.hidden = block.getAttribute('data-lang-block') !== lang;
    });

    document.querySelectorAll('[data-lang-select]').forEach(function (button) {
      var active = button.getAttribute('data-lang-select') === lang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    store(lang);
  }

  function init() {
    apply(detect());

    document.querySelectorAll('[data-lang-select]').forEach(function (button) {
      button.addEventListener('click', function () {
        apply(button.getAttribute('data-lang-select'));
      });
    });

    document.querySelectorAll('.mobile-menu-panel a').forEach(function (link) {
      link.addEventListener('click', function () {
        var menu = link.closest('details');
        if (menu) menu.open = false;
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
