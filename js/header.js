// Header Component — Universal Multi-Language with Language & Theme Selectors
const Header = (() => {
  // ── Translation Dictionary ──────────────────────────────
  const translations = {
    en: {
      logo: 'What<span class="accent">Phone</span>',
      home: 'Home',
      allTools: 'All Tools',
      cameraTest: 'Camera Test',
      micTest: 'Mic Test',
      touchscreenTest: 'Touchscreen Test',
      speakerTest: 'Speaker Test',
      batteryTest: 'Battery Test',
      vibrationTest: 'Vibration Test',
      wifiSpeedTest: 'WiFi Speed Test',
      gpsCompassTest: 'GPS Compass Test',
      deadPixelTest: 'Dead Pixel Test',
      refreshRateTest: 'Refresh Rate Test',
      motionSensors: 'Motion Sensors',
      proximitySensor: 'Proximity Sensor',
      ambientLight: 'Ambient Light',
      oledBurnIn: 'OLED Burn-in Test',
      touchSamplingRate: 'Touch Sampling Rate Test',
      backlightBleed: 'Backlight Bleed Test',
      onlineRuler: 'Online Ruler',
      ppiCalculator: 'PPI Calculator',
      chargingTime: 'Charging Time Calculator',
      decibelMeter: 'Decibel Meter',
      storageCalc: 'Phone Storage Calculator',
      fixMySpeaker: 'Fix My Speaker',
      powerBankCalc: 'Power Bank Calculator',
      screenTimeCalc: 'Screen Time Calculator',
      photoPrintCalc: 'Photo Print Size Calculator',
      signalCheck: 'Signal Strength Checker',
      batteryHealthCalc: 'Battery Health Calculator',
      chargingCostCalc: 'Charging Cost Calculator',
      waButtonGen: 'WhatsApp Chat Button Generator',
      waTextFormat: 'WhatsApp Text Formatter',
      waChatViewer: 'WhatsApp Chat Viewer',
      esimCompatibility: 'eSIM Compatibility Checker',
      widevineL1Hdr: 'Widevine L1 HDR Test',
      fpsStressTest: 'FPS Stress Test',
      imeiChecker: 'IMEI Checker',
      guides: 'Guides',
      detectCta: 'Detect My Phone',
      toggleLabel: 'Toggle navigation menu',
      themeToggle: 'Toggle light/dark theme',
    },
    de: {
      logo: 'What<span class="accent">Phone</span>',
      home: 'Startseite',
      allTools: 'Alle Tools',
      cameraTest: 'Kamera-Test',
      micTest: 'Mikrofon-Test',
      touchscreenTest: 'Touchscreen-Test',
      speakerTest: 'Lautsprecher-Test',
      batteryTest: 'Akku-Test',
      vibrationTest: 'Vibrationstest',
      wifiSpeedTest: 'WLAN-Geschwindigkeitstest',
      gpsCompassTest: 'GPS-Kompasstest',
      deadPixelTest: 'Dead-Pixel-Test',
      refreshRateTest: 'Bildwiederholrate-Test',
      motionSensors: 'Bewegungssensoren',
      proximitySensor: 'Näherungssensor',
      ambientLight: 'Umgebungslicht',
      oledBurnIn: 'OLED-Einbrenn-Test',
      esimCompatibility: 'eSIM-Kompatibilitätsprüfung',
      widevineL1Hdr: 'Widevine L1 HDR-Test',
      fpsStressTest: 'FPS-Stresstest',
      imeiChecker: 'IMEI-Prüfer',
      guides: 'Anleitungen',
      detectCta: 'Mein Handy erkennen',
      toggleLabel: 'Navigationsmenü umschalten',
      themeToggle: 'Hell-/Dunkelmodus umschalten',
    },
    fr: {
      logo: 'What<span class="accent">Phone</span>',
      home: 'Accueil',
      allTools: 'Tous les outils',
      cameraTest: 'Test Caméra',
      micTest: 'Test Micro',
      touchscreenTest: 'Test Écran Tactile',
      speakerTest: 'Test Haut-Parleur',
      batteryTest: 'Test Batterie',
      vibrationTest: 'Test Vibration',
      wifiSpeedTest: 'Test Vitesse WiFi',
      gpsCompassTest: 'Test GPS Boussole',
      deadPixelTest: 'Test Pixel Mort',
      refreshRateTest: 'Test Taux de Rafraîchissement',
      motionSensors: 'Capteurs de Mouvement',
      proximitySensor: 'Capteur de Proximité',
      ambientLight: 'Lumière Ambiante',
      oledBurnIn: 'Test de Brûlure OLED',
      esimCompatibility: 'Vérificateur de Compatibilité eSIM',
      widevineL1Hdr: 'Test Widevine L1 HDR',
      fpsStressTest: 'Test de Stress FPS',
      imeiChecker: 'Vérificateur IMEI',
      guides: 'Guides',
      detectCta: 'Détecter mon téléphone',
      toggleLabel: 'Basculer le menu de navigation',
      themeToggle: 'Basculer le thème clair/sombre',
    },
    es: {
      logo: 'What<span class="accent">Phone</span>',
      home: 'Inicio',
      allTools: 'Todas las herramientas',
      cameraTest: 'Prueba de Cámara',
      micTest: 'Prueba de Micrófono',
      touchscreenTest: 'Prueba de Pantalla Táctil',
      speakerTest: 'Prueba de Altavoz',
      batteryTest: 'Prueba de Batería',
      vibrationTest: 'Prueba de Vibración',
      wifiSpeedTest: 'Prueba de Velocidad WiFi',
      gpsCompassTest: 'Prueba GPS Brújula',
      deadPixelTest: 'Prueba de Píxeles Muertos',
      refreshRateTest: 'Prueba de Frecuencia de Actualización',
      motionSensors: 'Sensores de Movimiento',
      proximitySensor: 'Sensor de Proximidad',
      ambientLight: 'Luz Ambiental',
      oledBurnIn: 'Prueba de Quemado OLED',
      esimCompatibility: 'Verificador de Compatibilidad eSIM',
      widevineL1Hdr: 'Prueba Widevine L1 HDR',
      fpsStressTest: 'Prueba de Estrés FPS',
      imeiChecker: 'Verificador de IMEI',
      guides: 'Guías',
      detectCta: 'Detectar mi teléfono',
      toggleLabel: 'Alternar menú de navegación',
      themeToggle: 'Alternar tema claro/oscuro',
    },
    it: {
      logo: 'What<span class="accent">Phone</span>',
      home: 'Home',
      allTools: 'Tutti gli strumenti',
      cameraTest: 'Test Fotocamera',
      micTest: 'Test Microfono',
      touchscreenTest: 'Test Schermo Tattile',
      speakerTest: 'Test Altoparlante',
      batteryTest: 'Test Batteria',
      vibrationTest: 'Test Vibrazione',
      wifiSpeedTest: 'Test Velocità WiFi',
      gpsCompassTest: 'Test GPS Bussola',
      deadPixelTest: 'Test Pixel Morti',
      refreshRateTest: 'Test Frequenza di Aggiornamento',
      motionSensors: 'Sensori di Movimento',
      proximitySensor: 'Sensore di Prossimità',
      ambientLight: 'Luce Ambientale',
      oledBurnIn: 'Test Burn-in OLED',
      esimCompatibility: 'Verifica Compatibilità eSIM',
      widevineL1Hdr: 'Test Widevine L1 HDR',
      fpsStressTest: 'Test di Stress FPS',
      imeiChecker: 'Verifica IMEI',
      guides: 'Guide',
      detectCta: 'Rileva il mio telefono',
      toggleLabel: 'Attiva/disattiva menu di navigazione',
      themeToggle: 'Attiva/disattiva tema chiaro/scuro',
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

  // ── Language Selector Options ──────────────────────────
  const languages = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' },
    { code: 'es', label: 'Español', flag: '🇪🇸' },
    { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  ];

  const getCurrentLang = () => {
    const path = window.location.pathname;
    const match = path.match(/^\/(de|fr|es|it)\//);
    return match ? match[1] : 'en';
  };

  // ── Theme Handling ─────────────────────────────────────
  const THEME_KEY = 'whatphone-theme';
  const THEME_COLORS = { light: '#fdfbf7', dark: '#080c14' };

  const getCurrentTheme = () => {
    return document.documentElement.getAttribute('data-theme') || 'light';
  };

  const applyTheme = (theme, animate = true) => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) { /* localStorage may be disabled */ }

    // Update theme-color meta for mobile browser chrome
    const meta = document.getElementById('themeColorMeta');
    if (meta) {
      meta.setAttribute('content', THEME_COLORS[theme] || THEME_COLORS.light);
    }

    // Sync the toggle button's aria-state if it exists
    const toggle = document.getElementById('themeToggle');
    if (toggle) {
      toggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      toggle.setAttribute('title', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    }

    // Animate the transition, then remove the class
    if (animate) {
      document.documentElement.classList.add('theme-transition');
      clearTimeout(window._themeTransitionTimer);
      window._themeTransitionTimer = setTimeout(() => {
        document.documentElement.classList.remove('theme-transition');
      }, 350);
    }
  };

  const toggleTheme = () => {
    const current = getCurrentTheme();
    applyTheme(current === 'dark' ? 'light' : 'dark');
  };

  // ── Render ──────────────────────────────────────────────
  const render = () => {
    const header = document.getElementById('site-header');
    if (!header) return;

    const lang = getLang();
    const langPrefix = lang === 'en' ? '' : `/${lang}`;
    const currentLang = getCurrentLang();
    const currentLangData = languages.find(l => l.code === currentLang) || languages[0];
    const currentTheme = getCurrentTheme();

    header.innerHTML = `
      <nav class="navbar" role="navigation" aria-label="Main navigation">
        <div class="nav-inner">
          <a href="${langPrefix}/" class="nav-logo">
            <span class="logo-icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect x="6" y="1" width="16" height="26" rx="3" stroke="currentColor" stroke-width="2"/>
                <circle cx="14" cy="23" r="1.5" fill="currentColor"/>
                <line x1="10" y1="4" x2="18" y2="4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                <rect x="9" y="7" width="10" height="7" rx="1" fill="currentColor" opacity="0.3"/>
                <path d="M9 16h4M9 18h6" stroke="currentColor" stroke-width="1" stroke-linecap="round"/>
              </svg>
            </span>
            <span class="logo-text">${t('logo')}</span>
          </a>

          <button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="navMenu" aria-label="${t('toggleLabel')}">
            <span></span><span></span><span></span>
          </button>

          <ul class="nav-links" id="navMenu" role="list">
            <li><a href="${langPrefix}/" class="nav-link" data-section="detect">${t('home')}</a></li>
            
            <!-- Tools Dropdown -->
            <li class="nav-dropdown">
              <button class="dropdown-toggle" id="dropdownToggle" aria-expanded="false" aria-haspopup="true">
                ${t('allTools')}
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" class="dropdown-arrow">
                  <path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <ul class="dropdown-menu" id="dropdownMenu" role="menu">
                <li><a href="${langPrefix}/camera-test" class="dropdown-link" role="menuitem">${t('cameraTest')}</a></li>
                <li><a href="${langPrefix}/mic-test" class="dropdown-link" role="menuitem">${t('micTest')}</a></li>
                <li><a href="${langPrefix}/touchscreen-test" class="dropdown-link" role="menuitem">${t('touchscreenTest')}</a></li>
                <li><a href="${langPrefix}/fix-my-speaker" class="dropdown-link" role="menuitem">${t('speakerTest')}</a></li>
                <li><a href="${langPrefix}/battery-test" class="dropdown-link" role="menuitem">${t('batteryTest')}</a></li>
                <li><a href="${langPrefix}/vibration-test" class="dropdown-link" role="menuitem">${t('vibrationTest')}</a></li>
                <li><a href="${langPrefix}/wifi-speed-test" class="dropdown-link" role="menuitem">${t('wifiSpeedTest')}</a></li>
                <li><a href="${langPrefix}/gps-compass-test" class="dropdown-link" role="menuitem">${t('gpsCompassTest')}</a></li>
                <li><a href="${langPrefix}/dead-pixel" class="dropdown-link" role="menuitem">${t('deadPixelTest')}</a></li>
                <li><a href="${langPrefix}/refresh-rate-test" class="dropdown-link" role="menuitem">${t('refreshRateTest')}</a></li>
                <li><a href="${langPrefix}/motion-sensors" class="dropdown-link" role="menuitem">${t('motionSensors')}</a></li>
                <li><a href="${langPrefix}/proximity-sensor-test" class="dropdown-link" role="menuitem">${t('proximitySensor')}</a></li>
                <li><a href="${langPrefix}/ambient-light-sensor-test" class="dropdown-link" role="menuitem">${t('ambientLight')}</a></li>
                <li><a href="${langPrefix}/oled-burn-in-test" class="dropdown-link" role="menuitem">${t('oledBurnIn')}</a></li>
                <li><a href="/touch-sampling-rate-test" class="dropdown-link" role="menuitem">${t('touchSamplingRate')}</a></li>
                <li><a href="/backlight-bleed-test" class="dropdown-link" role="menuitem">${t('backlightBleed')}</a></li>
                <li><a href="/online-ruler" class="dropdown-link" role="menuitem">${t('onlineRuler')}</a></li>
                <li><a href="/ppi-calculator" class="dropdown-link" role="menuitem">${t('ppiCalculator')}</a></li>
                <li><a href="/charging-time-calculator" class="dropdown-link" role="menuitem">${t('chargingTime')}</a></li>
                <li><a href="/decibel-meter" class="dropdown-link" role="menuitem">${t('decibelMeter')}</a></li>
                <li><a href="/storage-calculator" class="dropdown-link" role="menuitem">${t('storageCalc')}</a></li>
                <li><a href="/fix-my-speaker" class="dropdown-link" role="menuitem">${t('fixMySpeaker')}</a></li>
                <li><a href="/power-bank-calculator" class="dropdown-link" role="menuitem">${t('powerBankCalc')}</a></li>
                <li><a href="/screen-time-calculator" class="dropdown-link" role="menuitem">${t('screenTimeCalc')}</a></li>
                <li><a href="/photo-print-size-calculator" class="dropdown-link" role="menuitem">${t('photoPrintCalc')}</a></li>
                <li><a href="/signal-strength-checker" class="dropdown-link" role="menuitem">${t('signalCheck')}</a></li>
                <li><a href="/battery-health-calculator" class="dropdown-link" role="menuitem">${t('batteryHealthCalc')}</a></li>
                <li><a href="/phone-charging-cost-calculator" class="dropdown-link" role="menuitem">${t('chargingCostCalc')}</a></li>
                <li><a href="/whatsapp-chat-button-generator" class="dropdown-link" role="menuitem">${t('waButtonGen')}</a></li>
                <li><a href="/whatsapp-text-formatter" class="dropdown-link" role="menuitem">${t('waTextFormat')}</a></li>
                <li><a href="/whatsapp-chat-viewer" class="dropdown-link" role="menuitem">${t('waChatViewer')}</a></li>
                <li><a href="/esim-compatibility-checker" class="dropdown-link" role="menuitem">${t('esimCompatibility')}</a></li>
                <li><a href="/widevine-l1-hdr-test" class="dropdown-link" role="menuitem">${t('widevineL1Hdr')}</a></li>
                <li><a href="/fps-stress-test" class="dropdown-link" role="menuitem">${t('fpsStressTest')}</a></li>
                <li><a href="${langPrefix}/imei-checker" class="dropdown-link" role="menuitem">${t('imeiChecker')}</a></li>
              </ul>
            </li>
            
            <li><a href="${langPrefix}/guides" class="nav-link" data-section="">${t('guides')}</a></li>
            
            <!-- Theme Toggle -->
            <li>
              <button class="theme-toggle" id="themeToggle" aria-label="${t('themeToggle')}" aria-pressed="${currentTheme === 'dark' ? 'true' : 'false'}" title="${currentTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}">
                <svg class="theme-icon theme-icon-sun" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="9" cy="9" r="3.5"/>
                  <path d="M9 1v2M9 15v2M1 9h2M15 9h2M3.2 3.2l1.4 1.4M13.4 13.4l1.4 1.4M3.2 14.8l1.4-1.4M13.4 4.6l1.4-1.4"/>
                </svg>
                <svg class="theme-icon theme-icon-moon" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M15.5 10.5A6.5 6.5 0 1 1 7.5 2.5a5 5 0 0 0 8 8z"/>
                </svg>
              </button>
            </li>

            <!-- Language Selector -->
            <li class="nav-dropdown lang-selector">
              <button class="lang-toggle" id="langToggle" aria-expanded="false" aria-haspopup="true">
                <span class="lang-flag">${currentLangData.flag}</span>
                <span class="lang-code">${currentLangData.code.toUpperCase()}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" class="dropdown-arrow">
                  <path d="M2 4l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <ul class="dropdown-menu lang-dropdown" id="langMenu" role="menu">
                ${languages.map(langOption => `
                  <li>
                    <a href="${langOption.code === 'en' ? '/' : '/' + langOption.code + '/'}" 
                       class="dropdown-link ${langOption.code === currentLang ? 'active-lang' : ''}" 
                       role="menuitem"
                       data-lang="${langOption.code}">
                      <span class="lang-flag">${langOption.flag}</span>
                      <span class="lang-label">${langOption.label}</span>
                    </a>
                  </li>
                `).join('')}
              </ul>
            </li>

            <li>
              <a href="${langPrefix}/#detect" class="nav-cta" aria-label="${t('detectCta')}">
                <span>${t('detectCta')}</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </nav>
    `;

    initNav();
  };

  // ── Navigation Logic ────────────────────────────────────
  const initNav = () => {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    const header = document.getElementById('site-header');
    const dropdownToggle = document.getElementById('dropdownToggle');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const langToggle = document.getElementById('langToggle');
    const langMenu = document.getElementById('langMenu');
    const themeToggle = document.getElementById('themeToggle');

    // Mobile toggle
    toggle?.addEventListener('click', (e) => {
      e.stopPropagation();
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      menu?.classList.toggle('open');
      toggle.classList.toggle('active');
    });

    // Tools dropdown toggle
    dropdownToggle?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const expanded = dropdownToggle.getAttribute('aria-expanded') === 'true';
      dropdownToggle.setAttribute('aria-expanded', String(!expanded));
      dropdownMenu?.classList.toggle('open');
      // Close language dropdown if open
      if (langMenu?.classList.contains('open')) {
        langMenu.classList.remove('open');
        langToggle?.setAttribute('aria-expanded', 'false');
      }
    });

    // Language dropdown toggle
    langToggle?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const expanded = langToggle.getAttribute('aria-expanded') === 'true';
      langToggle.setAttribute('aria-expanded', String(!expanded));
      langMenu?.classList.toggle('open');
      // Close tools dropdown if open
      if (dropdownMenu?.classList.contains('open')) {
        dropdownMenu.classList.remove('open');
        dropdownToggle?.setAttribute('aria-expanded', 'false');
      }
    });

    // Theme toggle
    themeToggle?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleTheme();
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
      if (dropdownMenu && !e.target.closest('#dropdownToggle') && !e.target.closest('#dropdownMenu')) {
        dropdownMenu.classList.remove('open');
        dropdownToggle?.setAttribute('aria-expanded', 'false');
      }
      if (langMenu && !e.target.closest('#langToggle') && !e.target.closest('#langMenu')) {
        langMenu.classList.remove('open');
        langToggle?.setAttribute('aria-expanded', 'false');
      }
    });

    // Close dropdowns on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dropdownMenu?.classList.remove('open');
        dropdownToggle?.setAttribute('aria-expanded', 'false');
        langMenu?.classList.remove('open');
        langToggle?.setAttribute('aria-expanded', 'false');
      }
    });

    // Scroll effect
    let lastY = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > 60) {
        header?.classList.add('scrolled');
      } else {
        header?.classList.remove('scrolled');
      }
      if (y > lastY && y > 200) {
        header?.classList.add('hidden');
      } else {
        header?.classList.remove('hidden');
      }
      lastY = y;
    }, { passive: true });

    // Active section highlight
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link:not(.dropdown-toggle):not(.lang-toggle)');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.remove('active'));
          const active = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
          active?.classList.add('active');
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(s => observer.observe(s));

    // Close mobile menu on link click
    menu?.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle?.classList.remove('active');
        toggle?.setAttribute('aria-expanded', 'false');
        dropdownMenu?.classList.remove('open');
        dropdownToggle?.setAttribute('aria-expanded', 'false');
        langMenu?.classList.remove('open');
        langToggle?.setAttribute('aria-expanded', 'false');
      });
    });
  };

  // ── Public API ──────────────────────────────────────────
  return { render, applyTheme, toggleTheme, getCurrentTheme };
})();
