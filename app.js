/* LIFE — Core Interactive App Shell
 * Classic browser JS (NO ES module imports/exports; works over file:// in Chrome).
 * Integrates window.AuthUI (auth.js) and window.ExtraViews (features.js).
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'lar_app_state_v2';

  var CURRENCY_MAP = {
    MYR: { symbol: 'RM', locale: 'en-MY', rate: 1 },
    USD: { symbol: '$', locale: 'en-US', rate: 0.22 },
    SGD: { symbol: 'S$', locale: 'en-SG', rate: 0.30 },
    EUR: { symbol: '€', locale: 'de-DE', rate: 0.21 }
  };

  var CATEGORY_ICONS = {
    Utilities: '⚡',
    Vehicle: '🚗',
    Insurance: '🛡️',
    Telco: '📡',
    Housing: '🏠',
    Finance: '💳',
    Documents: '🛂',
    Tech: '💻',
    Health: '🏥'
  };

  var MY_PRESETS = [
    { label: '⚡ TNB Bill', title: 'TNB Electricity Bill', category: 'Utilities', cost: 165, recurrence: 'monthly', leadDays: 5, provider: 'Tenaga Nasional', priority: 'high', payMethod: 'Manual FPX', autopay: false, url: 'https://www.mytnb.com.my' },
    { label: '🚗 Road Tax', title: 'Car Road Tax & Insurance', category: 'Vehicle', cost: 1280, recurrence: 'yearly', leadDays: 30, provider: 'JPJ / Etiqa', priority: 'high', payMethod: 'Manual FPX', autopay: false, url: 'https://public.jpj.gov.my' },
    { label: '📡 Unifi Fibre', title: 'Home Fibre 300Mbps', category: 'Telco', cost: 139, recurrence: 'monthly', leadDays: 5, provider: 'TM Unifi', priority: 'normal', payMethod: 'Auto-Debit', autopay: true, url: 'https://unifi.com.my' },
    { label: '🏠 Cukai Pintu', title: 'Assessment Tax (Cukai Pintu)', category: 'Housing', cost: 420, recurrence: 'semi-annual', leadDays: 14, provider: 'MBPJ / DBKL', priority: 'normal', payMethod: 'Manual FPX', autopay: false, url: '' },
    { label: '💧 Water Bill', title: 'Air Selangor Water Bill', category: 'Utilities', cost: 32, recurrence: 'monthly', leadDays: 5, provider: 'Air Selangor', priority: 'normal', payMethod: 'TNG eWallet', autopay: false, url: 'https://www.airselangor.com' },
    { label: '🛂 Passport', title: 'Malaysian Passport Renewal', category: 'Documents', cost: 200, recurrence: 'once', leadDays: 60, provider: 'JIM', priority: 'high', payMethod: 'Manual FPX', autopay: false, url: 'https://imigresen-online.imi.gov.my' },
    { label: '📱 Postpaid Plan', title: 'Mobile Postpaid Plan', category: 'Telco', cost: 98, recurrence: 'monthly', leadDays: 3, provider: 'CelcomDigi / Maxis', priority: 'normal', payMethod: 'Auto-Debit', autopay: true, url: '' },
    { label: '🔑 House Rent', title: 'Monthly House Rent', category: 'Housing', cost: 1500, recurrence: 'monthly', leadDays: 5, provider: 'Landlord', priority: 'high', payMethod: 'Maybank', autopay: false, url: '' },
    { label: '🔧 Car Service', title: 'Scheduled Car Service', category: 'Vehicle', cost: 380, recurrence: 'semi-annual', leadDays: 14, provider: 'Service Centre', priority: 'normal', payMethod: 'Credit Card', autopay: false, url: '' },
    { label: '🏥 Medical Card', title: 'Medical Takaful / Insurance', category: 'Insurance', cost: 210, recurrence: 'monthly', leadDays: 7, provider: 'AIA / PruBSN', priority: 'high', payMethod: 'Auto-Debit', autopay: true, url: '' },
    { label: '🚿 Indah Water', title: 'Indah Water Sewerage', category: 'Utilities', cost: 48, recurrence: 'semi-annual', leadDays: 14, provider: 'IWK', priority: 'low', payMethod: 'Manual FPX', autopay: false, url: 'https://www.iwk.com.my' },
    { label: '🎬 Streaming', title: 'Streaming Bundle (Netflix / Spotify)', category: 'Tech', cost: 65, recurrence: 'monthly', leadDays: 3, provider: 'Netflix / Spotify', priority: 'low', payMethod: 'Credit Card', autopay: true, url: '' },
    { label: '🪪 Driving License', title: 'Driving License (CDL) Renewal', category: 'Documents', cost: 30, recurrence: 'yearly', leadDays: 30, provider: 'JPJ / MyJPJ', priority: 'normal', payMethod: 'TNG eWallet', autopay: false, url: 'https://public.jpj.gov.my' },
    { label: '💳 Credit Card', title: 'Credit Card Statement Due', category: 'Finance', cost: 850, recurrence: 'monthly', leadDays: 5, provider: 'Maybank / CIMB', priority: 'high', payMethod: 'Maybank', autopay: false, url: '' }
  ];

  var DIGEST_TIPS = [
    'Swipe right on any card to complete it — earn +25 XP and keep your Calm Score high.',
    'Swipe left on a low-priority bill to snooze it by +7 days.',
    'Tap any glowing blip on the live radar sweep to jump straight to that item.',
    'Try "+ Add" → "AI Scan Bill" to extract due dates and RM amounts automatically.',
    'Flip any card in the Vault tab to reveal policy numbers and one-tap Copy.',
    'Check Insights to test the Buffer % slider on your 12-month RM forecast.'
  ];

  /* ------------------------------------------------------------------------ */
  /*  Date & Formatting Helpers                                               */
  /* ------------------------------------------------------------------------ */
  function startOfDay(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function addDaysIso(offset) {
    var d = startOfDay(new Date());
    d.setDate(d.getDate() + offset);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function parseIsoDate(iso) {
    if (!iso) return startOfDay(new Date());
    var parts = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (parts) {
      return new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]));
    }
    var parsed = new Date(iso);
    return isNaN(parsed.getTime()) ? startOfDay(new Date()) : startOfDay(parsed);
  }

  function daysUntil(iso) {
    var today = startOfDay(new Date());
    var target = parseIsoDate(iso);
    return Math.round((target.getTime() - today.getTime()) / 86400000);
  }

  function formatShortDate(iso) {
    var d = parseIsoDate(iso);
    return d.toLocaleDateString('en-MY', { day: 'numeric', month: 'short' });
  }

  function formatDueLabel(du) {
    if (du < 0) return Math.abs(du) + 'd overdue';
    if (du === 0) return 'Due today';
    if (du === 1) return 'Tomorrow';
    return 'In ' + du + 'd';
  }

  function urgencyBucket(du) {
    if (du <= 3) return 'act';
    if (du <= 14) return 'up';
    return 'lat';
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    return (prefix || 'id') + '_' + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
  }

  /* ------------------------------------------------------------------------ */
  /*  Default Seed State (Malaysian RM Context)                               */
  /* ------------------------------------------------------------------------ */
  var SUN_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  var MOON_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function createDefaultState() {
    return {
      userName: 'Niko',
      currency: 'MYR',
      monthlyIncome: 4500,
      dark: false,
      atmosphere: 'auto',
      sound: true,
      xp: 140,
      streak: 6,
      items: [
        {
          id: 'it_tnb',
          title: 'TNB Electricity Bill',
          category: 'Utilities',
          dueDateIso: addDaysIso(-1),
          leadDays: 5,
          recurrence: 'monthly',
          estimatedCost: 168.40,
          provider: 'Tenaga Nasional',
          notes: 'Account #2201-8841-9902 · Auto-pay disabled',
          completed: false
        },
        {
          id: 'it_unifi',
          title: 'Unifi Home Fibre 300Mbps',
          category: 'Telco',
          dueDateIso: addDaysIso(2),
          leadDays: 5,
          recurrence: 'monthly',
          estimatedCost: 139,
          provider: 'TM Unifi',
          notes: 'Monthly broadband bill for Shah Alam home',
          completed: false
        },
        {
          id: 'it_roadtax',
          title: 'Honda City Road Tax & Takaful',
          category: 'Vehicle',
          dueDateIso: addDaysIso(6),
          leadDays: 30,
          recurrence: 'yearly',
          estimatedCost: 1245,
          provider: 'JPJ / Etiqa',
          notes: 'Plate VKL 4821 · Check NCD 55% before renewal',
          completed: false
        },
        {
          id: 'it_cukai',
          title: 'Assessment Tax (Cukai Pintu)',
          category: 'Housing',
          dueDateIso: addDaysIso(12),
          leadDays: 14,
          recurrence: 'semi-annual',
          estimatedCost: 420,
          provider: 'MBPJ',
          notes: 'First half assessment cycle',
          completed: false
        },
        {
          id: 'it_dental',
          title: 'Annual Dental Check-up',
          category: 'Health',
          dueDateIso: addDaysIso(18),
          leadDays: 7,
          recurrence: 'yearly',
          estimatedCost: 220,
          provider: 'Klinik Pergigian Damai',
          notes: 'Claimable under medical relief',
          completed: false
        },
        {
          id: 'it_laptop',
          title: 'MacBook Pro Warranty Renewal',
          category: 'Tech',
          dueDateIso: addDaysIso(24),
          leadDays: 14,
          recurrence: 'yearly',
          estimatedCost: 499,
          provider: 'AppleCare+',
          notes: 'Serial: C02Y91K8MD6R',
          completed: false
        },
        {
          id: 'it_water',
          title: 'Air Selangor Water Bill',
          category: 'Utilities',
          dueDateIso: addDaysIso(3),
          leadDays: 5,
          recurrence: 'monthly',
          estimatedCost: 34.50,
          provider: 'Air Selangor',
          notes: 'Paid monthly via JomPAY',
          completed: false
        },
        {
          id: 'it_passport',
          title: 'Malaysian Passport Renewal',
          category: 'Documents',
          dueDateIso: addDaysIso(58),
          leadDays: 60,
          recurrence: 'once',
          estimatedCost: 200,
          provider: 'Jabatan Imigresen',
          notes: 'Renew before Bali trip',
          completed: false
        }
      ],
      history: [
        {
          id: 'hist_1',
          title: 'Indah Water Sewerage',
          category: 'Utilities',
          dueDateIso: addDaysIso(-12),
          completedAt: addDaysIso(-13),
          estimatedCost: 48,
          recurrence: 'semi-annual',
          provider: 'IWK',
          notes: 'Paid via online banking',
          completed: true
        }
      ],
      vaultItems: [
        {
          id: 'v_roadtax',
          title: 'Road Tax & Takaful',
          subtitle: 'Honda City · VKL 4821',
          type: 'roadtax',
          label: 'JPJ / Etiqa',
          number: 'ETQ-2026-88412-MY',
          expiry: addDaysIso(195)
        },
        {
          id: 'v_warranty',
          title: 'Laptop Warranty',
          subtitle: 'MacBook Pro 14" · AppleCare+',
          type: 'warranty',
          label: 'Tech Protection',
          number: 'C02Y91K8MD6R',
          expiry: addDaysIso(320)
        },
        {
          id: 'v_passport',
          title: 'Malaysian Passport',
          subtitle: 'Primary Travel Document',
          type: 'passport',
          label: 'JIM Malaysia',
          number: 'A58291403',
          expiry: addDaysIso(420)
        },
        {
          id: 'v_fibre',
          title: 'Home Fibre Account',
          subtitle: 'TM Unifi 300Mbps',
          type: 'fibre',
          label: 'Broadband',
          number: '1009-4482-7710',
          expiry: addDaysIso(2)
        }
      ]
    };
  }

  /* ------------------------------------------------------------------------ */
  /*  State & Persistence                                                     */
  /* ------------------------------------------------------------------------ */
  var state = loadState();
  var activeTab = 'radar';
  var activeCategory = 'All';
  var searchQuery = '';
  var tipIndex = 0;
  var tipTimer = null;
  var snackTimer = null;
  var audioCtx = null;
  var lastSweepAngle = 0;
  var blipMeta = []; // [{ id, angle, pingedAt }]

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.items)) {
          var base = createDefaultState();
          return Object.assign({}, base, parsed, {
            items: parsed.items,
            history: Array.isArray(parsed.history) ? parsed.history : [],
            vaultItems: Array.isArray(parsed.vaultItems) ? parsed.vaultItems : base.vaultItems
          });
        }
      }
    } catch (e) {
      // ignore localStorage read errors
    }
    return createDefaultState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore quota/file:// restrictions
    }
  }

  function formatMoney(amountMYR) {
    var cfg = CURRENCY_MAP[state.currency] || CURRENCY_MAP.MYR;
    var val = Number(amountMYR) || 0;
    var converted = val * cfg.rate;
    var formatted = converted.toLocaleString(cfg.locale, {
      minimumFractionDigits: converted % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
    return cfg.symbol + ' ' + formatted;
  }

  /* ------------------------------------------------------------------------ */
  /*  Audio Chime & Confetti                                                  */
  /* ------------------------------------------------------------------------ */
  function playChime(freq, dur) {
    if (!state.sound) return;
    try {
      var AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      if (!audioCtx) audioCtx = new AudioCtor();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq || 587.33, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.11, audioCtx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (dur || 0.24));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (dur || 0.25) + 0.02);
    } catch (e) {
      // ignore Web Audio blocks
    }
  }

  function spawnConfetti(originEl) {
    var layer = document.getElementById('confettiLayer');
    var phone = document.getElementById('phoneFrame');
    if (!layer || !phone) return;
    var pRect = phone.getBoundingClientRect();
    var x = pRect.width / 2;
    var y = pRect.height * 0.42;
    if (originEl && originEl.getBoundingClientRect) {
      var r = originEl.getBoundingClientRect();
      x = r.left - pRect.left + r.width / 2;
      y = r.top - pRect.top + r.height / 2;
    }
    var colors = ['#1f7a7e', '#c4573a', '#eab94f', '#2e9a6c', '#66c6ca', '#7ecbd0'];
    for (var i = 0; i < 20; i++) {
      var spark = document.createElement('span');
      spark.className = 'spark';
      var angle = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.45;
      var dist = 44 + Math.random() * 68;
      spark.style.left = x + 'px';
      spark.style.top = y + 'px';
      spark.style.setProperty('--spark-color', colors[i % colors.length]);
      spark.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
      spark.style.setProperty('--dy', Math.round(Math.sin(angle) * dist - 18) + 'px');
      layer.appendChild(spark);
      setTimeout((function (node) {
        return function () { node.remove(); };
      })(spark), 850);
    }
  }

  /* ------------------------------------------------------------------------ */
  /*  Snackbar                                                                */
  /* ------------------------------------------------------------------------ */
  function showSnackbar(msg, actionLabel, onAction) {
    var bar = document.getElementById('snackbar');
    var text = document.getElementById('snackbarText');
    var btn = document.getElementById('snackbarAction');
    if (!bar || !text || !btn) return;
    text.textContent = msg;
    if (actionLabel && typeof onAction === 'function') {
      btn.textContent = actionLabel;
      btn.classList.remove('hidden');
      btn.onclick = function () {
        bar.classList.remove('show');
        onAction();
      };
    } else {
      btn.classList.add('hidden');
      btn.onclick = null;
    }
    bar.classList.add('show');
    if (snackTimer) clearTimeout(snackTimer);
    snackTimer = setTimeout(function () {
      bar.classList.remove('show');
    }, 3600);
  }

  /* ------------------------------------------------------------------------ */
  /*  Theme & Time-of-Day Atmosphere                                          */
  /* ------------------------------------------------------------------------ */
  function resolveAtmosphere() {
    if (state.atmosphere && state.atmosphere !== 'auto') return state.atmosphere;
    var h = new Date().getHours();
    if (h >= 5 && h < 11) return 'morning';
    if (h >= 11 && h < 18) return 'day';
    return 'night';
  }

  function applyThemeAndAtmosphere() {
    var body = document.body;
    body.classList.toggle('dark', !!state.dark);
    body.classList.remove('atmosphere-morning', 'atmosphere-day', 'atmosphere-night');
    var atmos = resolveAtmosphere();
    body.classList.add('atmosphere-' + atmos);

    var btnTheme = document.getElementById('btnTheme');
    var tbTheme = document.getElementById('tbThemeBtn');
    if (btnTheme) btnTheme.innerHTML = state.dark ? SUN_SVG : MOON_SVG;
    if (tbTheme) tbTheme.textContent = state.dark ? '☀️ Light' : '🌙 Dark';

    var tbAtmos = document.getElementById('tbAtmosBtn');
    if (tbAtmos) {
      var atmosLabels = { morning: '🌅 Morning', day: '☀️ Day', night: '🌃 Night' };
      tbAtmos.textContent = atmosLabels[atmos] || '☀️ Day';
    }

    var greetWord = atmos === 'morning' ? 'Good morning' : atmos === 'night' ? 'Good evening' : 'Good day';
    var greetingEl = document.getElementById('heroGreeting');
    if (greetingEl) greetingEl.textContent = greetWord + ', ' + (state.userName || 'Niko');

    var clockEl = document.getElementById('statusClock');
    if (clockEl) {
      var now = new Date();
      clockEl.textContent = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    }
  }

  function toggleDark() {
    state.dark = !state.dark;
    saveState();
    applyThemeAndAtmosphere();
    playChime(state.dark ? 420 : 620, 0.12);
  }

  function cycleAtmosphere() {
    var order = ['morning', 'day', 'night'];
    var cur = resolveAtmosphere();
    state.atmosphere = order[(order.indexOf(cur) + 1) % order.length];
    saveState();
    applyThemeAndAtmosphere();
    showSnackbar('Atmosphere: ' + state.atmosphere.charAt(0).toUpperCase() + state.atmosphere.slice(1));
  }

  /* ------------------------------------------------------------------------ */
  /*  Calm Score & Notification Badge                                         */
  /* ------------------------------------------------------------------------ */
  function getActiveItems() {
    return state.items.filter(function (it) { return !it.completed; });
  }

  function computeCalmScore(active) {
    var score = 100;
    active.forEach(function (it) {
      var du = daysUntil(it.dueDateIso);
      if (du < 0) score -= 18;
      else if (du <= 3) score -= 8;
      else if (du <= 7) score -= 3;
    });
    return Math.max(12, Math.min(100, score));
  }

  function updateNotifBadge() {
    var badge = document.getElementById('notifBadge');
    if (!badge) return;
    var count = getActiveItems().filter(function (it) {
      return daysUntil(it.dueDateIso) <= 7;
    }).length;
    if (count > 0) {
      badge.textContent = count > 9 ? '9+' : String(count);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }

  /* ------------------------------------------------------------------------ */
  /*  Live Rotating Radar Sweep & Blip Sync                                   */
  /* ------------------------------------------------------------------------ */
  function renderRadarBlips(active) {
    var g = document.getElementById('radarBlips');
    if (!g) return;
    g.innerHTML = '';
    blipMeta = [];

    var sorted = active.slice().sort(function (a, b) {
      return daysUntil(a.dueDateIso) - daysUntil(b.dueDateIso);
    }).slice(0, 12);

    var svgNS = 'http://www.w3.org/2000/svg';
    sorted.forEach(function (it, idx) {
      var du = daysUntil(it.dueDateIso);
      var bucket = urgencyBucket(du);
      // Map days (0..60+) strictly inside outer ring (r=62 -> max blip center r=49)
      var norm = Math.max(0, Math.min(1, du / 50));
      var radius = du < 0 ? 11 : 15 + norm * 34;
      // Golden-angle spread so blips don't overlap each other
      var angleDeg = (idx * 137.508 + 28) % 360;
      var rad = ((angleDeg - 90) * Math.PI) / 180;
      var cx = 70 + Math.cos(rad) * radius;
      var cy = 70 + Math.sin(rad) * radius;

      var circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('cx', cx.toFixed(1));
      circle.setAttribute('cy', cy.toFixed(1));
      circle.setAttribute('r', bucket === 'act' ? '3.4' : '2.8');
      circle.setAttribute('stroke', '#ffffff');
      circle.setAttribute('stroke-width', '0.9');
      circle.setAttribute('class', 'radar-blip ' + bucket);
      circle.setAttribute('data-blip-id', it.id);
      circle.setAttribute('tabindex', '0');
      circle.setAttribute('role', 'button');
      circle.setAttribute('aria-label', it.title + ' — ' + formatDueLabel(du));

      var titleEl = document.createElementNS(svgNS, 'title');
      titleEl.textContent = it.title + ' (' + formatDueLabel(du) + ')';
      circle.appendChild(titleEl);

      circle.addEventListener('click', function () {
        focusAndFlashCard(it.id);
      });
      circle.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          focusAndFlashCard(it.id);
        }
      });

      g.appendChild(circle);
      blipMeta.push({ id: it.id, angle: angleDeg, el: circle, lastPing: 0 });
    });
  }

  function startRadarLoop() {
    var sweepGroup = document.getElementById('sweepGroup');
    if (!sweepGroup) return;
    var startTs = performance.now();
    var PERIOD_MS = 4800;

    function tick(now) {
      var elapsed = (now - startTs) % PERIOD_MS;
      var angle = (elapsed / PERIOD_MS) * 360;
      sweepGroup.setAttribute('transform', 'rotate(' + angle.toFixed(1) + ' 70 70)');

      for (var i = 0; i < blipMeta.length; i++) {
        var b = blipMeta[i];
        var crossed =
          (lastSweepAngle <= angle && b.angle >= lastSweepAngle && b.angle <= angle) ||
          (lastSweepAngle > angle && (b.angle >= lastSweepAngle || b.angle <= angle));
        if (crossed && now - b.lastPing > 900) {
          b.lastPing = now;
          b.el.classList.remove('pinged');
          // Trigger reflow so animation restarts cleanly
          void b.el.getBoundingClientRect();
          b.el.classList.add('pinged');
        }
      }
      lastSweepAngle = angle;
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------ */
  /*  30-Day Horizon Strip                                                    */
  /* ------------------------------------------------------------------------ */
  function renderHorizon(active) {
    var strip = document.getElementById('horizonStrip');
    var countEl = document.getElementById('horizonCount');
    if (!strip || !countEl) return;

    var in30 = active.filter(function (it) {
      var du = daysUntil(it.dueDateIso);
      return du <= 30;
    });
    countEl.textContent = in30.length + ' due';

    var html =
      '<span class="horizon-tick" style="left:33.3%"></span>' +
      '<span class="horizon-tick" style="left:66.6%"></span>';

    in30.forEach(function (it) {
      var du = daysUntil(it.dueDateIso);
      var pct = Math.max(5, Math.min(95, (Math.max(0, du) / 30) * 90 + 5));
      var bucket = urgencyBucket(du);
      html +=
        '<button type="button" class="horizon-dot ' + bucket + '" ' +
        'style="left:' + pct.toFixed(1) + '%" ' +
        'data-horizon-id="' + escapeHtml(it.id) + '" ' +
        'title="' + escapeHtml(it.title + ' · ' + formatDueLabel(du)) + '" ' +
        'aria-label="' + escapeHtml(it.title) + '"></button>';
    });
    strip.innerHTML = html;

    strip.querySelectorAll('[data-horizon-id]').forEach(function (dot) {
      dot.addEventListener('click', function () {
        focusAndFlashCard(dot.getAttribute('data-horizon-id'));
      });
    });
  }

  /* ------------------------------------------------------------------------ */
  /*  Radar Tab Rendering                                                     */
  /* ------------------------------------------------------------------------ */
  function renderCategoryChips(active) {
    var wrap = document.getElementById('categoryChips');
    if (!wrap) return;
    var cats = ['All'];
    active.forEach(function (it) {
      var c = it.category || 'General';
      if (cats.indexOf(c) === -1) cats.push(c);
    });
    if (cats.indexOf(activeCategory) === -1) activeCategory = 'All';

    wrap.innerHTML = cats.map(function (c) {
      var isAct = c === activeCategory;
      var ico = c === 'All' ? '' : (CATEGORY_ICONS[c] ? CATEGORY_ICONS[c] + ' ' : '');
      return '<button type="button" class="chip' + (isAct ? ' active' : '') + '" data-cat="' + escapeHtml(c) + '" role="tab" aria-selected="' + isAct + '">' + ico + escapeHtml(c) + '</button>';
    }).join('');

    wrap.querySelectorAll('[data-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCategory = btn.getAttribute('data-cat');
        renderRadarTab();
      });
    });
  }

  function renderRadarTab() {
    var active = getActiveItems();
    var calm = computeCalmScore(active);
    var calmEl = document.getElementById('calmScoreNum');
    if (calmEl) calmEl.textContent = String(calm);

    var overdueCount = active.filter(function (it) { return daysUntil(it.dueDateIso) < 0; }).length;
    var soonCount = active.filter(function (it) {
      var d = daysUntil(it.dueDateIso);
      return d >= 0 && d <= 7;
    }).length;

    var summaryEl = document.getElementById('heroSummary');
    if (summaryEl) {
      if (overdueCount > 0) {
        summaryEl.textContent = overdueCount + ' overdue · ' + soonCount + ' due this week';
      } else if (soonCount > 0) {
        summaryEl.textContent = 'No overdue items · ' + soonCount + ' coming up this week';
      } else {
        summaryEl.textContent = 'Smooth horizon — nothing urgent this week.';
      }
    }

    var xpBadge = document.getElementById('xpBadge');
    if (xpBadge) {
      var rankInfo = (window.ExtraViews && typeof window.ExtraViews.getRankInfo === 'function')
        ? window.ExtraViews.getRankInfo(state.xp)
        : { rank: 'Scout', level: 2 };
      xpBadge.textContent = '🛡️ ' + rankInfo.rank + ' · ' + state.xp + ' XP';
    }

    var streakBadge = document.getElementById('streakBadge');
    if (streakBadge) streakBadge.textContent = '🔥 ' + state.streak + 'd';

    var total30 = active.filter(function (it) {
      return daysUntil(it.dueDateIso) <= 30;
    }).reduce(function (sum, it) {
      return sum + (Number(it.estimatedCost) || 0);
    }, 0);
    var totalPill = document.getElementById('heroTotalPill');
    if (totalPill) totalPill.textContent = formatMoney(total30);

    renderRadarBlips(active);
    renderHorizon(active);
    renderCategoryChips(active);
    updateNotifBadge();

    var q = searchQuery.trim().toLowerCase();
    var filtered = active.filter(function (it) {
      if (activeCategory !== 'All' && (it.category || 'General') !== activeCategory) return false;
      if (!q) return true;
      return (
        String(it.title || '').toLowerCase().indexOf(q) !== -1 ||
        String(it.category || '').toLowerCase().indexOf(q) !== -1 ||
        String(it.provider || '').toLowerCase().indexOf(q) !== -1 ||
        String(it.notes || '').toLowerCase().indexOf(q) !== -1
      );
    }).sort(function (a, b) {
      return daysUntil(a.dueDateIso) - daysUntil(b.dueDateIso);
    });

    var container = document.getElementById('radarListContainer');
    if (!container) return;

    if (!filtered.length) {
      container.innerHTML =
        '<div class="empty-state">' +
        '  <div style="font-size:28px;margin-bottom:6px;">😌</div>' +
        '  <div style="font-weight:800;color:var(--on-bg);">No matching reminders</div>' +
        '  <div style="margin-top:4px;">Try another filter or tap <strong>+ Add</strong> to create one.</div>' +
        '</div>';
      return;
    }

    var groups = [
      { key: 'act', title: 'Action Needed', items: [] },
      { key: 'up', title: 'Coming Up (≤14d)', items: [] },
      { key: 'lat', title: 'On the Horizon', items: [] }
    ];
    filtered.forEach(function (it) {
      var b = urgencyBucket(daysUntil(it.dueDateIso));
      if (b === 'act') groups[0].items.push(it);
      else if (b === 'up') groups[1].items.push(it);
      else groups[2].items.push(it);
    });

    var cardIdx = 0;
    container.innerHTML = groups.filter(function (g) { return g.items.length > 0; }).map(function (g) {
      return (
        '<div class="section-head">' +
        '  <span class="section-title">' + escapeHtml(g.title) + '</span>' +
        '  <span class="section-count">' + g.items.length + '</span>' +
        '</div>' +
        '<div class="item-list">' +
        g.items.map(function (it) {
          return renderItemRowHtml(it, cardIdx++);
        }).join('') +
        '</div>'
      );
    }).join('');

    bindCardInteractions(container);
  }

  function renderItemRowHtml(it, idx) {
    var du = daysUntil(it.dueDateIso);
    var bucket = urgencyBucket(du);
    var icon = CATEGORY_ICONS[it.category] || '📌';
    var cost = Number(it.estimatedCost) || 0;
    var recLabel = it.recurrence && it.recurrence !== 'once' ? it.recurrence : '';
    var delayIdx = typeof idx === 'number' ? idx : 0;
    return (
      '<div class="item-row" data-row-id="' + escapeHtml(it.id) + '" style="--i:' + delayIdx + ';">' +
      '  <div class="swipe-bg complete" aria-hidden="true"><span>✓ Complete (+25 XP)</span></div>' +
      '  <article class="item-card ' + bucket + (du < 0 ? ' overdue' : '') + '" data-card-id="' + escapeHtml(it.id) + '">' +
      '    <div class="item-icon" aria-hidden="true">' + icon + '</div>' +
      '    <div class="item-main">' +
      '      <div class="item-title">' + escapeHtml(it.title) + '</div>' +
      '      <div class="item-meta">' +
      '        <span>' + escapeHtml(it.provider || it.category || 'Admin') + '</span>' +
      '        <span>·</span>' +
      '        <span>' + escapeHtml(formatShortDate(it.dueDateIso)) + '</span>' +
      '      </div>' +
      '      <div class="item-badges">' +
      '        <span class="pill ' + bucket + '">' + escapeHtml(it.category || 'General') + '</span>' +
      (recLabel ? '<span class="pill">' + escapeHtml(recLabel) + '</span>' : '') +
      (it.priority === 'high' ? '<span class="pill priority-badge high">High</span>' : '') +
      (it.autopay ? '<span class="pill autopay-badge">Auto-pay</span>' : '') +
      '      </div>' +
      '      <div class="card-actions">' +
      '        <button type="button" class="card-btn" data-act="done" data-id="' + escapeHtml(it.id) + '">✓ Done</button>' +
      '        <button type="button" class="card-btn" data-act="snooze" data-id="' + escapeHtml(it.id) + '">Zz +7d</button>' +
      '        <button type="button" class="card-btn" data-act="edit" data-id="' + escapeHtml(it.id) + '">Edit</button>' +
      '      </div>' +
      '    </div>' +
      '    <div class="item-side">' +
      '      <span class="item-days">' + escapeHtml(formatDueLabel(du)) + '</span>' +
      (cost > 0 ? '<span class="item-cost">' + escapeHtml(formatMoney(cost)) + '</span>' : '') +
      '    </div>' +
      '  </article>' +
      '</div>'
    );
  }

  function bindCardInteractions(container) {
    // Action buttons inside cards
    container.querySelectorAll('[data-act]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var id = btn.getAttribute('data-id');
        var act = btn.getAttribute('data-act');
        var cardEl = container.querySelector('[data-card-id="' + id + '"]');
        if (act === 'done') completeItem(id, cardEl);
        else if (act === 'snooze') snoozeItem(id, 7);
        else if (act === 'edit') openItemSheet(id);
      });
    });

    // 3D mouse-tilt hover shimmer + swipe gestures
    container.querySelectorAll('.item-card').forEach(function (card) {
      var id = card.getAttribute('data-card-id');
      var row = card.closest('.item-row');
      var bg = row ? row.querySelector('.swipe-bg') : null;

      // 3D tilt hover
      card.addEventListener('mousemove', function (e) {
        if (card.classList.contains('swiping')) return;
        var rect = card.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width;
        var py = (e.clientY - rect.top) / rect.height;
        card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
        var rx = (0.5 - py) * 6;
        var ry = (px - 0.5) * 7;
        card.style.transform = 'perspective(700px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      });
      card.addEventListener('mouseleave', function () {
        if (!card.classList.contains('swiping')) card.style.transform = '';
      });

      // Swipe gesture (pointer events work on mouse + touch)
      var startX = null;
      var deltaX = 0;
      var moved = false;

      card.addEventListener('pointerdown', function (e) {
        if (e.target.closest('button')) return;
        startX = e.clientX;
        deltaX = 0;
        moved = false;
        card.setPointerCapture(e.pointerId);
      });

      card.addEventListener('pointermove', function (e) {
        if (startX === null) return;
        deltaX = e.clientX - startX;
        if (Math.abs(deltaX) > 10) {
          moved = true;
          card.classList.add('swiping');
          card.style.transform = 'translateX(' + deltaX + 'px)';
          if (bg) {
            if (deltaX >= 0) {
              bg.className = 'swipe-bg complete';
              bg.innerHTML = '<span>✓ Complete (+25 XP)</span>';
            } else {
              bg.className = 'swipe-bg snooze';
              bg.innerHTML = '<span>Zz Snooze +7d</span>';
            }
          }
        }
      });

      function endPointer(e) {
        if (startX === null) return;
        try { card.releasePointerCapture(e.pointerId); } catch (err) {}
        card.classList.remove('swiping');
        if (deltaX > 92) {
          card.style.transform = 'translateX(110%)';
          completeItem(id, card);
        } else if (deltaX < -92) {
          card.style.transform = 'translateX(-110%)';
          snoozeItem(id, 7);
        } else {
          card.style.transform = '';
          if (!moved && !e.target.closest('button')) {
            openItemSheet(id);
          }
        }
        startX = null;
        deltaX = 0;
      }

      card.addEventListener('pointerup', endPointer);
      card.addEventListener('pointercancel', endPointer);
    });
  }

  function focusAndFlashCard(id) {
    if (activeTab !== 'radar') switchTab('radar');
    // Reset filters if item would be hidden
    var target = state.items.find(function (it) { return it.id === id && !it.completed; });
    if (!target) return;
    if (activeCategory !== 'All' && target.category !== activeCategory) {
      activeCategory = 'All';
      renderRadarTab();
    }
    if (searchQuery) {
      searchQuery = '';
      var si = document.getElementById('searchInput');
      if (si) si.value = '';
      renderRadarTab();
    }
    setTimeout(function () {
      var card = document.querySelector('[data-card-id="' + id + '"]');
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.remove('flash');
        void card.getBoundingClientRect();
        card.classList.add('flash');
      }
    }, 60);
  }

  /* ------------------------------------------------------------------------ */
  /*  Item Mutations (Complete / Snooze / Restore / Save / Delete)            */
  /* ------------------------------------------------------------------------ */
  function completeItem(id, originEl) {
    var idx = state.items.findIndex(function (it) { return it.id === id; });
    if (idx === -1) return;
    var item = state.items[idx];
    var snapshot = Object.assign({}, item);

    item.completed = true;
    item.completedAt = addDaysIso(0);
    state.history.unshift(item);
    state.items.splice(idx, 1);
    state.xp += 25;
    state.streak = Math.max(1, state.streak);
    saveState();

    playChime(659.25, 0.16);
    setTimeout(function () { playChime(880, 0.24); }, 95);
    spawnConfetti(originEl);

    renderActiveView();
    updateNotifBadge();

    showSnackbar('Completed "' + snapshot.title + '" · +25 XP', 'Undo', function () {
      var hIdx = state.history.findIndex(function (h) { return h.id === snapshot.id; });
      if (hIdx !== -1) state.history.splice(hIdx, 1);
      snapshot.completed = false;
      state.items.push(snapshot);
      state.xp = Math.max(0, state.xp - 25);
      saveState();
      renderActiveView();
      updateNotifBadge();
    });
  }

  function snoozeItem(id, days) {
    var item = state.items.find(function (it) { return it.id === id; });
    if (!item) return;
    var d = parseIsoDate(item.dueDateIso);
    var today = startOfDay(new Date());
    var base = d < today ? today : d;
    base.setDate(base.getDate() + (days || 7));
    item.dueDateIso =
      base.getFullYear() + '-' +
      String(base.getMonth() + 1).padStart(2, '0') + '-' +
      String(base.getDate()).padStart(2, '0');
    saveState();
    playChime(440, 0.14);
    renderActiveView();
    updateNotifBadge();
    showSnackbar('Snoozed "' + item.title + '" +' + (days || 7) + 'd');
  }

  /* ------------------------------------------------------------------------ */
  /*  4-Tab Navigation & ExtraViews Integration                               */
  /* ------------------------------------------------------------------------ */
  function switchTab(tab) {
    activeTab = tab;
    var tabs = ['radar', 'calendar', 'vault', 'insights'];
    tabs.forEach(function (t) {
      var view = document.getElementById('view-' + t);
      if (view) view.classList.toggle('hidden', t !== tab);
    });
    document.querySelectorAll('.nav-btn[data-tab]').forEach(function (btn) {
      var isAct = btn.getAttribute('data-tab') === tab;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-current', isAct ? 'page' : 'false');
    });

    var fab = document.getElementById('fabAdd');
    if (fab) fab.classList.toggle('hidden', tab !== 'radar');

    var titles = {
      radar: ['LIFE', 'Calm forecast · ' + state.currency],
      calendar: ['Calendar', 'Due dates & agenda'],
      vault: ['Digital Vault', 'Tap any card to flip'],
      insights: ['Insights & Shield', 'Cashflow & XP rank']
    };
    var pair = titles[tab] || titles.radar;
    document.getElementById('appTitle').textContent = pair[0];
    document.getElementById('appSubtitle').textContent = pair[1];

    renderActiveView();
    var screen = document.getElementById('screenScroll');
    if (screen) screen.scrollTop = 0;
  }

  function renderActiveView() {
    var active = getActiveItems();
    if (activeTab === 'radar') {
      renderRadarTab();
      return;
    }
    var ev = window.ExtraViews;
    if (!ev) return;

    if (activeTab === 'calendar') {
      var calEl = document.getElementById('view-calendar');
      if (calEl && typeof ev.renderCalendar === 'function') {
        ev.renderCalendar(calEl, active, {
          formatMoney: formatMoney,
          onSelectItem: function (item) {
            if (item && item.id) openItemSheet(item.id);
          }
        });
      }
    } else if (activeTab === 'vault') {
      var vaultEl = document.getElementById('view-vault');
      if (vaultEl && typeof ev.renderVault === 'function') {
        ev.renderVault(vaultEl, state.vaultItems, {
          onCopy: function () {
            playChime(740, 0.1);
            showSnackbar('Copied to clipboard');
          },
          onAddVault: function () {
            openSheet('vaultSheetBackdrop');
          }
        });
      }
    } else if (activeTab === 'insights') {
      var insEl = document.getElementById('view-insights');
      if (insEl && typeof ev.renderInsights === 'function') {
        var curIncome = (typeof state.monthlyIncome === 'number' && isFinite(state.monthlyIncome))
          ? state.monthlyIncome
          : 4500;
        ev.renderInsights(insEl, active, {
          formatMoney: formatMoney,
          xp: state.xp,
          streak: state.streak,
          monthlyIncome: curIncome,
          onIncomeChange: function (val) {
            var num = Number(val);
            state.monthlyIncome = (isFinite(num) && num >= 0) ? num : 0;
            saveState();
          }
        });
      }
    }
  }

  /* ------------------------------------------------------------------------ */
  /*  Sheets & Notification Drawer                                            */
  /* ------------------------------------------------------------------------ */
  function openSheet(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
  }

  function closeSheet(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
  }

  function openNotificationsDrawer() {
    var backdrop = document.getElementById('notifBackdrop');
    var drawer = document.getElementById('notifDrawer');
    if (!backdrop || !drawer) return;
    if (window.ExtraViews && typeof window.ExtraViews.openNotifications === 'function') {
      window.ExtraViews.openNotifications(drawer, getActiveItems(), {
        onSnooze: function (id, days) {
          snoozeItem(id, days);
          setTimeout(openNotificationsDrawer, 250);
        },
        onFocus: function (id) {
          closeNotificationsDrawer();
          focusAndFlashCard(id);
        },
        onClose: closeNotificationsDrawer
      });
    }
    backdrop.classList.add('open');
    drawer.classList.add('open');
  }

  function closeNotificationsDrawer() {
    var backdrop = document.getElementById('notifBackdrop');
    var drawer = document.getElementById('notifDrawer');
    if (backdrop) backdrop.classList.remove('open');
    if (drawer) drawer.classList.remove('open');
  }

  function setPriorityValue(val) {
    var clean = (val === 'low' || val === 'high') ? val : 'normal';
    var hidden = document.getElementById('fPriority');
    if (hidden) hidden.value = clean;
    document.querySelectorAll('#priorityPills .priority-pill').forEach(function (btn) {
      var isAct = btn.getAttribute('data-priority') === clean;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
  }

  function syncLeadChips(days) {
    var target = String(days);
    document.querySelectorAll('#leadChips .lead-chip').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lead') === target);
    });
  }

  function renderPresetChips() {
    var wrap = document.getElementById('presetChips');
    if (!wrap) return;
    wrap.innerHTML = MY_PRESETS.map(function (p, idx) {
      return '<button type="button" class="preset-chip" data-preset-idx="' + idx + '">' + escapeHtml(p.label) + '</button>';
    }).join('');
    wrap.querySelectorAll('[data-preset-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = MY_PRESETS[Number(btn.getAttribute('data-preset-idx'))];
        if (!p) return;
        document.getElementById('fTitle').value = p.title;
        document.getElementById('fCategory').value = p.category;
        document.getElementById('fCost').value = p.cost;
        document.getElementById('fRecurrence').value = p.recurrence;
        document.getElementById('fLeadDays').value = p.leadDays;
        syncLeadChips(p.leadDays);
        document.getElementById('fProvider').value = p.provider || '';
        setPriorityValue(p.priority || 'normal');
        document.getElementById('fPayMethod').value = p.payMethod || 'Manual FPX';
        setSwitch('swAutopay', !!p.autopay);
        document.getElementById('fUrl').value = p.url || '';
        playChime(560, 0.08);
      });
    });
  }

  function openItemSheet(id) {
    var titleEl = document.getElementById('itemSheetTitle');
    var delBtn = document.getElementById('btnDeleteItem');
    var existing = id ? state.items.find(function (it) { return it.id === id; }) : null;

    if (existing) {
      titleEl.textContent = 'Edit Reminder';
      delBtn.classList.remove('hidden');
      document.getElementById('itemId').value = existing.id;
      document.getElementById('fTitle').value = existing.title || '';
      document.getElementById('fCategory').value = existing.category || 'Utilities';
      document.getElementById('fDueDate').value = existing.dueDateIso || addDaysIso(7);
      document.getElementById('fCost').value = existing.estimatedCost != null ? existing.estimatedCost : '';
      document.getElementById('fRecurrence').value = existing.recurrence || 'once';
      var leadVal = existing.leadDays != null ? existing.leadDays : 7;
      document.getElementById('fLeadDays').value = leadVal;
      syncLeadChips(leadVal);
      document.getElementById('fProvider').value = existing.provider || '';
      document.getElementById('fNotes').value = existing.notes || '';
      setPriorityValue(existing.priority || 'normal');
      document.getElementById('fPayMethod').value = existing.payMethod || 'Manual FPX';
      setSwitch('swAutopay', !!existing.autopay);
      document.getElementById('fUrl').value = existing.url || '';
    } else {
      titleEl.textContent = 'Add Reminder';
      delBtn.classList.add('hidden');
      document.getElementById('itemId').value = '';
      document.getElementById('itemForm').reset();
      document.getElementById('fDueDate').value = addDaysIso(7);
      document.getElementById('fLeadDays').value = 7;
      syncLeadChips(7);
      setPriorityValue('normal');
      document.getElementById('fPayMethod').value = 'Manual FPX';
      setSwitch('swAutopay', false);
      document.getElementById('fUrl').value = '';
    }
    openSheet('itemSheetBackdrop');
  }

  function openProfileSheet() {
    document.getElementById('pName').value = state.userName || 'Niko';
    document.getElementById('pCurrency').value = state.currency || 'MYR';
    document.getElementById('pAtmosphere').value = state.atmosphere || 'auto';
    document.getElementById('pIncome').value =
      (typeof state.monthlyIncome === 'number' && isFinite(state.monthlyIncome)) ? state.monthlyIncome : 4500;
    setSwitch('swDark', !!state.dark);
    setSwitch('swSound', !!state.sound);
    openSheet('profileSheetBackdrop');
  }

  function setSwitch(id, on) {
    var sw = document.getElementById(id);
    if (!sw) return;
    sw.classList.toggle('on', !!on);
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
  }

  function openHistorySheet() {
    var wrap = document.getElementById('historyList');
    if (!wrap) return;
    if (!state.history.length) {
      wrap.innerHTML = '<div class="empty-state">No completed reminders yet. Swipe right on a card to finish one!</div>';
    } else {
      wrap.innerHTML = state.history.map(function (h) {
        return (
          '<div class="history-item">' +
          '  <div class="history-info">' +
          '    <div class="history-title">' + escapeHtml(h.title) + '</div>' +
          '    <div class="history-sub">' + escapeHtml((h.category || 'Admin') + ' · Completed ' + formatShortDate(h.completedAt || h.dueDateIso)) + '</div>' +
          '  </div>' +
          '  <button type="button" class="btn btn-secondary" style="padding:6px 10px;font-size:11.5px;" data-restore-id="' + escapeHtml(h.id) + '">Restore</button>' +
          '</div>'
        );
      }).join('');

      wrap.querySelectorAll('[data-restore-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-restore-id');
          var idx = state.history.findIndex(function (h) { return h.id === id; });
          if (idx === -1) return;
          var item = state.history.splice(idx, 1)[0];
          item.completed = false;
          state.items.push(item);
          saveState();
          openHistorySheet();
          renderActiveView();
          updateNotifBadge();
          showSnackbar('Restored "' + item.title + '"');
        });
      });
    }
    openSheet('historySheetBackdrop');
  }

  /* ------------------------------------------------------------------------ */
  /*  Digest Tip Rotator                                                      */
  /* ------------------------------------------------------------------------ */
  function rotateTip() {
    var el = document.getElementById('digestTip');
    if (!el) return;
    el.textContent = DIGEST_TIPS[tipIndex % DIGEST_TIPS.length];
    tipIndex = (tipIndex + 1) % DIGEST_TIPS.length;
  }

  /* ------------------------------------------------------------------------ */
  /*  JSON Export / Import                                                    */
  /* ------------------------------------------------------------------------ */
  function exportJson() {
    var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'life-backup.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showSnackbar('Backup exported as JSON');
  }

  function importJsonFile(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.items)) throw new Error('Invalid backup format');
        state = Object.assign({}, createDefaultState(), parsed);
        saveState();
        applyThemeAndAtmosphere();
        renderActiveView();
        updateNotifBadge();
        closeSheet('profileSheetBackdrop');
        showSnackbar('Backup imported (' + state.items.length + ' items)');
      } catch (e) {
        showSnackbar('Import failed: invalid JSON file');
      }
    };
    reader.readAsText(file);
  }

  /* ------------------------------------------------------------------------ */
  /*  Dashboard Entrance Choreography                                         */
  /* ------------------------------------------------------------------------ */
  var welcomeBannerTimer = null;

  function animateNumber(el, from, to, duration, formatter) {
    if (!el) return;
    var start = performance.now();
    function step(now) {
      var t = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      var val = from + (to - from) * eased;
      el.textContent = formatter ? formatter(val) : String(Math.round(val));
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function showWelcomeBanner(name) {
    var banner = document.getElementById('welcomeBanner');
    if (!banner) return;
    banner.textContent = '✨ Welcome back, ' + (name || 'Friend');
    banner.classList.remove('show');
    void banner.getBoundingClientRect();
    banner.classList.add('show');
    if (welcomeBannerTimer) clearTimeout(welcomeBannerTimer);
    welcomeBannerTimer = setTimeout(function () {
      banner.classList.remove('show');
    }, 2400);
  }

  function fireWelcomeSonarPing() {
    for (var i = 0; i < blipMeta.length; i++) {
      (function (b, delay) {
        setTimeout(function () {
          if (!b.el) return;
          b.el.classList.remove('pinged');
          void b.el.getBoundingClientRect();
          b.el.classList.add('pinged');
        }, delay);
      })(blipMeta[i], 140 + i * 70);
    }
  }

  function triggerDashboardEntrance(userName) {
    var phone = document.getElementById('phoneFrame');
    document.body.classList.remove('app-entering');
    if (phone) phone.classList.remove('entering');
    void document.body.getBoundingClientRect();
    document.body.classList.add('app-entering');
    if (phone) phone.classList.add('entering');

    var active = getActiveItems();
    var targetCalm = computeCalmScore(active);
    var targetTotal = active.filter(function (it) {
      return daysUntil(it.dueDateIso) <= 30;
    }).reduce(function (sum, it) {
      return sum + (Number(it.estimatedCost) || 0);
    }, 0);

    animateNumber(document.getElementById('calmScoreNum'), 0, targetCalm, 820, function (v) {
      return String(Math.round(v));
    });
    animateNumber(document.getElementById('heroTotalPill'), 0, targetTotal, 900, function (v) {
      return formatMoney(Math.round(v));
    });

    fireWelcomeSonarPing();
    showWelcomeBanner(userName || state.userName || 'Friend');

    setTimeout(function () {
      document.body.classList.remove('app-entering');
      if (phone) phone.classList.remove('entering');
    }, 1500);
  }

  /* ------------------------------------------------------------------------ */
  /*  Wire Events & Boot                                                      */
  /* ------------------------------------------------------------------------ */
  function bindEvents() {
    // Toolbar buttons
    document.getElementById('tbThemeBtn').addEventListener('click', toggleDark);
    document.getElementById('tbAtmosBtn').addEventListener('click', cycleAtmosphere);
    document.getElementById('tbSplashBtn').addEventListener('click', function () {
      if (window.AuthUI && typeof window.AuthUI.playSplash === 'function') {
        window.AuthUI.playSplash();
      }
    });
    document.getElementById('tbLockBtn').addEventListener('click', function () {
      if (window.AuthUI && typeof window.AuthUI.lock === 'function') window.AuthUI.lock();
    });
    document.getElementById('tbResetBtn').addEventListener('click', function () {
      state = createDefaultState();
      saveState();
      applyThemeAndAtmosphere();
      switchTab('radar');
      showSnackbar('Sample Malaysian data restored');
    });

    // Top app bar buttons
    document.getElementById('btnTheme').addEventListener('click', toggleDark);
    document.getElementById('btnNotif').addEventListener('click', openNotificationsDrawer);
    document.getElementById('btnHistory').addEventListener('click', openHistorySheet);
    document.getElementById('btnProfile').addEventListener('click', openProfileSheet);
    document.getElementById('notifBackdrop').addEventListener('click', closeNotificationsDrawer);

    // Bottom navigation tabs
    document.querySelectorAll('.nav-btn[data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-tab'));
      });
    });

    // Scroll shadow on app bar
    var screen = document.getElementById('screenScroll');
    var appBar = document.getElementById('appBar');
    if (screen && appBar) {
      screen.addEventListener('scroll', function () {
        appBar.classList.toggle('scrolled', screen.scrollTop > 8);
      });
    }

    // FAB Add
    document.getElementById('fabAdd').addEventListener('click', function () {
      openItemSheet(null);
    });

    // Digest next tip
    document.getElementById('nextTipBtn').addEventListener('click', rotateTip);

    // Search bar
    var searchInput = document.getElementById('searchInput');
    var searchClear = document.getElementById('searchClear');
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value;
      searchClear.classList.toggle('hidden', !searchQuery);
      renderRadarTab();
    });
    searchClear.addEventListener('click', function () {
      searchQuery = '';
      searchInput.value = '';
      searchClear.classList.add('hidden');
      renderRadarTab();
    });

    // Sheet close buttons & backdrop clicks
    document.querySelectorAll('[data-close-sheet]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        closeSheet(btn.getAttribute('data-close-sheet'));
      });
    });
    document.querySelectorAll('.sheet-backdrop').forEach(function (bd) {
      bd.addEventListener('click', function (e) {
        if (e.target === bd) closeSheet(bd.id);
      });
    });

    // AI Scan Bill button
    document.getElementById('btnAiScan').addEventListener('click', function () {
      if (!window.ExtraViews || typeof window.ExtraViews.openScanModal !== 'function') {
        showSnackbar('AI Scanner module not loaded');
        return;
      }
      window.ExtraViews.openScanModal(function (extracted) {
        if (!extracted) return;
        document.getElementById('fTitle').value = extracted.title || '';
        if (extracted.category) document.getElementById('fCategory').value = extracted.category;
        if (extracted.dueDateIso) document.getElementById('fDueDate').value = extracted.dueDateIso;
        if (extracted.leadDays != null) document.getElementById('fLeadDays').value = extracted.leadDays;
        if (extracted.recurrence) document.getElementById('fRecurrence').value = extracted.recurrence;
        if (extracted.estimatedCost != null) document.getElementById('fCost').value = extracted.estimatedCost;
        if (extracted.notes) document.getElementById('fNotes').value = extracted.notes;
        playChime(784, 0.16);
        showSnackbar('Bill fields extracted — review & save');
      });
    });

    // Priority pills, lead chips, and auto-pay switch in Add Reminder sheet
    document.querySelectorAll('#priorityPills .priority-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setPriorityValue(btn.getAttribute('data-priority'));
      });
    });
    document.querySelectorAll('#leadChips .lead-chip').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var d = parseInt(btn.getAttribute('data-lead'), 10);
        document.getElementById('fLeadDays').value = d;
        syncLeadChips(d);
      });
    });
    document.getElementById('fLeadDays').addEventListener('input', function () {
      syncLeadChips(this.value);
    });
    document.getElementById('swAutopay').addEventListener('click', function () {
      var nextOn = !this.classList.contains('on');
      setSwitch('swAutopay', nextOn);
    });

    // Item form submit
    document.getElementById('itemForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var id = document.getElementById('itemId').value;
      var payload = {
        title: document.getElementById('fTitle').value.trim(),
        category: document.getElementById('fCategory').value,
        dueDateIso: document.getElementById('fDueDate').value || addDaysIso(7),
        estimatedCost: parseFloat(document.getElementById('fCost').value) || 0,
        recurrence: document.getElementById('fRecurrence').value,
        priority: document.getElementById('fPriority').value || 'normal',
        payMethod: document.getElementById('fPayMethod').value || 'Manual FPX',
        autopay: document.getElementById('swAutopay').classList.contains('on'),
        leadDays: parseInt(document.getElementById('fLeadDays').value, 10) || 7,
        provider: document.getElementById('fProvider').value.trim(),
        url: document.getElementById('fUrl').value.trim(),
        notes: document.getElementById('fNotes').value.trim(),
        completed: false
      };
      if (!payload.title) return;

      if (id) {
        var existing = state.items.find(function (it) { return it.id === id; });
        if (existing) Object.assign(existing, payload);
        showSnackbar('Updated "' + payload.title + '"');
      } else {
        payload.id = uid('it');
        state.items.push(payload);
        state.xp += 10;
        showSnackbar('Added "' + payload.title + '" · +10 XP');
      }
      saveState();
      closeSheet('itemSheetBackdrop');
      playChime(587.33, 0.12);
      renderActiveView();
      updateNotifBadge();
    });

    // Delete item
    document.getElementById('btnDeleteItem').addEventListener('click', function () {
      var id = document.getElementById('itemId').value;
      var idx = state.items.findIndex(function (it) { return it.id === id; });
      if (idx === -1) return;
      var removed = state.items.splice(idx, 1)[0];
      saveState();
      closeSheet('itemSheetBackdrop');
      renderActiveView();
      updateNotifBadge();
      showSnackbar('Deleted "' + removed.title + '"', 'Undo', function () {
        state.items.push(removed);
        saveState();
        renderActiveView();
        updateNotifBadge();
      });
    });

    // Vault form submit
    document.getElementById('vaultForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var title = document.getElementById('vTitle').value.trim();
      var number = document.getElementById('vNumber').value.trim();
      if (!title || !number) return;
      state.vaultItems.unshift({
        id: uid('v'),
        title: title,
        subtitle: document.getElementById('vSubtitle').value.trim() || 'Vault Record',
        type: document.getElementById('vType').value,
        label: document.getElementById('vSubtitle').value.trim() || 'Saved Card',
        number: number,
        expiry: document.getElementById('vExpiry').value || addDaysIso(365)
      });
      saveState();
      document.getElementById('vaultForm').reset();
      closeSheet('vaultSheetBackdrop');
      renderActiveView();
      playChime(659.25, 0.12);
      showSnackbar('Vault card added');
    });

    // Profile switches & actions
    document.getElementById('swDark').addEventListener('click', function () {
      state.dark = !state.dark;
      setSwitch('swDark', state.dark);
      applyThemeAndAtmosphere();
    });
    document.getElementById('swSound').addEventListener('click', function () {
      state.sound = !state.sound;
      setSwitch('swSound', state.sound);
    });
    document.getElementById('btnSavePrefs').addEventListener('click', function () {
      state.userName = document.getElementById('pName').value.trim() || 'Niko';
      state.currency = document.getElementById('pCurrency').value || 'MYR';
      state.atmosphere = document.getElementById('pAtmosphere').value || 'auto';
      var rawIncome = parseFloat(document.getElementById('pIncome').value);
      if (isFinite(rawIncome) && rawIncome >= 0) {
        state.monthlyIncome = rawIncome;
      }
      saveState();
      applyThemeAndAtmosphere();
      closeSheet('profileSheetBackdrop');
      switchTab(activeTab);
      showSnackbar('Preferences saved');
    });
    document.getElementById('btnLockSignOut').addEventListener('click', function () {
      closeSheet('profileSheetBackdrop');
      if (window.AuthUI && typeof window.AuthUI.lock === 'function') {
        window.AuthUI.lock();
      }
    });
    document.getElementById('btnReplayGuide').addEventListener('click', function () {
      closeSheet('profileSheetBackdrop');
      if (window.AuthUI && typeof window.AuthUI.showGuide === 'function') {
        window.AuthUI.showGuide();
      }
    });
    document.getElementById('btnExportJson').addEventListener('click', exportJson);
    document.getElementById('btnImportJson').addEventListener('click', function () {
      document.getElementById('importFileInput').click();
    });
    document.getElementById('importFileInput').addEventListener('change', function (e) {
      importJsonFile(e.target.files && e.target.files[0]);
      e.target.value = '';
    });

    // Clear history
    document.getElementById('btnClearHistory').addEventListener('click', function () {
      state.history = [];
      saveState();
      openHistorySheet();
      showSnackbar('Completed history cleared');
    });

    // Escape closes sheets / drawers
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (window.AuthUI && typeof window.AuthUI.isLocked === 'function' && window.AuthUI.isLocked()) return;
      closeNotificationsDrawer();
      ['itemSheetBackdrop', 'vaultSheetBackdrop', 'profileSheetBackdrop', 'historySheetBackdrop'].forEach(closeSheet);
    });
  }

  function init() {
    applyThemeAndAtmosphere();
    renderPresetChips();
    rotateTip();
    tipTimer = setInterval(rotateTip, 6500);
    bindEvents();
    renderRadarTab();
    startRadarLoop();

    // Initialize AuthUI overlay (onboarding carousel + login + 4-digit PIN + biometric)
    var authContainer = document.getElementById('authContainer');
    if (window.AuthUI && typeof window.AuthUI.init === 'function' && authContainer) {
      window.AuthUI.init({
        container: authContainer,
        onUnlock: function (userName) {
          var cleanName = userName && userName !== 'New Member' ? userName : '';
          if (cleanName) {
            state.userName = cleanName;
            saveState();
          } else if (!state.userName || state.userName === 'New Member') {
            state.userName = 'Niko';
            saveState();
          }
          applyThemeAndAtmosphere();
          renderActiveView();
          playChime(659.25, 0.14);
          setTimeout(function () { playChime(880, 0.22); }, 90);
          triggerDashboardEntrance(state.userName);
        },
        onChime: playChime
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
