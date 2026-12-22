/**
 * WhatPhone — sidebar.js
 * Fixed dynamic sidebar for WhatPhone device testing tools.
 * Theme: Warm Light / Soft Aurora (matches style.css)
 * Includes: tool links from header.js + WhatsApp share button
 */

(function () {
  // ── 1. Tool list (mirrors header.js dropdown + extra useful links) ──
  const toolsList = [
    // Hardware testing tools (from header.js)
    { name: "Camera Test",       icon: "📷", url: "/camera-test",       desc: "Test your device's front and rear camera." },
    { name: "Mic Test",          icon: "🎤", url: "/mic-test",          desc: "Check your microphone input and volume." },
    { name: "Touchscreen Test",  icon: "👆", url: "/touchscreen-test",  desc: "Multi-touch accuracy and gesture testing." },
    { name: "Speaker Cleaner",      icon: "🔊", url: "/fix-my-speaker",      desc: "Test audio output, stereo and left/right channels." },
    { name: "Battery Test",      icon: "🔋", url: "/battery-test",      desc: "Check battery level, drain rate, and health." },
    { name: "Vibration Test",    icon: "📳", url: "/vibration-test",    desc: "Check haptic feedback and vibration motor." },
    { name: "WiFi Speed Test",   icon: "📶", url: "/wifi-speed-test",   desc: "Measure bandwidth, latency and connection quality." },
    { name: "GPS / Compass",     icon: "🧭", url: "/gps-compass-test",  desc: "Test geolocation and device orientation sensors." },

    { name: "Touch Sampling Rate Test", icon: "⚡", url: "/touch-sampling-rate-test", desc: "Swipe on the pad to measure how many times per second your screen read." },
    { name: "Backlight Bleed Test", icon: "🌑", url: "/backlight-bleed-test", desc: "Full-screen black, gray and gradient patterns reveal backlight bleed, ." },
    { name: "Online Ruler", icon: "📏", url: "/online-ruler", desc: "A calibrated on-screen ruler in cm, mm and inches." },
    { name: "PPI Calculator", icon: "📐", url: "/ppi-calculator", desc: "Calculate pixels per inch, dot pitch, true screen size, aspect ratio a." },
    { name: "Charging Time Calculator", icon: "🔌", url: "/charging-time-calculator", desc: "Estimate how long your phone takes to charge from mAh, watts and charg." },
    { name: "Decibel Meter", icon: "🎚️", url: "/decibel-meter", desc: "Use your microphone as a sound level meter with live dB, graph, min, a." },
    { name: "Phone Storage Calculator", icon: "💾", url: "/storage-calculator", desc: "See how many photos, hours of 4K video and songs fit on 64GB to 2TB, w." },
    { name: "Power Bank Calculator", icon: "🔋", url: "/power-bank-calculator", desc: "How many times a power bank charges your phone, mAh to Wh and the 100 Wh flight limit." },
    { name: "Screen Time Calculator", icon: "⏳", url: "/screen-time-calculator", desc: "Turn daily phone hours into days per year, lifetime totals and time you could reclaim." },
    { name: "Photo Print Size Calculator", icon: "🖼️", url: "/photo-print-size-calculator", desc: "Megapixels to the largest sharp print size, with PPI for every common paper size." },
    { name: "Cell Signal Strength Checker", icon: "📡", url: "/signal-strength-checker", desc: "Check if your dBm, RSRP or SINR is good, convert dBm to ASU and estimate a booster result." },
    { name: "Battery Health Calculator", icon: "🔋", url: "/battery-health-calculator", desc: "Battery health percentage from design and current capacity, with a cycle-based wear estimate." },
    { name: "Phone Charging Cost Calculator", icon: "💰", url: "/phone-charging-cost-calculator", desc: "What it costs to charge your phone per charge, month and year in any currency." },
    { name: "WhatsApp Chat Button Generator", icon: "💬", url: "/whatsapp-chat-button-generator", desc: "Create a click-to-chat link, floating button or popup widget plus a QR code." },
    { name: "WhatsApp Text Formatter", icon: "✍️", url: "/whatsapp-text-formatter", desc: "Bold, italic, strikethrough, lists, quotes and 20+ fancy fonts for WhatsApp." },
    { name: "WhatsApp Chat Viewer", icon: "📊", url: "/whatsapp-chat-viewer", desc: "Read and analyze a WhatsApp .txt export with stats, charts and search." },
    { name: "eSIM Compatibility Checker", icon: "📲", url: "/esim-compatibility-checker", desc: "Check whether your phone supports eSIM and which carriers are compatible." },
    { name: "Widevine L1 HDR Test", icon: "🎬", url: "/widevine-l1-hdr-test", desc: "Detect your DRM security level (L1/L2/L3) and HDR playback capability." },
    { name: "FPS Stress Test", icon: "🎮", url: "/fps-stress-test", desc: "Measure real frame rate and performance under load in your browser." },
    { name: "IMEI Checker", icon: "🔍", url: "/imei-checker", desc: "Identify any phone's brand and model from its 15-digit IMEI — 100% private." },

    { name: "Fix My Speaker", icon: "🔈", url: "/fix-my-speaker", desc: "Water eject and dust-clearing speaker cleaner." },

    // WhatPhone-specific pages
    { name: "Detect My Phone",   icon: "📱", url: "/#detect",           desc: "Run a full device detection scan." },
    { name: "Guides",            icon: "📚", url: "/guides",            desc: "Articles about devices and testing." },
  ];

  // ── 2. Inject CSS (warm light aurora, matched to WhatPhone style.css) ──
  const cssStyles = `
    /* ── Floating WhatsApp share button (above sidebar trigger) ── */
    .wp-whatsapp-share {
      position: fixed;
      bottom: 94px;
      right: 24px;
      z-index: 9999;
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #25d366 0%, #1ebe5d 100%);
      color: #ffffff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      border: none;
      box-shadow: 0 8px 24px rgba(37,211,102,0.32), 0 2px 6px rgba(37,211,102,0.2);
      cursor: pointer;
      transition: transform 0.25s cubic-bezier(0.4,0,0.2,1), background 0.25s ease, box-shadow 0.25s ease;
    }
    .wp-whatsapp-share:hover {
      transform: scale(1.08) translateY(-2px);
      background: linear-gradient(135deg, #1ebe5d 0%, #169c49 100%);
      box-shadow: 0 14px 34px rgba(37,211,102,0.42), 0 4px 10px rgba(37,211,102,0.28);
    }
    .wp-whatsapp-share:active {
      transform: scale(0.95);
    }
    .wp-whatsapp-share svg {
      width: 28px;
      height: 28px;
      fill: currentColor;
    }

    /* ── Floating trigger button ───────────────────────── */
    .wp-tools-trigger {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999;
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, #ff6b4a 0%, #f5573a 100%);
      color: #ffffff;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      border: none;
      box-shadow: 0 8px 24px rgba(255,107,74,0.32), 0 2px 6px rgba(255,107,74,0.2);
      cursor: pointer;
      transition: transform 0.25s cubic-bezier(0.4,0,0.2,1), background 0.25s ease, box-shadow 0.25s ease;
    }
    .wp-tools-trigger:hover {
      transform: scale(1.08) translateY(-2px);
      background: linear-gradient(135deg, #f5573a 0%, #e04428 100%);
      box-shadow: 0 14px 34px rgba(255,107,74,0.42), 0 4px 10px rgba(255,107,74,0.28);
    }
    .wp-tools-trigger.active {
      transform: scale(0.92) rotate(-90deg);
      background: linear-gradient(135deg, #6d28d9 0%, #8b5cf6 100%);
      box-shadow: 0 8px 24px rgba(109,40,217,0.35), 0 2px 6px rgba(109,40,217,0.2);
    }

    /* ── Backdrop overlay ──────────────────────────────── */
    .wp-tools-overlay {
      position: fixed;
      inset: 0;
      background: rgba(61,51,40,0.35);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      z-index: 9999;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }
    .wp-tools-overlay.visible {
      opacity: 1;
      pointer-events: auto;
    }

    /* ── Sidebar container ─────────────────────────────── */
    .wp-tools-sidebar {
      position: fixed;
      top: 0;
      right: -400px;
      width: 380px;
      max-width: 92vw;
      height: 100vh;
      background: #ffffff;
      border-left: 1px solid #ece3d5;
      box-shadow: -12px 0 40px rgba(61,51,40,0.14), -2px 0 12px rgba(61,51,40,0.06);
      z-index: 10000;
      display: flex;
      flex-direction: column;
      transition: right 0.4s cubic-bezier(0.4,0,0.2,1);
      font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: #3d3328;
    }
    .wp-tools-sidebar.open {
      right: 0;
    }

    /* ── Header ────────────────────────────────────────── */
    .wp-sb-header {
      padding: 20px 22px;
      border-bottom: 1px solid #ece3d5;
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: linear-gradient(180deg, #fdfbf7 0%, #fff9f2 100%);
      flex-shrink: 0;
      position: relative;
    }
    .wp-sb-header::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 22px;
      right: 22px;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(255,107,74,0.25), rgba(139,92,246,0.18), transparent);
    }
    .wp-sb-header h2 {
      font-family: 'Syne', sans-serif;
      font-size: 1.15rem;
      font-weight: 800;
      color: #1f1810;
      margin: 0;
      letter-spacing: -0.015em;
    }
    .wp-sb-header h2 em {
      font-style: normal;
      background: linear-gradient(135deg, #ff6b4a 0%, #6d28d9 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .wp-sb-close {
      width: 34px;
      height: 34px;
      font-size: 1rem;
      color: #6b5d4a;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
      background: #ffffff;
      border: 1px solid #ece3d5;
      font-family: inherit;
      box-shadow: 0 1px 2px rgba(61,51,40,0.04);
    }
    .wp-sb-close:hover {
      color: #ff6b4a;
      background: #fff9f2;
      border-color: rgba(255,107,74,0.35);
      transform: rotate(90deg);
      box-shadow: 0 4px 12px rgba(255,107,74,0.15);
    }

    /* ── Scrollable tool list ──────────────────────────── */
    .wp-sb-body {
      flex: 1;
      overflow-y: auto;
      padding: 14px 16px 22px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      background: #fdfbf7;
    }

    /* ── Category label ────────────────────────────────── */
    .wp-sb-category {
      font-family: 'Space Mono', monospace;
      font-size: 0.65rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: #948674;
      padding: 16px 8px 8px;
      border-bottom: 1px dashed #ece3d5;
      margin-bottom: 6px;
    }
    .wp-sb-category:first-of-type {
      padding-top: 6px;
    }

    /* ── Individual tool item ──────────────────────────── */
    .wp-sb-item {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 11px 12px;
      border-radius: 14px;
      border: 1px solid transparent;
      background: transparent;
      transition: all 0.22s ease;
      opacity: 0;
      transform: translateX(18px);
      text-decoration: none;
      color: inherit;
      cursor: pointer;
    }
    .wp-tools-sidebar.open .wp-sb-item {
      animation: wpSlideIn 0.4s cubic-bezier(0.4,0,0.2,1) forwards;
    }
    .wp-sb-item:hover {
      background: #ffffff;
      border-color: rgba(255,107,74,0.28);
      transform: translateY(-2px);
      box-shadow: 0 6px 18px rgba(255,107,74,0.12), 0 1px 3px rgba(61,51,40,0.04);
    }
    .wp-sb-item-icon {
      width: 36px;
      height: 36px;
      border-radius: 11px;
      background: linear-gradient(135deg, rgba(255,107,74,0.1), rgba(139,92,246,0.08));
      border: 1px solid rgba(255,107,74,0.18);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.05rem;
      flex-shrink: 0;
      transition: all 0.2s ease;
    }
    .wp-sb-item:hover .wp-sb-item-icon {
      background: linear-gradient(135deg, rgba(255,107,74,0.2), rgba(139,92,246,0.14));
      border-color: rgba(255,107,74,0.4);
      transform: scale(1.06) rotate(-3deg);
    }
    .wp-sb-item-details {
      flex: 1;
      min-width: 0;
    }
    .wp-sb-item-name {
      font-size: 0.9rem;
      font-weight: 600;
      color: #1f1810;
      margin-bottom: 2px;
      line-height: 1.3;
    }
    .wp-sb-item:hover .wp-sb-item-name {
      color: #f5573a;
    }
    .wp-sb-item-desc {
      font-size: 0.75rem;
      color: #6b5d4a;
      line-height: 1.45;
    }

    /* ── Footer inside sidebar ─────────────────────────── */
    .wp-sb-footer {
      padding: 14px 22px 18px;
      border-top: 1px solid #ece3d5;
      background: linear-gradient(180deg, #fff9f2 0%, #fdfbf7 100%);
      flex-shrink: 0;
      font-family: 'Space Mono', monospace;
      font-size: 0.68rem;
      color: #948674;
      text-align: center;
      letter-spacing: 0.02em;
    }
    .wp-sb-footer a {
      color: #f5573a;
      text-decoration: none;
      font-weight: 700;
      transition: all 0.2s ease;
    }
    .wp-sb-footer a:hover {
      color: #e04428;
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    /* ── Keyframes ─────────────────────────────────────── */
    @keyframes wpSlideIn {
      to { opacity: 1; transform: translateX(0); }
    }

    /* ── Scrollbar ─────────────────────────────────────── */
    .wp-sb-body::-webkit-scrollbar { width: 6px; }
    .wp-sb-body::-webkit-scrollbar-track { background: transparent; }
    .wp-sb-body::-webkit-scrollbar-thumb {
      background: #d9cdb8;
      border-radius: 3px;
    }
    .wp-sb-body::-webkit-scrollbar-thumb:hover { background: #ff6b4a; }

    /* ── Mobile adjustments ────────────────────────────── */
    @media (max-width: 480px) {
      .wp-tools-sidebar { width: 100vw; right: -100vw; }
      .wp-whatsapp-share { bottom: 80px; right: 18px; width: 54px; height: 54px; }
      .wp-whatsapp-share svg { width: 25px; height: 25px; }
      .wp-tools-trigger { bottom: 18px; right: 18px; width: 54px; height: 54px; font-size: 1.35rem; }
      .wp-sb-header { padding: 16px 18px; }
      .wp-sb-body { padding: 12px 12px 20px; }
      .wp-sb-footer { padding: 12px 18px 16px; }
    }

    /* ── Reduced motion ───────────────────────────────── */
    @media (prefers-reduced-motion: reduce) {
      .wp-tools-sidebar,
      .wp-tools-overlay,
      .wp-sb-item,
      .wp-sb-item-icon,
      .wp-whatsapp-share,
      .wp-tools-trigger,
      .wp-sb-close {
        transition-duration: 0.01ms !important;
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
      }
    }
  `;

  const styleEl = document.createElement("style");
  styleEl.textContent = cssStyles;
  document.head.appendChild(styleEl);

  // ── 3. Mount container (auto-create if page doesn't have one) ──
  let rootContainer = document.getElementById("wp-tools-sidebar-root");
  if (!rootContainer) {
    rootContainer = document.createElement("div");
    rootContainer.id = "wp-tools-sidebar-root";
    document.body.appendChild(rootContainer);
  }

  // ── 4. Render structure ──
  rootContainer.innerHTML = `
    <div class="wp-tools-overlay" id="wpToolsOverlay"></div>
    <a class="wp-whatsapp-share" id="wpWhatsAppShare"
       href="#"
       target="_blank"
       rel="noopener noreferrer"
       title="Share on WhatsApp"
       aria-label="Share this page on WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3C8.82 3 3 8.82 3 16c0 2.3.6 4.55 1.74 6.53L3 29l6.67-1.72A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.8c-2.06 0-4.08-.55-5.85-1.6l-.42-.25-3.96 1.02 1.06-3.86-.27-.44A10.74 10.74 0 0 1 5.2 16C5.2 10.05 10.05 5.2 16 5.2S26.8 10.05 26.8 16 21.95 26.8 16 26.8zm5.92-8.05c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.52-.16-.74.16-.22.32-.85 1.06-1.04 1.28-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.91-1.79-2.23-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.41-.03-.57-.08-.16-.74-1.79-1.02-2.45-.27-.64-.54-.56-.74-.57h-.63c-.22 0-.57.08-.87.41-.3.32-1.14 1.12-1.14 2.72 0 1.61 1.17 3.16 1.33 3.38.16.22 2.3 3.51 5.57 4.92.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.92-.78 2.19-1.54.27-.75.27-1.4.19-1.54-.08-.14-.3-.22-.62-.38z"/>
      </svg>
    </a>
    <button class="wp-tools-trigger" id="wpToolsTrigger"
            title="Open device test tools"
            aria-label="Toggle WhatPhone tools sidebar"
            aria-expanded="false"
            aria-controls="wpToolsSidebar">🛠️</button>
    <aside class="wp-tools-sidebar" id="wpToolsSidebar"
           aria-label="WhatPhone tools sidebar"
           aria-hidden="true">
      <div class="wp-sb-header">
        <h2>What<em>Phone</em> Tools</h2>
        <button class="wp-sb-close" id="wpToolsClose" aria-label="Close tools sidebar">✕</button>
      </div>

      <div class="wp-sb-body" id="wpToolsBody"></div>

      <div class="wp-sb-footer">
        © <a href="/" aria-label="WhatPhone home">WhatPhone</a> · Free device tools
      </div>
    </aside>
  `;

  // ── 5. Cache elements ──
  const sidebar        = document.getElementById("wpToolsSidebar");
  const trigger        = document.getElementById("wpToolsTrigger");
  const whatsappShare  = document.getElementById("wpWhatsAppShare");
  const overlay        = document.getElementById("wpToolsOverlay");
  const closeBtn       = document.getElementById("wpToolsClose");
  const body           = document.getElementById("wpToolsBody");

  // ── 6. Configure WhatsApp share link dynamically ──
  function updateWhatsAppShareUrl() {
    const pageTitle = document.title ? document.title.trim() : "WhatPhone";
    const pageUrl = window.location.href;
    const shareText = `${pageTitle} — ${pageUrl}`;
    whatsappShare.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
  }

  updateWhatsAppShareUrl();
  whatsappShare.addEventListener("click", updateWhatsAppShareUrl);
  window.addEventListener("popstate", updateWhatsAppShareUrl);
  window.addEventListener("hashchange", updateWhatsAppShareUrl);

  // ── 7. Build the tool list with categories ──
  // First 8 items are hardware tests; the rest are WhatPhone pages.
  // (Battery Test is now #5 in the hardware list.)
  const categories = [
    { title: "Hardware Tests", items: toolsList.slice(0, 8) },
    { title: "WhatPhone",      items: toolsList.slice(8) },
  ];

  categories.forEach((cat) => {
    const catEl = document.createElement("div");
    catEl.className = "wp-sb-category";
    catEl.textContent = cat.title;
    body.appendChild(catEl);

    cat.items.forEach((tool) => {
      const a = document.createElement("a");
      a.href = tool.url;
      a.className = "wp-sb-item";
      const globalIdx = toolsList.indexOf(tool);
      a.style.animationDelay = `${globalIdx * 0.035}s`;

      a.innerHTML = `
        <div class="wp-sb-item-icon" aria-hidden="true">${tool.icon}</div>
        <div class="wp-sb-item-details">
          <div class="wp-sb-item-name">${tool.name}</div>
          <div class="wp-sb-item-desc">${tool.desc}</div>
        </div>
      `;
      body.appendChild(a);
    });
  });

  // ── 8. Open / close / toggle handlers ──
  function openSidebar() {
    sidebar.classList.add("open");
    trigger.classList.add("active");
    overlay.classList.add("visible");
    trigger.innerHTML = "✕";
    trigger.setAttribute("aria-expanded", "true");
    sidebar.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";   // lock background scroll
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    trigger.classList.remove("active");
    overlay.classList.remove("visible");
    trigger.innerHTML = "🛠️";
    trigger.setAttribute("aria-expanded", "false");
    sidebar.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function toggleSidebar() {
    if (sidebar.classList.contains("open")) closeSidebar();
    else openSidebar();
  }

  trigger.addEventListener("click", toggleSidebar);
  overlay.addEventListener("click", closeSidebar);
  closeBtn.addEventListener("click", closeSidebar);

  // Close with Escape key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebar.classList.contains("open")) closeSidebar();
  });

  // Close when a tool link is clicked (so the page can navigate cleanly)
  body.querySelectorAll(".wp-sb-item").forEach((link) => {
    link.addEventListener("click", () => {
      // Small timeout so the click registers before close animation
      setTimeout(closeSidebar, 80);
    });
  });
})();
