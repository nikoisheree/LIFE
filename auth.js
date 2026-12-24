/* LIFE — Animated Splash, Simplified Create -> PIN Flow, Live Interactive Guide & Biometric Unlock
 * Classic browser script (no ES module imports/exports; file:// compatible).
 * Exposes window.AuthUI.
 */
(function (global) {
  'use strict';

  var STORAGE_ACCOUNT_KEY = 'lar_user_account';
  var STORAGE_USER_KEY = 'lar_auth_user';
  var STORAGE_GUIDE_KEY = 'lar_guide_seen';

  var SLIDES = [
    {
      id: 'scan',
      title: 'Scan',
      badge: '01 · AI Bill Reader',
      desc: 'Snap TNB bills, road tax slips, warranties, or passports. LIFE extracts due dates and RM amounts in seconds.',
      demoHtml:
        '<div class="guide-radar-demo" aria-hidden="true">' +
        '  <span class="guide-radar-ring" style="width:128px;height:128px;"></span>' +
        '  <span class="guide-radar-ring" style="width:86px;height:86px;"></span>' +
        '  <span class="guide-radar-ring" style="width:44px;height:44px;"></span>' +
        '  <span class="guide-radar-sweep"></span>' +
        '  <span class="guide-radar-center" style="width:8px;height:8px;border-radius:999px;background:var(--primary);position:relative;z-index:2;box-shadow:0 0 0 4px var(--primary-soft);"></span>' +
        '  <span class="guide-ping-chip" style="top:10px;left:10px;right:auto;bottom:auto;transform:none;">Road Tax · RM90</span>' +
        '  <span class="guide-ping-chip" style="top:10px;right:10px;left:auto;bottom:auto;transform:none;animation-delay:0.6s;">TNB · RM184</span>' +
        '  <span class="guide-ping-chip" style="bottom:10px;left:50%;right:auto;top:auto;transform:translateX(-50%);animation-delay:1.2s;">Fibre · RM129</span>' +
        '</div>'
    },
    {
      id: 'forecast',
      title: 'Forecast',
      badge: '02 · RM Cashflow Horizon',
      desc: 'Spot heavy renewal months early with rising RM bars and a live 30-day timeline before anything slips.',
      demoHtml:
        '<div class="guide-bars-demo" aria-hidden="true">' +
        '  <div style="display:flex;justify-content:space-between;align-items:center;font-size:10.5px;font-weight:700;color:var(--on-variant);margin-bottom:2px;">' +
        '    <span>8-Month Outlook</span>' +
        '    <strong style="color:var(--primary);font-weight:800;">RM 4,820</strong>' +
        '  </div>' +
        '  <div class="guide-bars-row">' +
        '    <span class="guide-bar" style="height:36%;"></span>' +
        '    <span class="guide-bar" style="height:52%;"></span>' +
        '    <span class="guide-bar heavy" style="height:90%;"></span>' +
        '    <span class="guide-bar" style="height:44%;"></span>' +
        '    <span class="guide-bar" style="height:58%;"></span>' +
        '    <span class="guide-bar heavy" style="height:96%;"></span>' +
        '    <span class="guide-bar" style="height:64%;"></span>' +
        '    <span class="guide-bar" style="height:48%;"></span>' +
        '  </div>' +
        '  <div class="guide-timeline">' +
        '    <span class="guide-timeline-dot"></span>' +
        '    <span class="guide-timeline-dot" style="animation-delay:0.4s;"></span>' +
        '    <span class="guide-timeline-dot" style="animation-delay:0.8s;"></span>' +
        '    <span class="guide-timeline-dot" style="animation-delay:1.2s;"></span>' +
        '  </div>' +
        '</div>'
    },
    {
      id: 'breathe',
      title: 'Breathe',
      badge: '03 · Calm & Interactive',
      desc: 'Tap the card below to clear a renewal with confetti sparks and keep your Calm Score glowing.',
      demoHtml:
        '<div class="guide-swipe-demo" data-role="guide-swipe-demo">' +
        '  <div class="guide-shield-ring" aria-hidden="true">' +
        '    <svg viewBox="0 0 48 48" width="26" height="26" fill="none">' +
        '      <path d="M24 6L39 12.5v11.5c0 8.8-6 14.8-15 17.5C15 38.8 9 32.8 9 24V12.5L24 6Z" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" fill="currentColor" fill-opacity="0.12"/>' +
        '      <path d="M17.5 24.5l4.5 4.5 9-9.5" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '    </svg>' +
        '  </div>' +
        '  <button type="button" class="guide-demo-card" data-action="demo-clear" aria-label="Tap to complete demo renewal">' +
        '    <span style="display:flex;flex-direction:column;align-items:flex-start;text-align:left;min-width:0;">' +
        '      <strong data-role="demo-card-title" style="font-size:12px;font-weight:800;color:var(--on-bg);white-space:nowrap;">Car Road Tax</strong>' +
        '      <small data-role="demo-card-sub" style="font-size:10.5px;color:var(--on-variant);white-space:nowrap;">Tap to clear · RM90</small>' +
        '    </span>' +
        '    <span data-role="demo-card-icon" style="font-size:14px;font-weight:800;color:var(--primary);flex-shrink:0;">→</span>' +
        '  </button>' +
        '  <div class="guide-spark-layer" data-role="guide-sparks" aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;"></div>' +
        '</div>'
    }
  ];

  var BIO_FINGERPRINT_SVG =
    '<svg class="bio-icon" viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">' +
    '  <path d="M18 28c0-7.7 6.3-14 14-14s14 6.3 14 14" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>' +
    '  <path d="M23 29c0-5 4-9 9-9s9 4 9 9c0 8-1.5 14-4.5 19" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>' +
    '  <path d="M28 30c0-2.2 1.8-4 4-4s4 1.8 4 4c0 6.5-1.2 12-4 17.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>' +
    '  <path d="M17.5 34c.5 5.5-1 10-3.5 13.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>' +
    '  <path d="M23 34c-.2 5.2-1.8 10.5-5 15" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>' +
    '  <path d="M32 31c0 3-.6 6.2-1.8 9.2" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>' +
    '  <path d="M46 31c0 6.2-1.1 11.4-3.3 16" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>' +
    '</svg>';

  var BIO_CHECK_SVG =
    '<svg class="bio-icon bio-check" viewBox="0 0 64 64" width="44" height="44" fill="none" aria-hidden="true">' +
    '  <circle cx="32" cy="32" r="24" stroke="currentColor" stroke-width="3" fill="currentColor" fill-opacity="0.12"/>' +
    '  <path d="M21 33l7.5 7.5L44 25" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '</svg>';

  var state = {
    container: null,
    root: null,
    onUnlock: null,
    onChime: null,
    locked: true,
    view: 'login',      // 'login' | 'onboarding'
    step: 'create',     // 'create' | 'create-pin' | 'unlock-pin'
    draftName: '',
    slideIndex: 0,
    pendingUser: null,
    guideFromApp: false,
    demoCleared: false,
    pinBuffer: '',
    pinLocked: false,
    bioOpen: false,
    splashTimers: [],
    timers: [],
    keyHandler: null,
    touchStartX: null
  };

  function safeStorageGet(key, fallback) {
    try {
      var val = global.localStorage.getItem(key);
      return val !== null && val !== '' ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeStorageSet(key, value) {
    try {
      global.localStorage.setItem(key, value);
    } catch (e) {
      // ignore storage errors in restricted file:// contexts
    }
  }

  function safeStorageRemove(key) {
    try {
      global.localStorage.removeItem(key);
    } catch (e) {
      // ignore
    }
  }

  function getSavedAccount() {
    var raw = safeStorageGet(STORAGE_ACCOUNT_KEY, '');
    if (!raw) return null;
    try {
      var obj = JSON.parse(raw);
      if (obj && typeof obj.name === 'string' && obj.name.trim() && /^\d{4}$/.test(String(obj.pin || ''))) {
        return { name: obj.name.trim(), pin: String(obj.pin) };
      }
    } catch (e) {
      // corrupted storage; treat as no account
    }
    return null;
  }

  function saveAccount(name, pin) {
    var cleanName = String(name || '').trim() || 'Member';
    var cleanPin = String(pin || '');
    safeStorageSet(STORAGE_ACCOUNT_KEY, JSON.stringify({ name: cleanName, pin: cleanPin }));
    safeStorageSet(STORAGE_USER_KEY, cleanName);
  }

  function clearAccount() {
    safeStorageRemove(STORAGE_ACCOUNT_KEY);
    safeStorageRemove(STORAGE_USER_KEY);
  }

  function hasSeenGuide() {
    return safeStorageGet(STORAGE_GUIDE_KEY, '0') === '1';
  }

  function markGuideSeen() {
    safeStorageSet(STORAGE_GUIDE_KEY, '1');
  }

  function chime(freq, dur) {
    if (typeof state.onChime === 'function') {
      try {
        state.onChime(freq, dur);
      } catch (e) {
        // ignore audio callback errors
      }
    }
  }

  function schedule(fn, ms) {
    var id = global.setTimeout(function () {
      state.timers = state.timers.filter(function (t) { return t !== id; });
      fn();
    }, ms);
    state.timers.push(id);
    return id;
  }

  function clearTimers() {
    while (state.timers.length) {
      global.clearTimeout(state.timers.pop());
    }
  }

  function clearSplashTimers() {
    while (state.splashTimers.length) {
      global.clearTimeout(state.splashTimers.pop());
    }
  }

  function scheduleSplash(fn, ms) {
    var id = global.setTimeout(function () {
      state.splashTimers = state.splashTimers.filter(function (t) { return t !== id; });
      fn();
    }, ms);
    state.splashTimers.push(id);
    return id;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function resolveContainer(c) {
    if (!c) return null;
    if (typeof c === 'string') return global.document.querySelector(c);
    return c;
  }

  function buildSplashMarkup() {
    var letters = ['L', 'I', 'F', 'E'].map(function (ch, i) {
      return '<span style="--i:' + i + ';animation-delay:' + (260 + i * 95) + 'ms">' + ch + '</span>';
    }).join('');

    return (
      '<div class="splash-overlay" role="status" aria-label="Opening LIFE" title="Tap to skip">' +
      '  <div class="splash-logo-wrap">' +
      '    <span class="splash-ring splash-ring-1" aria-hidden="true"></span>' +
      '    <span class="splash-ring splash-ring-2" aria-hidden="true"></span>' +
      '    <span class="splash-ring splash-ring-3" aria-hidden="true"></span>' +
      '    <div class="splash-emblem" aria-hidden="true">' +
      '      <span class="splash-sweep" style="z-index:1;"></span>' +
      '      <svg viewBox="0 0 88 88" width="68" height="68" fill="none" style="position:relative;z-index:3;">' +
      '        <line x1="44" y1="8" x2="44" y2="80" stroke="#c8fbff" stroke-opacity="0.22" stroke-width="1"/>' +
      '        <line x1="8" y1="44" x2="80" y2="44" stroke="#c8fbff" stroke-opacity="0.22" stroke-width="1"/>' +
      '        <circle cx="44" cy="44" r="32" stroke="#d8fcff" stroke-opacity="0.52" stroke-width="1.4"/>' +
      '        <circle cx="44" cy="44" r="21" stroke="#d8fcff" stroke-opacity="0.46" stroke-width="1.3"/>' +
      '        <circle cx="44" cy="44" r="10.5" stroke="#d8fcff" stroke-opacity="0.42" stroke-width="1.2"/>' +
      '        <g>' +
      '          <animateTransform attributeName="transform" type="rotate" from="0 44 44" to="360 44 44" dur="2.2s" repeatCount="indefinite"/>' +
      '          <path d="M44 44 L44 12 A32 32 0 0 1 71.7 28 Z" fill="#8ff9ff" fill-opacity="0.28"/>' +
      '          <line x1="44" y1="44" x2="44" y2="12" stroke="#eaffff" stroke-width="2.4" stroke-linecap="round"/>' +
      '        </g>' +
      '        <circle cx="62" cy="27" r="3.6" fill="#ff8f6b" stroke="#ffffff" stroke-width="1.2"/>' +
      '        <circle cx="29" cy="56" r="3.1" fill="#67f5ea" stroke="#ffffff" stroke-width="1.1"/>' +
      '        <circle cx="60" cy="58" r="2.8" fill="#9cf0b3" stroke="#ffffff" stroke-width="1.1"/>' +
      '        <circle cx="44" cy="44" r="4" fill="#ffffff"/>' +
      '      </svg>' +
      '    </div>' +
      '  </div>' +
      '  <div class="splash-wordmark" aria-label="LIFE">' + letters + '</div>' +
      '  <p class="splash-tagline">Quiet clarity for every renewal</p>' +
      '</div>'
    );
  }

  function playSplash() {
    if (!state.container) return;
    clearSplashTimers();

    var existing = state.container.querySelector('.splash-overlay');
    if (existing && existing.parentNode) {
      existing.parentNode.removeChild(existing);
    }

    var wrap = global.document.createElement('div');
    wrap.innerHTML = buildSplashMarkup();
    var overlay = wrap.firstElementChild;
    if (!overlay) return;

    state.container.appendChild(overlay);
    chime(440, 0.08);
    scheduleSplash(function () { chime(660, 0.11); }, 180);

    var dismissed = false;
    function dismissSplash() {
      if (dismissed) return;
      dismissed = true;
      clearSplashTimers();
      overlay.classList.add('exit');
      scheduleSplash(function () {
        if (overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
      }, 480);
    }

    overlay.addEventListener('click', dismissSplash);
    scheduleSplash(dismissSplash, 1950);
  }

  function buildMarkup() {
    var slidesHtml = SLIDES.map(function (s, idx) {
      var activeClass = idx === 0 ? ' active' : '';
      return (
        '<article class="slide' + activeClass + '" data-slide="' + idx + '" aria-hidden="' + (idx === 0 ? 'false' : 'true') + '">' +
        '  <div class="slide-demo">' + s.demoHtml + '</div>' +
        '  <div class="slide-badge">' + escapeHtml(s.badge) + '</div>' +
        '  <h2 class="slide-title">' + escapeHtml(s.title) + '</h2>' +
        '  <p class="slide-desc">' + escapeHtml(s.desc) + '</p>' +
        '</article>'
      );
    }).join('');

    var dotsHtml = SLIDES.map(function (s, idx) {
      return (
        '<button type="button" class="dot' + (idx === 0 ? ' active' : '') + '"' +
        ' data-dot="' + idx + '" aria-label="Slide ' + (idx + 1) + ': ' + escapeHtml(s.title) + '"></button>'
      );
    }).join('');

    var pinDotsHtml = [0, 1, 2, 3].map(function (i) {
      return '<span class="pin-dot" data-pin-dot="' + i + '"></span>';
    }).join('');

    var keys = [
      { label: '1', val: '1' },
      { label: '2', val: '2' },
      { label: '3', val: '3' },
      { label: '4', val: '4' },
      { label: '5', val: '5' },
      { label: '6', val: '6' },
      { label: '7', val: '7' },
      { label: '8', val: '8' },
      { label: '9', val: '9' },
      { label: 'Bio', val: 'bio', aria: 'Unlock with Biometrics', extraClass: ' pin-key-bio' },
      { label: '0', val: '0' },
      { label: '⌫', val: 'back', aria: 'Backspace', extraClass: ' pin-key-back' }
    ];

    var pinKeysHtml = keys.map(function (k) {
      var aria = k.aria ? ' aria-label="' + k.aria + '"' : '';
      return (
        '<button type="button" class="pin-key' + (k.extraClass || '') + '" data-pin-key="' + k.val + '"' + aria + '>' +
        k.label +
        '</button>'
      );
    }).join('');

    return (
      '<div class="login-view" role="dialog" aria-modal="true" aria-label="LIFE access">' +
      '  <!-- 1. Ultra-minimal Create -> PIN / Returning PIN screen -->' +
      '  <section class="login-screen" data-panel="login" aria-label="Access LIFE">' +
      '    <div class="login-hero">' +
      '      <div class="login-emblem" aria-hidden="true">' +
      '        <svg viewBox="0 0 40 40" width="30" height="30" fill="none">' +
      '          <circle cx="20" cy="20" r="15" stroke="currentColor" stroke-width="2" opacity="0.32"/>' +
      '          <circle cx="20" cy="20" r="9" stroke="currentColor" stroke-width="2" opacity="0.62"/>' +
      '          <path d="M20 20L30.5 9.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' +
      '          <circle cx="20" cy="20" r="2.6" fill="currentColor"/>' +
      '        </svg>' +
      '      </div>' +
      '      <h1 class="login-title">LIFE</h1>' +
      '      <p class="login-subtitle">Quiet clarity for every renewal &amp; RM deadline</p>' +
      '    </div>' +

      '    <div class="login-card">' +
      '      <!-- Step 1 (First time): Just Your Name -->' +
      '      <form class="auth-pane" data-step-pane="create" autocomplete="off">' +
      '        <div style="display:flex;justify-content:center;">' +
      '          <span class="slide-badge">Step 1 of 2</span>' +
      '        </div>' +
      '        <div style="text-align:center;">' +
      '          <h2 style="font-size:19px;font-weight:800;letter-spacing:-0.02em;margin:2px 0 4px;">Create your space</h2>' +
      '          <p style="font-size:12.5px;color:var(--on-variant);line-height:1.45;">Just enter your name to get started.</p>' +
      '        </div>' +
      '        <label class="field">' +
      '          <span>Your name</span>' +
      '          <input type="text" class="auth-input" name="account-name" placeholder="e.g. Niko" maxlength="32" />' +
      '        </label>' +
      '        <button type="submit" class="login-btn">Continue</button>' +
      '        <div class="auth-actions-row">' +
      '          <button type="button" class="alt-btn" data-action="guest">Skip as Guest</button>' +
      '        </div>' +
      '      </form>' +

      '      <!-- Step 2 (Create PIN) / Returning User (Unlock PIN) -->' +
      '      <div class="auth-pane pin-pane" data-step-pane="pin" style="display:none;">' +
      '        <div style="display:flex;justify-content:center;" data-role="pin-step-wrap">' +
      '          <span class="slide-badge" data-role="pin-step-badge">Step 2 of 2</span>' +
      '        </div>' +
      '        <div style="text-align:center;">' +
      '          <h2 data-role="pin-heading" style="font-size:19px;font-weight:800;letter-spacing:-0.02em;margin:2px 0 4px;">Create your PIN</h2>' +
      '          <p class="pin-hint pin-status" data-role="pin-status">Choose 4 digits to lock LIFE</p>' +
      '        </div>' +
      '        <div class="account-created-badge" data-role="created-badge" style="display:none;">Account created ✓</div>' +
      '        <div class="pin-dots" data-role="pin-dots" aria-label="PIN progress">' + pinDotsHtml + '</div>' +
      '        <div class="pin-pad" data-role="pin-pad" role="group" aria-label="PIN keypad">' + pinKeysHtml + '</div>' +
      '        <div class="auth-actions-row" data-role="pin-footer-actions" style="margin-top:4px;">' +
      '          <button type="button" class="alt-btn" data-action="change-name" data-role="btn-change-name">← Change name</button>' +
      '          <button type="button" class="alt-btn" data-action="reset-account" data-role="btn-reset-account" style="display:none;">Switch / Reset account</button>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +

      '    <p class="login-footnote">Private &amp; local-first on your device</p>' +
      '  </section>' +

      '  <!-- 2. Post-Login Live Interactive Guideline Carousel -->' +
      '  <section class="onboarding" data-panel="onboarding" aria-label="LIFE quick guide" style="display:none;">' +
      '    <div class="onboarding-top">' +
      '      <div class="brand-pill">' +
      '        <span class="brand-dot" aria-hidden="true"></span>' +
      '        <span>LIFE</span>' +
      '      </div>' +
      '      <button type="button" class="alt-btn skip-btn" data-action="skip" style="width:auto;flex:0 0 auto;padding:6px 14px;white-space:nowrap;">Skip</button>' +
      '    </div>' +
      '    <div class="slides-viewport" data-role="slides-viewport">' +
      '      <div class="slides-track" data-role="slides-track">' + slidesHtml + '</div>' +
      '    </div>' +
      '    <div class="onboarding-footer">' +
      '      <div class="dots" role="tablist" aria-label="Guide slides">' + dotsHtml + '</div>' +
      '      <div class="onboard-actions" style="display:flex;gap:10px;align-items:center;">' +
      '        <button type="button" class="alt-btn back-btn" data-action="back" style="display:none;width:auto;flex:0 0 auto;padding:11px 18px;white-space:nowrap;">Back</button>' +
      '        <button type="button" class="login-btn next-btn" data-action="next" style="flex:1;width:auto;white-space:nowrap;">Next</button>' +
      '      </div>' +
      '    </div>' +
      '  </section>' +

      '  <!-- 3. Biometric Fingerprint Unlock Overlay -->' +
      '  <div class="bio-overlay" data-role="bio-overlay" aria-hidden="true" style="display:none;">' +
      '    <div class="bio-card">' +
      '      <div class="bio-ring-wrap">' +
      '        <span class="bio-ring bio-ring-1" aria-hidden="true"></span>' +
      '        <span class="bio-ring bio-ring-2" aria-hidden="true"></span>' +
      '        <button type="button" class="bio-sensor" data-role="bio-sensor" aria-label="Touch fingerprint sensor">' +
                 BIO_FINGERPRINT_SVG +
      '        </button>' +
      '      </div>' +
      '      <h3 class="bio-title" data-role="bio-title">Scanning Fingerprint…</h3>' +
      '      <p class="bio-status" data-role="bio-status">Verifying your identity</p>' +
      '      <button type="button" class="alt-btn" data-action="bio-cancel">Cancel</button>' +
      '    </div>' +
      '  </div>' +
      '</div>'
    );
  }

  function qs(selector) {
    return state.root ? state.root.querySelector(selector) : null;
  }

  function qsa(selector) {
    return state.root ? Array.prototype.slice.call(state.root.querySelectorAll(selector)) : [];
  }

  function triggerGuideSparkBurst() {
    var layer = qs('[data-role="guide-sparks"]');
    if (!layer) return;
    layer.innerHTML = '';
    var colors = ['#0f766e', '#14b8a6', '#f59e0b', '#38bdf8', '#a855f7', '#22c55e'];
    for (var i = 0; i < 14; i++) {
      var spark = global.document.createElement('span');
      var angle = (Math.PI * 2 * i) / 14 + (Math.random() * 0.25);
      var dist = 34 + Math.random() * 38;
      var tx = Math.cos(angle) * dist;
      var ty = Math.sin(angle) * dist;
      spark.className = 'guide-spark';
      spark.style.background = colors[i % colors.length];
      spark.style.setProperty('--tx', tx.toFixed(1) + 'px');
      spark.style.setProperty('--ty', ty.toFixed(1) + 'px');
      layer.appendChild(spark);
    }
    schedule(function () {
      if (layer) layer.innerHTML = '';
    }, 800);
  }

  function handleDemoCardClear() {
    if (state.demoCleared) return;
    state.demoCleared = true;

    var card = qs('[data-action="demo-clear"]');
    var title = qs('[data-role="demo-card-title"]');
    var sub = qs('[data-role="demo-card-sub"]');
    var icon = qs('[data-role="demo-card-icon"]');
    var shield = qs('.guide-shield-ring');

    if (card) card.classList.add('cleared');
    if (shield) shield.classList.add('boost');
    if (title) title.textContent = 'Cleared · Calm +15 XP';
    if (sub) sub.textContent = 'Nice! Your streak stays glowing';
    if (icon) icon.textContent = '✓';

    triggerGuideSparkBurst();
    chime(660, 0.08);
    schedule(function () { chime(920, 0.14); }, 85);

    schedule(function () {
      state.demoCleared = false;
      if (card) card.classList.remove('cleared');
      if (shield) shield.classList.remove('boost');
      if (title) title.textContent = 'Car Road Tax';
      if (sub) sub.textContent = 'Tap to clear · RM90';
      if (icon) icon.textContent = '→';
    }, 1500);
  }

  function renderSlide(idx) {
    var total = SLIDES.length;
    var clamped = Math.max(0, Math.min(total - 1, idx));
    state.slideIndex = clamped;

    var track = qs('[data-role="slides-track"]');
    if (track) {
      track.style.transform = 'translateX(-' + (clamped * 100) + '%)';
    }

    qsa('.slide').forEach(function (el, i) {
      var isActive = i === clamped;
      el.classList.toggle('active', isActive);
      el.setAttribute('aria-hidden', isActive ? 'false' : 'true');
    });

    qsa('.dots .dot').forEach(function (dot, i) {
      var isActive = i === clamped;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    var backBtn = qs('[data-action="back"]');
    if (backBtn) {
      backBtn.style.display = clamped > 0 ? '' : 'none';
    }

    var nextBtn = qs('[data-action="next"]');
    if (nextBtn) {
      nextBtn.textContent = clamped === total - 1 ? 'Enter LIFE' : 'Next';
    }
  }

  function showPanel(panelName) {
    state.view = panelName;
    var login = qs('[data-panel="login"]');
    var onboarding = qs('[data-panel="onboarding"]');

    if (state.root) {
      state.root.classList.toggle('guide-mode', panelName === 'onboarding');
    }

    if (login) {
      var showLogin = panelName === 'login';
      login.style.display = showLogin ? '' : 'none';
      login.classList.toggle('active', showLogin);
    }
    if (onboarding) {
      var showOnb = panelName === 'onboarding';
      onboarding.style.display = showOnb ? '' : 'none';
      onboarding.classList.toggle('active', showOnb);
    }

    if (panelName === 'onboarding') {
      renderSlide(0);
    }
  }

  function showAuthStep(stepName) {
    state.step = stepName;
    var createPane = qs('[data-step-pane="create"]');
    var pinPane = qs('[data-step-pane="pin"]');
    var stepWrap = qs('[data-role="pin-step-wrap"]');
    var stepBadge = qs('[data-role="pin-step-badge"]');
    var heading = qs('[data-role="pin-heading"]');
    var status = qs('[data-role="pin-status"]');
    var createdBadge = qs('[data-role="created-badge"]');
    var btnChange = qs('[data-role="btn-change-name"]');
    var btnReset = qs('[data-role="btn-reset-account"]');
    var bioKey = qs('[data-pin-key="bio"]');

    if (createdBadge) createdBadge.style.display = 'none';

    if (stepName === 'create') {
      if (createPane) createPane.style.display = '';
      if (pinPane) pinPane.style.display = 'none';
      var nameInput = qs('input[name="account-name"]');
      if (nameInput) {
        nameInput.value = state.draftName || '';
      }
      return;
    }

    if (createPane) createPane.style.display = 'none';
    if (pinPane) pinPane.style.display = '';
    resetPin();

    if (stepName === 'create-pin') {
      if (stepWrap) stepWrap.style.display = 'flex';
      if (stepBadge) stepBadge.textContent = 'Step 2 of 2';
      if (heading) heading.textContent = 'Create your PIN';
      if (status) status.textContent = 'Pick 4 digits for ' + (state.draftName || 'your account');
      if (btnChange) btnChange.style.display = '';
      if (btnReset) btnReset.style.display = 'none';
      if (bioKey) {
        bioKey.disabled = true;
        bioKey.style.opacity = '0.35';
      }
    } else {
      var acct = getSavedAccount();
      var displayName = acct ? acct.name : 'back';
      if (stepWrap) stepWrap.style.display = 'none';
      if (heading) heading.textContent = 'Welcome back, ' + displayName;
      if (status) status.textContent = 'Enter your 4-digit PIN';
      if (btnChange) btnChange.style.display = 'none';
      if (btnReset) btnReset.style.display = '';
      if (bioKey) {
        bioKey.disabled = false;
        bioKey.style.opacity = '';
      }
    }
  }

  function updatePinDots(isError, isSuccess) {
    qsa('.pin-dot').forEach(function (dot, i) {
      dot.classList.toggle('filled', i < state.pinBuffer.length);
      dot.classList.toggle('error', Boolean(isError));
      dot.classList.toggle('success', Boolean(isSuccess));
    });
  }

  function resetPin() {
    state.pinBuffer = '';
    state.pinLocked = false;
    var dotsWrap = qs('[data-role="pin-dots"]');
    if (dotsWrap) dotsWrap.classList.remove('shake');
    var status = qs('[data-role="pin-status"]');
    if (status) {
      if (state.step === 'create-pin') {
        status.textContent = 'Pick 4 digits for ' + (state.draftName || 'your account');
      } else {
        status.textContent = 'Enter your 4-digit PIN';
      }
    }
    updatePinDots(false, false);
  }

  function handlePinInput(val) {
    if (!state.locked || state.bioOpen || state.pinLocked) return;
    if (state.step === 'create') return;

    if (val === 'bio') {
      if (state.step === 'unlock-pin') {
        openBiometric();
      }
      return;
    }

    if (val === 'back') {
      if (state.pinBuffer.length > 0) {
        state.pinBuffer = state.pinBuffer.slice(0, -1);
        chime(340, 0.045);
        updatePinDots(false, false);
      }
      return;
    }

    if (!/^\d$/.test(val) || state.pinBuffer.length >= 4) return;

    state.pinBuffer += val;
    chime(480 + state.pinBuffer.length * 55, 0.05);
    updatePinDots(false, false);

    if (state.pinBuffer.length === 4) {
      if (state.step === 'create-pin') {
        // Creating a brand-new account PIN
        state.pinLocked = true;
        var newName = state.draftName || 'Member';
        saveAccount(newName, state.pinBuffer);
        updatePinDots(false, true);

        var createdBadge = qs('[data-role="created-badge"]');
        var statusNew = qs('[data-role="pin-status"]');
        if (createdBadge) createdBadge.style.display = 'inline-flex';
        if (statusNew) statusNew.textContent = 'Saved for ' + newName;

        chime(660, 0.09);
        schedule(function () { chime(880, 0.14); }, 90);
        schedule(function () {
          completeAuth(newName, true);
        }, 650);
        return;
      }

      // Returning user unlock
      var acct = getSavedAccount();
      var expected = acct ? acct.pin : '';
      if (expected && state.pinBuffer === expected) {
        state.pinLocked = true;
        updatePinDots(false, true);
        var statusOk = qs('[data-role="pin-status"]');
        if (statusOk) statusOk.textContent = 'Unlocked ✓';
        chime(660, 0.09);
        schedule(function () { chime(880, 0.14); }, 90);
        schedule(function () {
          completeAuth(acct.name, false);
        }, 320);
      } else {
        state.pinLocked = true;
        updatePinDots(true, false);
        var dotsWrap = qs('[data-role="pin-dots"]');
        var statusErr = qs('[data-role="pin-status"]');
        if (dotsWrap) {
          dotsWrap.classList.remove('shake');
          void dotsWrap.offsetWidth;
          dotsWrap.classList.add('shake');
        }
        if (statusErr) {
          statusErr.textContent = 'Wrong PIN — try again';
        }
        chime(190, 0.18);
        schedule(function () {
          resetPin();
        }, 620);
      }
    }
  }

  function openBiometric() {
    if (!state.locked || state.bioOpen) return;
    state.bioOpen = true;

    var acct = getSavedAccount();
    var displayName = acct ? acct.name : 'Member';

    var overlay = qs('[data-role="bio-overlay"]');
    var sensor = qs('[data-role="bio-sensor"]');
    var title = qs('[data-role="bio-title"]');
    var status = qs('[data-role="bio-status"]');

    if (!overlay) return;
    overlay.style.display = '';
    overlay.classList.add('active');
    overlay.classList.remove('unlocked');
    overlay.setAttribute('aria-hidden', 'false');

    if (sensor) {
      sensor.innerHTML = BIO_FINGERPRINT_SVG;
      sensor.classList.remove('unlocked');
    }
    if (title) title.textContent = 'Scanning Fingerprint…';
    if (status) status.textContent = 'Verifying your identity';

    chime(520, 0.08);

    schedule(function () {
      if (!state.bioOpen) return;
      overlay.classList.add('unlocked');
      if (sensor) {
        sensor.innerHTML = BIO_CHECK_SVG;
        sensor.classList.add('unlocked');
      }
      if (title) title.textContent = 'Unlocked';
      if (status) status.textContent = 'Welcome back, ' + displayName;
      chime(740, 0.09);
      schedule(function () { chime(988, 0.15); }, 95);

      schedule(function () {
        if (!state.bioOpen) return;
        closeBiometric();
        completeAuth(displayName, false);
      }, 620);
    }, 1050);
  }

  function closeBiometric() {
    state.bioOpen = false;
    var overlay = qs('[data-role="bio-overlay"]');
    if (overlay) {
      overlay.classList.remove('active', 'unlocked');
      overlay.setAttribute('aria-hidden', 'true');
      overlay.style.display = 'none';
    }
    clearTimers();
  }

  function completeAuth(userName, isNewAccount) {
    var cleanName = String(userName || '').trim() || 'Guest';
    clearTimers();
    state.bioOpen = false;
    state.pendingUser = cleanName;
    state.guideFromApp = false;

    if (isNewAccount || !hasSeenGuide()) {
      showPanel('onboarding');
      return;
    }

    finishUnlock(cleanName);
  }

  function finishUnlock(userName) {
    var acct = getSavedAccount();
    var fallback = acct ? acct.name : 'Guest';
    var cleanName = String(userName || state.pendingUser || fallback).trim() || 'Guest';
    var wasFromApp = state.guideFromApp;

    clearTimers();
    state.bioOpen = false;
    state.guideFromApp = false;
    state.pendingUser = null;
    state.locked = false;

    if (state.root) {
      state.root.classList.add('unlocking');
      schedule(function () {
        if (state.root) {
          state.root.classList.remove('guide-mode');
          state.root.classList.add('hidden');
          state.root.style.display = 'none';
        }
      }, 240);
    }

    if (!wasFromApp && typeof state.onUnlock === 'function') {
      try {
        state.onUnlock(cleanName);
      } catch (e) {
        // ignore callback errors
      }
    }
  }

  function showLockOverlay() {
    clearTimers();
    state.locked = true;
    state.guideFromApp = false;
    state.pendingUser = null;
    state.bioOpen = false;
    state.pinBuffer = '';
    state.pinLocked = false;

    if (!state.root) return;
    state.root.classList.remove('hidden', 'unlocking');
    state.root.style.display = '';

    var bio = qs('[data-role="bio-overlay"]');
    if (bio) {
      bio.classList.remove('active', 'unlocked');
      bio.style.display = 'none';
      bio.setAttribute('aria-hidden', 'true');
    }

    showPanel('login');
    var acct = getSavedAccount();
    showAuthStep(acct ? 'unlock-pin' : 'create');
  }

  function openGuideOverlay() {
    clearTimers();
    state.guideFromApp = !state.locked;
    state.demoCleared = false;

    if (!state.root && state.container) {
      state.container.innerHTML = buildMarkup();
      state.root = state.container.querySelector('.login-view');
      bindEvents();
    }
    if (!state.root) return;

    var card = qs('[data-action="demo-clear"]');
    var shield = qs('.guide-shield-ring');
    var title = qs('[data-role="demo-card-title"]');
    var sub = qs('[data-role="demo-card-sub"]');
    var icon = qs('[data-role="demo-card-icon"]');
    var sparks = qs('[data-role="guide-sparks"]');
    if (card) card.classList.remove('cleared');
    if (shield) shield.classList.remove('boost');
    if (title) title.textContent = 'Car Road Tax';
    if (sub) sub.textContent = 'Tap to clear · RM90';
    if (icon) icon.textContent = '→';
    if (sparks) sparks.innerHTML = '';

    state.root.classList.remove('hidden', 'unlocking');
    state.root.style.display = '';

    var bio = qs('[data-role="bio-overlay"]');
    if (bio) {
      bio.classList.remove('active', 'unlocked');
      bio.style.display = 'none';
      bio.setAttribute('aria-hidden', 'true');
    }

    showPanel('onboarding');
  }

  function bindEvents() {
    if (!state.root) return;

    state.root.addEventListener('click', function (e) {
      var target = e.target;

      var dotBtn = target.closest('[data-dot]');
      if (dotBtn) {
        chime(440, 0.04);
        renderSlide(parseInt(dotBtn.getAttribute('data-dot'), 10));
        return;
      }

      var pinBtn = target.closest('[data-pin-key]');
      if (pinBtn) {
        if (pinBtn.disabled) return;
        pinBtn.classList.add('pressed');
        global.setTimeout(function () { pinBtn.classList.remove('pressed'); }, 120);
        handlePinInput(pinBtn.getAttribute('data-pin-key'));
        return;
      }

      var actionBtn = target.closest('[data-action]');
      if (actionBtn) {
        var action = actionBtn.getAttribute('data-action');
        if (action === 'demo-clear') {
          handleDemoCardClear();
        } else if (action === 'back') {
          chime(420, 0.045);
          if (state.slideIndex > 0) {
            renderSlide(state.slideIndex - 1);
          }
        } else if (action === 'next') {
          chime(500, 0.055);
          if (state.slideIndex < SLIDES.length - 1) {
            renderSlide(state.slideIndex + 1);
          } else {
            markGuideSeen();
            var acctN = getSavedAccount();
            finishUnlock(state.pendingUser || (acctN ? acctN.name : 'Guest'));
          }
        } else if (action === 'skip') {
          chime(390, 0.05);
          markGuideSeen();
          var acctS = getSavedAccount();
          finishUnlock(state.pendingUser || (acctS ? acctS.name : 'Guest'));
        } else if (action === 'change-name') {
          chime(360, 0.045);
          showAuthStep('create');
        } else if (action === 'reset-account') {
          chime(340, 0.05);
          clearAccount();
          state.draftName = '';
          showAuthStep('create');
        } else if (action === 'bio-cancel') {
          chime(320, 0.05);
          closeBiometric();
        } else if (action === 'guest') {
          chime(600, 0.08);
          completeAuth('Guest', false);
        }
        return;
      }

      var bioOverlay = qs('[data-role="bio-overlay"]');
      if (bioOverlay && target === bioOverlay) {
        closeBiometric();
      }
    });

    var createForm = qs('form[data-step-pane="create"]');
    if (createForm) {
      createForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var nameInput = createForm.querySelector('input[name="account-name"]');
        var raw = nameInput ? nameInput.value.trim() : '';
        if (!raw) {
          if (nameInput) {
            nameInput.focus();
            nameInput.classList.remove('shake');
            void nameInput.offsetWidth;
            nameInput.classList.add('shake');
          }
          chime(210, 0.12);
          return;
        }
        state.draftName = raw;
        chime(560, 0.07);
        showAuthStep('create-pin');
      });
    }

    var viewport = qs('[data-role="slides-viewport"]');
    if (viewport) {
      viewport.addEventListener('touchstart', function (e) {
        if (e.touches && e.touches[0]) state.touchStartX = e.touches[0].clientX;
      }, { passive: true });

      viewport.addEventListener('touchend', function (e) {
        if (state.touchStartX === null || !e.changedTouches || !e.changedTouches[0]) return;
        var dx = e.changedTouches[0].clientX - state.touchStartX;
        state.touchStartX = null;
        if (Math.abs(dx) > 40) {
          if (dx < 0 && state.slideIndex < SLIDES.length - 1) {
            renderSlide(state.slideIndex + 1);
          } else if (dx > 0 && state.slideIndex > 0) {
            renderSlide(state.slideIndex - 1);
          }
        }
      }, { passive: true });
    }

    if (state.keyHandler) {
      global.document.removeEventListener('keydown', state.keyHandler);
    }
    state.keyHandler = function (e) {
      if (state.bioOpen && e.key === 'Escape') {
        closeBiometric();
        return;
      }
      if (!state.locked) {
        if (state.view === 'onboarding' && e.key === 'Escape' && state.guideFromApp) {
          var acctE = getSavedAccount();
          finishUnlock(acctE ? acctE.name : 'Guest');
        }
        return;
      }
      if (state.view !== 'login' || (state.step !== 'create-pin' && state.step !== 'unlock-pin')) return;
      if (/^\d$/.test(e.key)) {
        handlePinInput(e.key);
      } else if (e.key === 'Backspace') {
        handlePinInput('back');
      }
    };
    global.document.addEventListener('keydown', state.keyHandler);
  }

  var AuthUI = {
    init: function (options) {
      var opts = options || {};
      var container = resolveContainer(opts.container);
      if (!container) {
        throw new Error('AuthUI.init requires a valid container element.');
      }

      clearTimers();
      clearSplashTimers();
      state.container = container;
      state.onUnlock = typeof opts.onUnlock === 'function' ? opts.onUnlock : null;
      state.onChime = typeof opts.onChime === 'function' ? opts.onChime : null;
      state.locked = true;
      state.slideIndex = 0;
      state.pendingUser = null;
      state.guideFromApp = false;
      state.demoCleared = false;
      state.draftName = '';
      state.pinBuffer = '';
      state.pinLocked = false;
      state.bioOpen = false;

      container.innerHTML = buildMarkup();
      state.root = container.querySelector('.login-view');

      bindEvents();
      showPanel('login');
      var acct = getSavedAccount();
      showAuthStep(acct ? 'unlock-pin' : 'create');
      playSplash();
      return AuthUI;
    },

    playSplash: function () {
      playSplash();
    },

    lock: function () {
      if (!state.root && state.container) {
        state.container.innerHTML = buildMarkup();
        state.root = state.container.querySelector('.login-view');
        bindEvents();
      }
      showLockOverlay();
    },

    showGuide: function () {
      openGuideOverlay();
    },

    isLocked: function () {
      return Boolean(state.locked);
    }
  };

  global.AuthUI = AuthUI;
})(window);
