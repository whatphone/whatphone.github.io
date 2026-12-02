// Footer Component — Universal Multi-Language
const Footer = (() => {
  // ── Translation Dictionary ──────────────────────────────
  const translations = {
    en: {
      tagline: 'Instant mobile device identification. Know your phone, know your specs.',
      badgeFree: 'Free Forever',
      badgePrivacy: '🔒 No Data Stored',
      badgeSpeed: '⚡ Instant Results',
      detection: 'Detection',
      detectMyPhone: 'Detect My Phone',
      viewFullSpecs: 'View Full Specs',
      compareDevices: 'Compare Devices',
      advancedInfo: 'Advanced Info',
      information: 'Information',
      features: 'Features',
      howItWorks: 'How It Works',
      faq: 'FAQ',
      compatibility: 'Compatibility',
      guides: 'Guides',
      legal: 'Legal',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      cookies: 'Cookies Policy',
      sitemap: 'Sitemap',
      copyright: 'All rights reserved.',
      privacyNote: 'Detection uses browser APIs only. No personal data is transmitted or stored.',
      // Cookie consent
      cookieTitle: 'We Value Your Privacy',
      cookieDesc: 'We use cookies to keep this site free. Some are essential, others help us improve your experience and show relevant ads (Google AdSense). You can choose which to accept.',
      cookieAcceptAll: 'Accept All',
      cookieRejectAll: 'Reject Non-Essential',
      cookieManage: 'Manage Preferences',
      cookieSavePrefs: 'Save Preferences',
      cookieEssential: 'Essential',
      cookieEssentialDesc: 'Required for the site to function. Always active.',
      cookieAnalytics: 'Analytics',
      cookieAnalyticsDesc: 'Help us understand how visitors use the site (e.g. Google Analytics).',
      cookieAds: 'Advertising',
      cookieAdsDesc: 'Used to show relevant ads via Google AdSense and partners.',
      cookieLearnMore: 'Learn more in our Cookie Policy',
      cookieSettingsTitle: 'Cookie Preferences',
      cookieSettingsDesc: 'Choose which cookies you allow. Essential cookies cannot be disabled.',
      cookieBtnAccept: 'Accept',
      cookieBtnReject: 'Reject',
      cookieBtnSave: 'Save',
      cookieBtnClose: 'Close',
      cookiePrivacyLink: 'Privacy Policy',
    },
    de: {
      tagline: 'Sofortige mobile Geräteidentifikation. Kennen Sie Ihr Handy, kennen Sie Ihre Spezifikationen.',
      badgeFree: 'Für immer kostenlos',
      badgePrivacy: '🔒 Keine Datenspeicherung',
      badgeSpeed: '⚡ Sofortige Ergebnisse',
      detection: 'Erkennung',
      detectMyPhone: 'Mein Handy erkennen',
      viewFullSpecs: 'Alle Spezifikationen anzeigen',
      compareDevices: 'Geräte vergleichen',
      advancedInfo: 'Erweiterte Informationen',
      information: 'Informationen',
      features: 'Funktionen',
      howItWorks: 'So funktioniert es',
      faq: 'FAQ',
      compatibility: 'Kompatibilität',
      guides: 'Anleitungen',
      legal: 'Rechtliches',
      about: 'Über uns',
      contact: 'Kontakt',
      privacy: 'Datenschutzerklärung',
      terms: 'Nutzungsbedingungen',
      cookies: 'Cookie-Richtlinie',
      sitemap: 'Sitemap',
      copyright: 'Alle Rechte vorbehalten.',
      privacyNote: 'Die Erkennung verwendet nur Browser-APIs. Es werden keine persönlichen Daten übertragen oder gespeichert.',
      cookieTitle: 'Ihre Privatsphäre ist uns wichtig',
      cookieDesc: 'Wir verwenden Cookies, um diese Seite kostenlos zu halten. Einige sind essenziell, andere helfen uns, Ihre Erfahrung zu verbessern und relevante Anzeigen zu zeigen (Google AdSense).',
      cookieAcceptAll: 'Alle akzeptieren',
      cookieRejectAll: 'Nicht-essenzielle ablehnen',
      cookieManage: 'Einstellungen verwalten',
      cookieSavePrefs: 'Einstellungen speichern',
      cookieEssential: 'Essenziell',
      cookieEssentialDesc: 'Erforderlich für die Funktion der Seite. Immer aktiv.',
      cookieAnalytics: 'Analyse',
      cookieAnalyticsDesc: 'Helfen uns zu verstehen, wie Besucher die Seite nutzen (z. B. Google Analytics).',
      cookieAds: 'Werbung',
      cookieAdsDesc: 'Wird verwendet, um relevante Anzeigen über Google AdSense und Partner zu zeigen.',
      cookieLearnMore: 'Mehr in unserer Cookie-Richtlinie',
      cookieSettingsTitle: 'Cookie-Einstellungen',
      cookieSettingsDesc: 'Wählen Sie, welche Cookies Sie zulassen. Essenzielle Cookies können nicht deaktiviert werden.',
      cookieBtnAccept: 'Akzeptieren',
      cookieBtnReject: 'Ablehnen',
      cookieBtnSave: 'Speichern',
      cookieBtnClose: 'Schließen',
      cookiePrivacyLink: 'Datenschutzerklärung',
    },
    fr: {
      tagline: 'Identification instantanée de votre appareil mobile. Connaissez votre téléphone, connaissez ses spécifications.',
      badgeFree: 'Gratuit à vie',
      badgePrivacy: '🔒 Aucune donnée stockée',
      badgeSpeed: '⚡ Résultats instantanés',
      detection: 'Détection',
      detectMyPhone: 'Détecter mon téléphone',
      viewFullSpecs: 'Voir toutes les spécifications',
      compareDevices: 'Comparer les appareils',
      advancedInfo: 'Informations avancées',
      information: 'Informations',
      features: 'Fonctionnalités',
      howItWorks: 'Comment ça fonctionne',
      faq: 'FAQ',
      compatibility: 'Compatibilité',
      guides: 'Guides',
      legal: 'Mentions légales',
      about: 'À propos',
      contact: 'Contact',
      privacy: 'Politique de confidentialité',
      terms: 'Conditions d\'utilisation',
      cookies: 'Politique des cookies',
      sitemap: 'Plan du site',
      copyright: 'Tous droits réservés.',
      privacyNote: 'La détection utilise uniquement les API du navigateur. Aucune donnée personnelle n\'est transmise ou stockée.',
      cookieTitle: 'Nous Respectons Votre Vie Privée',
      cookieDesc: 'Nous utilisons des cookies pour garder ce site gratuit. Certains sont essentiels, d\'autres nous aident à améliorer votre expérience et à afficher des publicités pertinentes (Google AdSense).',
      cookieAcceptAll: 'Tout accepter',
      cookieRejectAll: 'Refuser les non-essentiels',
      cookieManage: 'Gérer les préférences',
      cookieSavePrefs: 'Enregistrer les préférences',
      cookieEssential: 'Essentiels',
      cookieEssentialDesc: 'Nécessaires au fonctionnement du site. Toujours actifs.',
      cookieAnalytics: 'Analytique',
      cookieAnalyticsDesc: 'Nous aident à comprendre comment les visiteurs utilisent le site (ex. Google Analytics).',
      cookieAds: 'Publicité',
      cookieAdsDesc: 'Utilisés pour afficher des publicités pertinentes via Google AdSense et ses partenaires.',
      cookieLearnMore: 'En savoir plus dans notre Politique des cookies',
      cookieSettingsTitle: 'Préférences des Cookies',
      cookieSettingsDesc: 'Choisissez les cookies que vous autorisez. Les cookies essentiels ne peuvent pas être désactivés.',
      cookieBtnAccept: 'Accepter',
      cookieBtnReject: 'Refuser',
      cookieBtnSave: 'Enregistrer',
      cookieBtnClose: 'Fermer',
      cookiePrivacyLink: 'Politique de confidentialité',
    },
    es: {
      tagline: 'Identificación instantánea de dispositivos móviles. Conoce tu teléfono, conoce sus especificaciones.',
      badgeFree: 'Gratis para siempre',
      badgePrivacy: '🔒 Sin almacenamiento de datos',
      badgeSpeed: '⚡ Resultados instantáneos',
      detection: 'Detección',
      detectMyPhone: 'Detectar mi teléfono',
      viewFullSpecs: 'Ver todas las especificaciones',
      compareDevices: 'Comparar dispositivos',
      advancedInfo: 'Información avanzada',
      information: 'Información',
      features: 'Características',
      howItWorks: 'Cómo funciona',
      faq: 'Preguntas frecuentes',
      compatibility: 'Compatibilidad',
      guides: 'Guías',
      legal: 'Legal',
      about: 'Acerca de',
      contact: 'Contacto',
      privacy: 'Política de privacidad',
      terms: 'Términos de uso',
      cookies: 'Política de cookies',
      sitemap: 'Mapa del sitio',
      copyright: 'Todos los derechos reservados.',
      privacyNote: 'La detección utiliza solo las API del navegador. No se transmiten ni almacenan datos personales.',
      cookieTitle: 'Valoramos Tu Privacidad',
      cookieDesc: 'Usamos cookies para mantener este sitio gratuito. Algunas son esenciales, otras nos ayudan a mejorar tu experiencia y mostrar anuncios relevantes (Google AdSense).',
      cookieAcceptAll: 'Aceptar todo',
      cookieRejectAll: 'Rechazar no esenciales',
      cookieManage: 'Gestionar preferencias',
      cookieSavePrefs: 'Guardar preferencias',
      cookieEssential: 'Esenciales',
      cookieEssentialDesc: 'Necesarias para el funcionamiento del sitio. Siempre activas.',
      cookieAnalytics: 'Analítica',
      cookieAnalyticsDesc: 'Nos ayudan a entender cómo los visitantes usan el sitio (p. ej. Google Analytics).',
      cookieAds: 'Publicidad',
      cookieAdsDesc: 'Se usan para mostrar anuncios relevantes a través de Google AdSense y sus socios.',
      cookieLearnMore: 'Más información en nuestra Política de cookies',
      cookieSettingsTitle: 'Preferencias de Cookies',
      cookieSettingsDesc: 'Elige qué cookies permites. Las cookies esenciales no se pueden desactivar.',
      cookieBtnAccept: 'Aceptar',
      cookieBtnReject: 'Rechazar',
      cookieBtnSave: 'Guardar',
      cookieBtnClose: 'Cerrar',
      cookiePrivacyLink: 'Política de privacidad',
    },
    it: {
      tagline: 'Identificazione istantanea del dispositivo mobile. Conosci il tuo telefono, conosci le sue specifiche.',
      badgeFree: 'Gratis per sempre',
      badgePrivacy: '🔒 Nessun dato memorizzato',
      badgeSpeed: '⚡ Risultati istantanei',
      detection: 'Rilevamento',
      detectMyPhone: 'Rileva il mio telefono',
      viewFullSpecs: 'Visualizza tutte le specifiche',
      compareDevices: 'Confronta dispositivi',
      advancedInfo: 'Informazioni avanzate',
      information: 'Informazioni',
      features: 'Funzionalità',
      howItWorks: 'Come funziona',
      faq: 'FAQ',
      compatibility: 'Compatibilità',
      guides: 'Guide',
      legal: 'Legale',
      about: 'Chi siamo',
      contact: 'Contatti',
      privacy: 'Informativa sulla privacy',
      terms: 'Termini di utilizzo',
      cookies: 'Politica sui cookie',
      sitemap: 'Mappa del sito',
      copyright: 'Tutti i diritti riservati.',
      privacyNote: 'Il rilevamento utilizza solo API del browser. Nessun dato personale viene trasmesso o memorizzato.',
      cookieTitle: 'La Tua Privacy è Importante',
      cookieDesc: 'Utilizziamo i cookie per mantenere questo sito gratuito. Alcuni sono essenziali, altri ci aiutano a migliorare la tua esperienza e a mostrare annunci pertinenti (Google AdSense).',
      cookieAcceptAll: 'Accetta tutto',
      cookieRejectAll: 'Rifiuta non essenziali',
      cookieManage: 'Gestisci preferenze',
      cookieSavePrefs: 'Salva preferenze',
      cookieEssential: 'Essenziali',
      cookieEssentialDesc: 'Necessari per il funzionamento del sito. Sempre attivi.',
      cookieAnalytics: 'Analisi',
      cookieAnalyticsDesc: 'Ci aiutano a capire come i visitatori usano il sito (es. Google Analytics).',
      cookieAds: 'Pubblicità',
      cookieAdsDesc: 'Utilizzati per mostrare annunci pertinenti tramite Google AdSense e partner.',
      cookieLearnMore: 'Scopri di più nella nostra Politica sui cookie',
      cookieSettingsTitle: 'Preferenze Cookie',
      cookieSettingsDesc: 'Scegli quali cookie consentire. I cookie essenziali non possono essere disattivati.',
      cookieBtnAccept: 'Accetta',
      cookieBtnReject: 'Rifiuta',
      cookieBtnSave: 'Salva',
      cookieBtnClose: 'Chiudi',
      cookiePrivacyLink: 'Informativa sulla privacy',
    },
  };

  // ── Language Detection ──────────────────────────────────
  const getLang = () => {
    const path = window.location.pathname;
    const match = path.match(/^\/(de|fr|es|it)\//);
    if (match) return match[1];
    return 'en';
  };

  const t = (key) => {
    const lang = getLang();
    return translations[lang]?.[key] || translations.en[key] || key;
  };

  // ── Product Hunt Badge ──────────────────────────────────
  const productHuntBadge = `
    <a
      href="https://www.producthunt.com/products/what-phone-do-i-have/reviews/new?utm_source=badge-product_review&utm_medium=badge&utm_source=badge-what&#0045;phone&#0045;do&#0045;i&#0045;have"
      class="footer-producthunt"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Review What Phone Do I Have on Product Hunt"
    >
      <img
        src="https://api.producthunt.com/widgets/embed-image/v1/product_review.svg?product_id=1348755&theme=dark"
        alt="What Phone Do I Have? - Instant mobile device identification. Know your phone. | Product Hunt"
        width="250"
        height="54"
        loading="lazy"
      />
    </a>
  `;

  // ── Cookie Consent ─────────────────────────────────────
  const CONSENT_KEY = 'whatphone-cookie-consent';
  const CONSENT_VERSION = 1;

  const getConsent = () => {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (data.version !== CONSENT_VERSION) return null;
      return data;
    } catch (e) {
      return null;
    }
  };

  const saveConsent = (prefs) => {
    const data = {
      version: CONSENT_VERSION,
      timestamp: Date.now(),
      essential: true,
      analytics: !!prefs.analytics,
      ads: !!prefs.ads,
    };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(data));
    } catch (e) { /* localStorage may be disabled */ }
    applyConsent(data);
    return data;
  };

  const applyConsent = (consent) => {
    // Dispatch an event so other scripts (AdSense, GA) can react
    window.dispatchEvent(new CustomEvent('cookieConsentChange', { detail: consent }));

    // Google Consent Mode v2 (if gtag is present)
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: consent.ads ? 'granted' : 'denied',
        ad_user_data: consent.ads ? 'granted' : 'denied',
        ad_personalization: consent.ads ? 'granted' : 'denied',
        analytics_storage: consent.analytics ? 'granted' : 'denied',
      });
    }
  };

  // ── Early Consent Re-apply (runs immediately on script load) ──
  // Immediately re-apply saved consent on load (before footer renders)
  const _earlyConsent = getConsent();
  if (_earlyConsent) {
    // Use gtag directly in case applyConsent is not yet wired
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: _earlyConsent.ads ? 'granted' : 'denied',
        ad_user_data: _earlyConsent.ads ? 'granted' : 'denied',
        ad_personalization: _earlyConsent.ads ? 'granted' : 'denied',
        analytics_storage: _earlyConsent.analytics ? 'granted' : 'denied',
      });
    }
    // Also dispatch the event early so other listeners can react
    window.dispatchEvent(new CustomEvent('cookieConsentChange', { detail: _earlyConsent }));
  }

  const injectCookieBanner = () => {
    if (document.getElementById('cookieBanner')) return;
    if (getConsent()) return; // already decided

    const lang = getLang();
    const langPrefix = lang === 'en' ? '' : `/${lang}`;

    // Set default consent (denied) BEFORE any ad scripts load
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
        wait_for_update: 500,
      });
    }

    const banner = document.createElement('div');
    banner.id = 'cookieBanner';
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-modal', 'false');
    banner.setAttribute('aria-labelledby', 'cookieTitle');
    banner.setAttribute('aria-describedby', 'cookieDesc');

    banner.innerHTML = `
      <div class="cookie-banner-inner">
        <div class="cookie-banner-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5z"/>
            <circle cx="8.5" cy="10.5" r="1" fill="currentColor"/>
            <circle cx="12" cy="15" r="1" fill="currentColor"/>
            <circle cx="15.5" cy="9.5" r="1" fill="currentColor"/>
          </svg>
        </div>
        <div class="cookie-banner-content">
          <h2 id="cookieTitle" class="cookie-banner-title">${t('cookieTitle')}</h2>
          <p id="cookieDesc" class="cookie-banner-desc">
            ${t('cookieDesc')}
            <a href="${langPrefix}/cookies" class="cookie-banner-link">${t('cookieLearnMore')}</a>
          </p>
        </div>
        <div class="cookie-banner-actions">
          <button type="button" class="cookie-btn cookie-btn-reject" data-action="reject">${t('cookieRejectAll')}</button>
          <button type="button" class="cookie-btn cookie-btn-manage" data-action="manage">${t('cookieManage')}</button>
          <button type="button" class="cookie-btn cookie-btn-accept" data-action="accept">${t('cookieAcceptAll')}</button>
        </div>
      </div>
    `;

    document.body.appendChild(banner);

    // Animate in on next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => banner.classList.add('is-visible'));
    });

    // Wire up actions
    banner.querySelector('[data-action="accept"]')?.addEventListener('click', () => {
      saveConsent({ analytics: true, ads: true });
      dismissBanner(banner);
    });

    banner.querySelector('[data-action="reject"]')?.addEventListener('click', () => {
      saveConsent({ analytics: false, ads: false });
      dismissBanner(banner);
    });

    banner.querySelector('[data-action="manage"]')?.addEventListener('click', () => {
      openPreferences(banner);
    });
  };

  const dismissBanner = (banner) => {
    banner.classList.remove('is-visible');
    banner.classList.add('is-hiding');
    setTimeout(() => banner.remove(), 450);
  };

  const openPreferences = (banner) => {
    if (document.getElementById('cookieModal')) return;

    const existing = getConsent() || { analytics: false, ads: false };

    const modal = document.createElement('div');
    modal.id = 'cookieModal';
    modal.className = 'cookie-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'cookieSettingsTitle');

    modal.innerHTML = `
      <div class="cookie-modal-backdrop" data-close></div>
      <div class="cookie-modal-panel">
        <div class="cookie-modal-header">
          <h2 id="cookieSettingsTitle" class="cookie-modal-title">${t('cookieSettingsTitle')}</h2>
          <button type="button" class="cookie-modal-close" aria-label="${t('cookieBtnClose')}" data-close>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <path d="M4 4l10 10M14 4L4 14"/>
            </svg>
          </button>
        </div>
        <p class="cookie-modal-desc">${t('cookieSettingsDesc')}</p>

        <div class="cookie-modal-options">
          <div class="cookie-option cookie-option-locked">
            <div class="cookie-option-info">
              <h3 class="cookie-option-title">${t('cookieEssential')}</h3>
              <p class="cookie-option-desc">${t('cookieEssentialDesc')}</p>
            </div>
            <span class="cookie-option-badge">${t('cookieBtnAccept')}</span>
          </div>

          <label class="cookie-option">
            <div class="cookie-option-info">
              <h3 class="cookie-option-title">${t('cookieAnalytics')}</h3>
              <p class="cookie-option-desc">${t('cookieAnalyticsDesc')}</p>
            </div>
            <span class="cookie-switch">
              <input type="checkbox" id="cookieAnalytics" ${existing.analytics ? 'checked' : ''} />
              <span class="cookie-switch-track" aria-hidden="true"></span>
            </span>
          </label>

          <label class="cookie-option">
            <div class="cookie-option-info">
              <h3 class="cookie-option-title">${t('cookieAds')}</h3>
              <p class="cookie-option-desc">${t('cookieAdsDesc')}</p>
            </div>
            <span class="cookie-switch">
              <input type="checkbox" id="cookieAds" ${existing.ads ? 'checked' : ''} />
              <span class="cookie-switch-track" aria-hidden="true"></span>
            </span>
          </label>
        </div>

        <div class="cookie-modal-actions">
          <button type="button" class="cookie-btn cookie-btn-reject" data-modal-action="reject">${t('cookieBtnReject')}</button>
          <button type="button" class="cookie-btn cookie-btn-accept" data-modal-action="save">${t('cookieBtnSave')}</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    document.body.classList.add('cookie-modal-open');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => modal.classList.add('is-visible'));
    });

    const closeModal = () => {
      modal.classList.remove('is-visible');
      document.body.classList.remove('cookie-modal-open');
      setTimeout(() => modal.remove(), 350);
    };

    modal.querySelectorAll('[data-close]').forEach(el => {
      el.addEventListener('click', closeModal);
    });

    const onEsc = (e) => {
      if (e.key === 'Escape') {
        document.removeEventListener('keydown', onEsc);
        closeModal();
      }
    };
    document.addEventListener('keydown', onEsc);

    modal.querySelector('[data-modal-action="reject"]')?.addEventListener('click', () => {
      saveConsent({ analytics: false, ads: false });
      closeModal();
      if (banner && document.body.contains(banner)) dismissBanner(banner);
    });

    modal.querySelector('[data-modal-action="save"]')?.addEventListener('click', () => {
      const analytics = !!modal.querySelector('#cookieAnalytics')?.checked;
      const ads = !!modal.querySelector('#cookieAds')?.checked;
      saveConsent({ analytics, ads });
      closeModal();
      if (banner && document.body.contains(banner)) dismissBanner(banner);
    });
  };

  // ── Reopen Preferences (public API) ────────────────────
  const openCookieSettings = () => {
    const existingBanner = document.getElementById('cookieBanner');
    openPreferences(existingBanner);
  };

  // ── Render ──────────────────────────────────────────────
  const render = () => {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    const year = new Date().getFullYear();
    const lang = getLang();
    const langPrefix = lang === 'en' ? '' : `/${lang}`;

    footer.innerHTML = `
      <div class="footer-glow" aria-hidden="true"></div>
      <div class="footer-inner">
        <div class="footer-top">
          <div class="footer-brand">
            <a href="${langPrefix}/" class="footer-logo" aria-label="WhatPhone Home">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect x="6" y="1" width="16" height="26" rx="3" stroke="currentColor" stroke-width="2"/>
                <circle cx="14" cy="23" r="1.5" fill="currentColor"/>
                <line x1="10" y1="4" x2="18" y2="4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="9" y="7" width="10" height="7" rx="1" fill="currentColor" opacity="0.3"/>
              </svg>
              <span>What<strong>Mobile</strong></span>
            </a>
            <p class="footer-tagline">${t('tagline')}</p>
            <div class="footer-badges">
              <span class="badge"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 1l1.24 2.52L10 3.82l-2 1.95.47 2.74L6 7.15 3.53 8.51 4 5.77 2 3.82l2.76-.3L6 1z" fill="currentColor"/></svg> ${t('badgeFree')}</span>
              <span class="badge">${t('badgePrivacy')}</span>
              <span class="badge">${t('badgeSpeed')}</span>
            </div>
            ${productHuntBadge}
          </div>

          <nav class="footer-nav" aria-label="Footer navigation">
            <div class="footer-col">
              <h3 class="footer-col-title">${t('detection')}</h3>
              <ul role="list">
                <li><a href="${langPrefix}/#detect">${t('detectMyPhone')}</a></li>
                <li><a href="${langPrefix}/#specs">${t('viewFullSpecs')}</a></li>
                <li><a href="${langPrefix}/#compare">${t('compareDevices')}</a></li>
                <li><a href="${langPrefix}/#advanced">${t('advancedInfo')}</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h3 class="footer-col-title">${t('information')}</h3>
              <ul role="list">
                <li><a href="${langPrefix}/#features">${t('features')}</a></li>
                <li><a href="${langPrefix}/#how-it-works">${t('howItWorks')}</a></li>
                <li><a href="${langPrefix}/#faq">${t('faq')}</a></li>
                <li><a href="${langPrefix}/#compatibility">${t('compatibility')}</a></li>
                <li><a href="${langPrefix}/guides">${t('guides')}</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h3 class="footer-col-title">${t('legal')}</h3>
              <ul role="list">
                <li><a href="${langPrefix}/about">${t('about')}</a></li>
                <li><a href="${langPrefix}/contact">${t('contact')}</a></li>
                <li><a href="${langPrefix}/privacy">${t('privacy')}</a></li>
                <li><a href="${langPrefix}/terms">${t('terms')}</a></li>
                <li><a href="${langPrefix}/cookies">${t('cookies')}</a></li>
                <li><a href="${langPrefix}/sitemap.xml">${t('sitemap')}</a></li>
              </ul>
            </div>
          </nav>
        </div>

        <div class="footer-bottom">
          <p class="footer-copy">&copy; ${year} WhatPhone.github.io &mdash; ${t('copyright')}</p>
          <p class="footer-note">${t('privacyNote')}</p>
          <button type="button" class="footer-cookie-settings" id="footerCookieSettings">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H5.78a1.65 1.65 0 0 0-1.51 1 1.65 1.65 0 0 0 .33 1.82l.04.04A10 10 0 0 0 12 17.66a10 10 0 0 0 7.36-2.62z"/>
              <path d="M4.6 9a1.65 1.65 0 0 0-.33 1.82c.26.6.86.99 1.51 1h12.44a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82L12 4.34 4.6 9z"/>
            </svg>
            <span>${t('cookieManage')}</span>
          </button>
        </div>
      </div>
    `;

    // Wire up footer cookie settings button
    document.getElementById('footerCookieSettings')?.addEventListener('click', openCookieSettings);

    // Inject consent banner (with small delay so page settles)
    setTimeout(injectCookieBanner, 800);

    // Re-apply previously saved consent on load (safety net —
    // the early block above already does this, but this covers
    // the case where gtag became available after this script ran)
    const saved = getConsent();
    if (saved) applyConsent(saved);
  };

  return { render, openCookieSettings, getConsent };
})();
