/* Life Admin Radar — Extra Views & Interactive Modules (classic browser JS, file:// compatible) */
(function () {
  'use strict';

  /* -------------------------------------------------------------------------- */
  /*  Scoped Fallback Styles (minimal, var-driven, zero conflicts with main CSS) */
  /* -------------------------------------------------------------------------- */
  function ensureStyles() {
    if (document.getElementById('ev-injected-styles')) return;
    var style = document.createElement('style');
    style.id = 'ev-injected-styles';
    style.textContent = [
      '.ev-root{display:flex;flex-direction:column;gap:14px;padding:4px 0 24px;color:var(--on-bg,#181c1b);}',
      '.ev-card{background:var(--surface,#fff);border:1px solid var(--outline,#e4e6df);border-radius:20px;padding:14px;box-shadow:var(--shadow,0 3px 12px rgba(15,25,24,.05));}',
      '.ev-card-title{font-size:14px;font-weight:700;color:var(--on-bg,#181c1b);display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;}',
      '.ev-sub{font-size:11.5px;color:var(--on-variant,#565e59);}',
      '.ev-pill{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;background:var(--surface-variant,#ecece6);color:var(--on-variant,#565e59);}',
      '.ev-pill.act{background:var(--act-bg,#fbeae4);color:var(--act-accent,#c4573a);}',
      '.ev-pill.up{background:var(--up-bg,#e2f2f2);color:var(--up-accent,#1f7a7e);}',
      '.ev-pill.lat{background:var(--lat-bg,#e8f0eb);color:var(--lat-accent,#4f705b);}',
      '.ev-btn{font:inherit;font-size:12px;font-weight:700;border-radius:12px;padding:7px 12px;border:1px solid var(--outline,#e4e6df);background:var(--surface,#fff);color:var(--on-bg,#181c1b);cursor:pointer;transition:transform .14s ease,background .18s ease,border-color .18s ease;}',
      '.ev-btn:hover{border-color:var(--primary,#174a4f);}',
      '.ev-btn:active{transform:scale(.96);}',
      '.ev-btn.primary{background:var(--primary,#174a4f);color:var(--on-primary,#fff);border-color:transparent;}',
      '.ev-btn.ghost{background:transparent;border-color:var(--outline,#e4e6df);}',
      '.ev-empty{text-align:center;padding:22px 12px;color:var(--on-variant,#565e59);font-size:12.5px;}',

      /* Calendar */
      '.ev-cal-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;}',
      '.ev-cal-month{font-size:15px;font-weight:800;letter-spacing:-.01em;}',
      '.ev-cal-nav{display:flex;align-items:center;gap:6px;}',
      '.ev-cal-weekdays{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;width:100%;box-sizing:border-box;text-align:center;font-size:10.5px;font-weight:700;color:var(--on-variant,#565e59);margin-bottom:6px;padding:0;}',
      '.ev-cal-legend{display:flex;gap:12px;font-size:10.5px;color:var(--on-variant,#565e59);margin-top:10px;justify-content:center;}',
      '.ev-cal-legend span{display:inline-flex;align-items:center;gap:4px;}',
      '.ev-dot-swatch{width:7px;height:7px;border-radius:50%;display:inline-block;}',
      '.ev-cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;width:100%;box-sizing:border-box;padding:0;}',
      '.ev-cal-cell{width:100%;min-width:0;box-sizing:border-box;aspect-ratio:1/1;min-height:0;border-radius:12px;border:1px solid transparent;background:var(--surface-variant,#ecece6);color:var(--on-bg,#181c1b);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;gap:3px;text-align:center;cursor:pointer;font:inherit;transition:transform .12s ease,border-color .16s ease,background .16s ease;}',
      '.ev-cal-cell:active{transform:scale(.94);}',
      '.ev-cal-cell.muted{opacity:.42;background:transparent;}',
      '.ev-cal-cell.today{border-color:var(--primary,#174a4f);font-weight:800;}',
      '.ev-cal-cell.selected{background:var(--primary,#174a4f);color:var(--on-primary,#fff);border-color:var(--primary,#174a4f);}',
      '.ev-cal-cell .ev-num{font-size:11.5px;line-height:1;font-weight:700;font-variant-numeric:tabular-nums;}',
      '.ev-cal-dots{display:flex;align-items:center;justify-content:center;gap:2.5px;flex-wrap:nowrap;min-height:6px;height:6px;}',
      '.ev-jump-btn{margin-top:10px;width:100%;max-width:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;gap:2px;padding:9px 12px;text-align:center;}',
      '.ev-jump-kicker{font-size:9.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--on-variant,#565e59);line-height:1.2;}',
      '.ev-jump-main{display:flex;align-items:center;justify-content:center;gap:6px;max-width:100%;font-size:12px;font-weight:700;color:var(--on-bg,#181c1b);white-space:nowrap;}',
      '.ev-jump-title{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;}',
      '.ev-jump-date{flex-shrink:0;white-space:nowrap;font-weight:800;color:var(--primary,#174a4f);font-variant-numeric:tabular-nums;}',
      '.ev-cal-dot{width:6px;height:6px;border-radius:50%;box-shadow:0 0 6px currentColor;}',
      '.ev-cal-dot.act{background:#e05a3a;color:#e05a3a;}',
      '.ev-cal-dot.up{background:#d99026;color:#d99026;}',
      '.ev-cal-dot.lat{background:#1f9d8c;color:#1f9d8c;}',
      '.ev-cal-cell.selected .ev-cal-dot{box-shadow:0 0 6px rgba(255,255,255,.9);}',
      '.ev-agenda-item{display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:14px;background:var(--surface-variant,#ecece6);cursor:pointer;border:1px solid transparent;transition:transform .12s ease,border-color .16s ease;}',
      '.ev-agenda-item:hover{border-color:var(--primary,#174a4f);}',
      '.ev-agenda-item:active{transform:scale(.98);}',
      '.ev-agenda-ico{width:34px;height:34px;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;background:var(--surface,#fff);}',
      '.ev-agenda-body{flex:1;min-width:0;}',
      '.ev-agenda-title{font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.ev-agenda-meta{font-size:11px;color:var(--on-variant,#565e59);margin-top:2px;}',
      '.ev-agenda-cost{font-size:12.5px;font-weight:800;white-space:nowrap;text-align:right;}',

      /* Vault 3D flip cards */
      '.ev-vault-stack{display:flex;flex-direction:column;gap:12px;}',
      '.ev-vault-card{perspective:1000px;height:152px;cursor:pointer;position:relative;}',
      '.ev-vault-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .62s cubic-bezier(.22,.8,.28,1);}',
      '.ev-vault-inner.flipped{transform:rotateY(180deg);}',
      '.ev-vault-face{position:absolute;inset:0;border-radius:20px;padding:15px 16px;box-sizing:border-box;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 10px 24px rgba(0,0,0,.14);overflow:hidden;}',
      '.ev-vault-front{color:#fff;}',
      '.ev-vault-front::after{content:"";position:absolute;width:130px;height:130px;border-radius:50%;background:rgba(255,255,255,.12);right:-32px;top:-36px;pointer-events:none;}',
      '.ev-vault-back{transform:rotateY(180deg);background:var(--surface,#fff);color:var(--on-bg,#181c1b);border:1px solid var(--outline,#e4e6df);}',
      '.ev-vault-top{display:flex;align-items:center;justify-content:space-between;gap:8px;}',
      '.ev-vault-badge{font-size:10.5px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,.22);color:#fff;backdrop-filter:blur(4px);}',
      '.ev-vault-label{font-size:11px;opacity:.82;letter-spacing:.03em;text-transform:uppercase;font-weight:700;}',
      '.ev-vault-title{font-size:16px;font-weight:800;letter-spacing:-.01em;}',
      '.ev-vault-num{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13.5px;font-weight:700;letter-spacing:.05em;padding:7px 10px;border-radius:10px;background:var(--surface-variant,#ecece6);user-select:all;word-break:break-all;}',
      '.ev-vault-hint{font-size:10.5px;opacity:.88;display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;white-space:nowrap;padding-right:2px;box-sizing:border-box;}',

      /* Insights */
      '.ev-rank-card{background:linear-gradient(135deg,var(--hero-a,#e2f1f1),var(--hero-b,#f3f9f8));border:1px solid var(--hero-border,#c5dede);border-radius:20px;padding:15px;}',
      '.ev-rank-top{display:flex;align-items:center;gap:12px;margin-bottom:12px;}',
      '.ev-shield{width:48px;height:48px;border-radius:16px;background:var(--primary,#174a4f);color:var(--on-primary,#fff);display:flex;align-items:center;justify-content:center;font-size:24px;box-shadow:0 6px 16px rgba(23,74,79,.28);flex-shrink:0;}',
      '.ev-xp-track{height:10px;border-radius:999px;background:var(--outline,#d8ddd6);overflow:hidden;position:relative;}',
      '.ev-xp-fill{height:100%;width:0;border-radius:999px;background:linear-gradient(90deg,var(--primary,#174a4f),#2ca6a4);transition:width .9s cubic-bezier(.22,.8,.28,1);}',
      '.ev-tiers{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:10px;text-align:center;}',
      '.ev-tier{font-size:9.5px;font-weight:700;padding:4px 2px;border-radius:8px;color:var(--on-variant,#565e59);background:rgba(255,255,255,.45);}',
      'body.dark .ev-tier{background:rgba(255,255,255,.06);}',
      '.ev-tier.active{background:var(--primary,#174a4f);color:var(--on-primary,#fff);}',
      '.ev-donut-wrap{display:flex;align-items:center;gap:14px;}',
      '.ev-donut-box{position:relative;width:148px;height:148px;flex-shrink:0;}',
      '.ev-donut-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none;padding:24px 18px;box-sizing:border-box;}',
      '.ev-donut-val{font-size:13px;font-weight:800;line-height:1.12;font-variant-numeric:tabular-nums;max-width:94px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
      '.ev-donut-cur{display:block;font-size:9px;font-weight:700;letter-spacing:.06em;color:var(--on-variant,#565e59);line-height:1.15;margin-bottom:1px;}',
      '.ev-donut-lbl{font-size:9.5px;color:var(--on-variant,#565e59);margin-top:3px;max-width:84px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
      '.ev-donut-legend{flex:1;display:flex;flex-direction:column;gap:6px;min-width:0;}',
      '.ev-legend-row{display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:11.5px;padding:4px 7px;border-radius:9px;cursor:pointer;border:1px solid transparent;transition:background .14s ease,border-color .14s ease;}',
      '.ev-legend-row:hover,.ev-legend-row.active{background:var(--surface-variant,#ecece6);border-color:var(--primary,#174a4f);}',
      '.ev-legend-left{display:flex;align-items:center;gap:6px;min-width:0;}',
      '.ev-legend-name{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;}',
      '.ev-slider-row{display:flex;align-items:center;gap:10px;margin:8px 0 12px;}',
      '.ev-slider-row input[type=range]{flex:1;accent-color:var(--primary,#174a4f);}',
      '.ev-bars-wrap{display:grid;grid-template-columns:repeat(12,1fr);gap:4px;align-items:end;height:132px;padding:8px 2px 0;}',
      '.ev-bar-col{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px;cursor:pointer;}',
      '.ev-bar-track{width:100%;flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;}',
      '.ev-bar-fill{width:100%;min-height:4px;border-radius:6px 6px 2px 2px;background:var(--up-accent,#1f7a7e);position:relative;overflow:hidden;transition:height .45s cubic-bezier(.22,.8,.28,1),background .2s ease;}',
      '.ev-bar-fill.heavy{background:var(--act-accent,#c4573a);}',
      '.ev-bar-fill.over{background:#dc2626;box-shadow:0 0 8px rgba(220,38,38,.45);}',
      '.ev-bar-fill.selected{outline:2px solid var(--on-bg,#181c1b);outline-offset:1px;}',
      '.ev-bar-buf{position:absolute;top:0;left:0;right:0;background:rgba(255,255,255,.32);}',
      '.ev-bar-lbl{font-size:9px;font-weight:700;color:var(--on-variant,#565e59);}',
      '.ev-bar-lbl.heavy{color:var(--act-accent,#c4573a);}',
      '.ev-bar-lbl.over{color:#dc2626;}',
      '.ev-income-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;margin:8px 0 6px;border-radius:12px;background:var(--surface-variant,#ecece6);border:1px solid var(--outline,#e4e6df);}',
      '.ev-income-label{font-size:11.5px;font-weight:700;color:var(--on-bg,#181c1b);white-space:nowrap;}',
      '.ev-income-input-wrap{display:flex;align-items:center;gap:4px;background:var(--surface,#fff);border:1px solid var(--outline,#e4e6df);border-radius:9px;padding:4px 8px;}',
      '.ev-income-input-wrap:focus-within{border-color:var(--primary,#174a4f);}',
      '.ev-income-prefix{font-size:11px;font-weight:700;color:var(--on-variant,#565e59);}',
      '.ev-income-input{width:76px;border:0;outline:0;background:transparent;color:var(--on-bg,#181c1b);font:inherit;font-size:12.5px;font-weight:800;text-align:right;font-variant-numeric:tabular-nums;}',
      '.ev-ratio-box{margin:0 0 10px;padding:8px 10px;border-radius:12px;background:var(--surface-variant,#ecece6);display:flex;flex-direction:column;gap:5px;}',
      '.ev-ratio-meta{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10.5px;font-variant-numeric:tabular-nums;white-space:nowrap;}',
      '.ev-ratio-track{height:6px;border-radius:999px;background:var(--outline,#d8ddd6);overflow:hidden;}',
      '.ev-ratio-fill{height:100%;border-radius:999px;background:var(--up-accent,#1f7a7e);transition:width .35s ease,background .2s ease;}',
      '.ev-ratio-fill.warn{background:var(--act-accent,#c4573a);}',
      '.ev-ratio-fill.over{background:#dc2626;}',
      '.ev-forecast-detail{margin-top:10px;padding:9px 11px;border-radius:12px;background:var(--surface-variant,#ecece6);display:flex;align-items:center;justify-content:space-between;flex-wrap:nowrap;font-size:11.5px;gap:10px;}',

      /* AI Scan Modal */
      '.ev-scan-backdrop{position:fixed;inset:0;z-index:9990;background:rgba(8,12,12,.68);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:18px;animation:evFade .2s ease;}',
      '.ev-scan-modal{width:100%;max-width:368px;background:var(--surface,#fff);color:var(--on-bg,#181c1b);border:1px solid var(--outline,#e4e6df);border-radius:24px;padding:16px;box-shadow:0 24px 64px rgba(0,0,0,.45);display:flex;flex-direction:column;gap:12px;}',
      '.ev-scan-frame{position:relative;border-radius:18px;overflow:hidden;border:2px solid var(--primary,#174a4f);background:var(--surface-variant,#ecece6);padding:14px;min-height:166px;}',
      '.ev-scan-laser{position:absolute;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,#2dd4bf,#5eead4,#2dd4bf,transparent);box-shadow:0 0 14px 4px rgba(45,212,191,.65);top:0;animation:evLaser 1.35s ease-in-out infinite;pointer-events:none;}',
      '.ev-scan-laser.done{display:none;}',
      '.ev-bill-paper{background:#fff;color:#111827;border-radius:12px;padding:12px;box-shadow:0 4px 12px rgba(0,0,0,.08);font-size:11.5px;}',
      '.ev-bill-head{display:flex;justify-content:space-between;align-items:center;border-bottom:1px dashed #cbd5e1;padding-bottom:7px;margin-bottom:8px;}',
      '.ev-bill-row{display:flex;justify-content:space-between;margin:3px 0;}',
      '.ev-scan-fields{display:grid;grid-template-columns:1fr 1fr;gap:7px;}',
      '.ev-field-box{background:var(--surface-variant,#ecece6);border-radius:11px;padding:7px 9px;}',
      '.ev-field-box .k{font-size:9.5px;color:var(--on-variant,#565e59);text-transform:uppercase;font-weight:700;}',
      '.ev-field-box .v{font-size:12px;font-weight:700;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
      '.ev-sample-tabs{display:flex;gap:6px;flex-wrap:wrap;}',
      '.ev-sample-tab{font:inherit;font-size:11px;font-weight:700;padding:5px 10px;border-radius:999px;border:1px solid var(--outline,#e4e6df);background:var(--surface-variant,#ecece6);color:var(--on-variant,#565e59);cursor:pointer;}',
      '.ev-sample-tab.active{background:var(--primary,#174a4f);color:var(--on-primary,#fff);border-color:transparent;}',

      /* Notifications */
      '.ev-notif-group{margin-bottom:12px;}',
      '.ev-notif-gtitle{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;margin-bottom:6px;display:flex;align-items:center;justify-content:space-between;}',
      '.ev-notif-item{background:var(--surface-variant,#ecece6);border:1px solid var(--outline,#e4e6df);border-radius:15px;padding:10px 11px;margin-bottom:7px;display:flex;flex-direction:column;gap:8px;}',
      '.ev-notif-item.urgent{border-left:4px solid var(--act-accent,#c4573a);}',
      '.ev-notif-item.soon{border-left:4px solid #d99026;}',
      '.ev-notif-item.heads{border-left:4px solid var(--up-accent,#1f7a7e);}',
      '.ev-notif-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;}',
      '.ev-notif-actions{display:flex;gap:6px;}',

      '@keyframes evLaser{0%{top:6%;}50%{top:92%;}100%{top:6%;}}',
      '@keyframes evFade{from{opacity:0;}to{opacity:1;}}'
    ].join('\n');
    document.head.appendChild(style);
  }

  /* -------------------------------------------------------------------------- */
  /*  Utilities                                                                 */
  /* -------------------------------------------------------------------------- */
  var MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  var MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  var CATEGORY_PALETTE = [
    { match: /util|electric|water|tnb|syabas|air|indah/i, label: 'Utilities', icon: '⚡', color: '#1f7a7e' },
    { match: /veh|car|road|motor|auto|jpj|puspakom/i, label: 'Vehicle', icon: '🚗', color: '#c4573a' },
    { match: /insur|takaful|policy/i, label: 'Insurance', icon: '🛡️', color: '#3b82f6' },
    { match: /telco|fibre|wifi|broadband|unifi|maxis|celcom|digi|internet/i, label: 'Telco', icon: '📡', color: '#8b5cf6' },
    { match: /hous|rent|mort|cukai|quit|assessment|home|condo|maint/i, label: 'Housing', icon: '🏠', color: '#0f766e' },
    { match: /tax|lhdn|fin|bank|loan|card|epf|kwsp/i, label: 'Finance', icon: '💳', color: '#d97706' },
    { match: /health|med|dental|clinic|doctor/i, label: 'Health', icon: '🏥', color: '#ec4899' },
    { match: /doc|pass|visa|ic|mykad|license|lesen|renew/i, label: 'Documents', icon: '🛂', color: '#4f705b' },
    { match: /warrant|laptop|tech|device|sub/i, label: 'Tech', icon: '💻', color: '#6366f1' }
  ];
  var FALLBACK_COLORS = ['#1f7a7e', '#c4573a', '#4f705b', '#d97706', '#6366f1', '#ec4899', '#0ea5e9', '#84cc16'];

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function defaultFormatMoney(amount) {
    var num = Number(amount);
    if (!isFinite(num)) num = 0;
    return 'RM ' + num.toLocaleString('en-MY', {
      minimumFractionDigits: num % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
  }

  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  function parseDateLocal(iso) {
    if (!iso) return null;
    if (iso instanceof Date) return isNaN(iso.getTime()) ? null : startOfDay(iso);
    var s = String(iso).trim();
    var m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) {
      return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    }
    var parsed = new Date(s);
    return isNaN(parsed.getTime()) ? null : startOfDay(parsed);
  }

  function toIsoDate(date) {
    var d = parseDateLocal(date) || startOfDay(new Date());
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function addDaysIso(days) {
    var d = startOfDay(new Date());
    d.setDate(d.getDate() + Number(days || 0));
    return toIsoDate(d);
  }

  function daysUntil(iso) {
    var target = parseDateLocal(iso);
    if (!target) return 9999;
    var today = startOfDay(new Date());
    return Math.round((target.getTime() - today.getTime()) / 86400000);
  }

  function getItemDueIso(item) {
    return item && (item.dueDateIso || item.dueDate || item.due || null);
  }

  function getItemCost(item) {
    if (!item) return 0;
    var raw = item.estimatedCost != null ? item.estimatedCost
      : item.cost != null ? item.cost
      : item.amount != null ? item.amount : 0;
    var n = Number(raw);
    return isFinite(n) && n >= 0 ? n : 0;
  }

  function isItemActive(item) {
    if (!item) return false;
    if (item.completed === true || item.done === true || item.archived === true) return false;
    if (typeof item.status === 'string' && /comp|done|arch/i.test(item.status)) return false;
    return true;
  }

  function getCategoryMeta(cat) {
    var str = String(cat || 'General');
    for (var i = 0; i < CATEGORY_PALETTE.length; i++) {
      if (CATEGORY_PALETTE[i].match.test(str)) {
        return {
          name: str,
          icon: CATEGORY_PALETTE[i].icon,
          color: CATEGORY_PALETTE[i].color
        };
      }
    }
    var hash = 0;
    for (var j = 0; j < str.length; j++) hash = (hash * 31 + str.charCodeAt(j)) >>> 0;
    return { name: str, icon: '📌', color: FALLBACK_COLORS[hash % FALLBACK_COLORS.length] };
  }

  function getUrgencyClass(days) {
    if (days < 0) return 'act';
    if (days <= 7) return 'up';
    return 'lat';
  }

  function formatCountdown(days) {
    if (days === 0) return 'Due today';
    if (days === 1) return 'Tomorrow';
    if (days === -1) return '1d overdue';
    if (days < -1) return Math.abs(days) + 'd overdue';
    return 'In ' + days + 'd';
  }

  function formatShortDate(iso) {
    var d = parseDateLocal(iso);
    if (!d) return '—';
    return d.getDate() + ' ' + MONTH_SHORT[d.getMonth()] + ' ' + d.getFullYear();
  }

  function copyText(text, onCopy) {
    var value = String(text == null ? '' : text);
    function finish() {
      if (typeof onCopy === 'function') onCopy(value);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(finish).catch(function () {
        fallbackCopy(value);
        finish();
      });
    } else {
      fallbackCopy(value);
      finish();
    }
  }

  function fallbackCopy(value) {
    var ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  /* -------------------------------------------------------------------------- */
  /*  6. getRankInfo(xp)                                                        */
  /* -------------------------------------------------------------------------- */
  function getRankInfo(xp) {
    var safeXp = Math.max(0, Math.floor(Number(xp) || 0));
    if (safeXp < 250) {
      return {
        rank: 'Recruit',
        level: 1,
        nextXp: 250,
        progressPct: Math.min(100, Math.round((safeXp / 250) * 100))
      };
    }
    if (safeXp < 600) {
      return {
        rank: 'Scout',
        level: 2,
        nextXp: 600,
        progressPct: Math.min(100, Math.round(((safeXp - 250) / 350) * 100))
      };
    }
    if (safeXp < 1100) {
      return {
        rank: 'Navigator',
        level: 3,
        nextXp: 1100,
        progressPct: Math.min(100, Math.round(((safeXp - 600) / 500) * 100))
      };
    }
    var extra = safeXp - 1100;
    var extraLevels = Math.floor(extra / 500);
    var level = 4 + extraLevels;
    var floor = 1100 + extraLevels * 500;
    var nextXp = floor + 500;
    return {
      rank: 'Zen Master',
      level: level,
      nextXp: nextXp,
      progressPct: Math.min(100, Math.round(((safeXp - floor) / 500) * 100))
    };
  }

  /* -------------------------------------------------------------------------- */
  /*  1. renderCalendar(container, items, { formatMoney, onSelectItem })        */
  /* -------------------------------------------------------------------------- */
  var calStateMap = new WeakMap();

  function renderCalendar(container, items, opts) {
    if (!container) return;
    ensureStyles();
    opts = opts || {};
    var formatMoney = typeof opts.formatMoney === 'function' ? opts.formatMoney : defaultFormatMoney;
    var onSelectItem = typeof opts.onSelectItem === 'function' ? opts.onSelectItem : null;
    var list = (Array.isArray(items) ? items : []).filter(isItemActive);

    var today = startOfDay(new Date());
    var todayIso = toIsoDate(today);

    var state = calStateMap.get(container);
    if (!state) {
      state = {
        year: today.getFullYear(),
        month: today.getMonth(),
        selectedIso: todayIso
      };
      calStateMap.set(container, state);
    }

    // Index items by YYYY-MM-DD
    var byDate = Object.create(null);
    list.forEach(function (it) {
      var dIso = getItemDueIso(it);
      var parsed = parseDateLocal(dIso);
      if (!parsed) return;
      var key = toIsoDate(parsed);
      if (!byDate[key]) byDate[key] = [];
      byDate[key].push(it);
    });

    function build() {
      var firstOfMonth = new Date(state.year, state.month, 1);
      var startWeekday = firstOfMonth.getDay();
      var daysInMonth = new Date(state.year, state.month + 1, 0).getDate();
      var totalCells = Math.ceil((startWeekday + daysInMonth) / 7) * 7;

      var cellsHtml = '';
      for (var i = 0; i < totalCells; i++) {
        var cellDate = new Date(state.year, state.month, 1 - startWeekday + i);
        var iso = toIsoDate(cellDate);
        var inMonth = cellDate.getMonth() === state.month;
        var dayItems = byDate[iso] || [];
        var isToday = iso === todayIso;
        var isSelected = iso === state.selectedIso;

        var dotsHtml = '';
        var shown = Math.min(3, dayItems.length);
        for (var j = 0; j < shown; j++) {
          var cls = getUrgencyClass(daysUntil(getItemDueIso(dayItems[j])));
          dotsHtml += '<span class="cal-dot ev-cal-dot ' + cls + '"></span>';
        }
        if (dayItems.length > 3) {
          dotsHtml += '<span style="font-size:8.5px;font-weight:800;line-height:1;">+' + (dayItems.length - 3) + '</span>';
        }

        cellsHtml +=
          '<button type="button" class="cal-day ev-cal-cell' +
          (inMonth ? '' : ' muted') +
          (isToday ? ' today' : '') +
          (isSelected ? ' selected' : '') +
          (dayItems.length ? ' has-items' : '') +
          '" data-iso="' + iso + '" aria-label="' + escapeHtml(formatShortDate(iso)) +
          (dayItems.length ? ', ' + dayItems.length + ' due' : '') + '">' +
          '<span class="ev-num">' + cellDate.getDate() + '</span>' +
          '<span class="ev-cal-dots">' + dotsHtml + '</span>' +
          '</button>';
      }

      var selectedItems = (byDate[state.selectedIso] || []).slice().sort(function (a, b) {
        return getItemCost(b) - getItemCost(a);
      });

      var selectedTotal = selectedItems.reduce(function (sum, it) {
        return sum + getItemCost(it);
      }, 0);

      var agendaHtml = '';
      if (selectedItems.length > 0) {
        agendaHtml = selectedItems.map(function (it) {
          var meta = getCategoryMeta(it.category);
          var du = daysUntil(getItemDueIso(it));
          var uCls = getUrgencyClass(du);
          var cost = getItemCost(it);
          return (
            '<div class="ev-agenda-item" data-item-id="' + escapeHtml(it.id) + '">' +
              '<div class="ev-agenda-ico">' + meta.icon + '</div>' +
              '<div class="ev-agenda-body">' +
                '<div class="ev-agenda-title">' + escapeHtml(it.title || 'Untitled item') + '</div>' +
                '<div class="ev-agenda-meta">' +
                  escapeHtml(it.category || 'General') + ' · ' +
                  '<span class="ev-pill ' + uCls + '" style="padding:1px 6px;font-size:10px;">' + escapeHtml(formatCountdown(du)) + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="ev-agenda-cost">' + (cost > 0 ? escapeHtml(formatMoney(cost)) : '<span class="ev-sub">—</span>') + '</div>' +
            '</div>'
          );
        }).join('');
      } else {
        // Find next upcoming item for quick jump
        var nextItem = list.slice().filter(function (it) {
          var p = parseDateLocal(getItemDueIso(it));
          return p && p.getTime() >= today.getTime();
        }).sort(function (a, b) {
          return parseDateLocal(getItemDueIso(a)) - parseDateLocal(getItemDueIso(b));
        })[0];

        var nextDueDate = nextItem ? parseDateLocal(getItemDueIso(nextItem)) : null;
        var nextShort = nextDueDate ? (nextDueDate.getDate() + ' ' + MONTH_SHORT[nextDueDate.getMonth()]) : '';

        agendaHtml =
          '<div class="ev-empty">' +
            '<div style="font-size:22px;margin-bottom:4px;">🌿</div>' +
            '<div style="font-weight:700;color:var(--on-bg,#181c1b);">Clear horizon on this day</div>' +
            '<div style="margin-top:3px;">No bills or renewals due ' + escapeHtml(formatShortDate(state.selectedIso)) + '.</div>' +
            (nextItem && nextDueDate
              ? '<button type="button" class="ev-btn ev-jump-btn" data-jump-iso="' + escapeHtml(toIsoDate(nextDueDate)) + '">' +
                  '<span class="ev-jump-kicker">Next up</span>' +
                  '<span class="ev-jump-main">' +
                    '<span class="ev-jump-title">' + escapeHtml(nextItem.title) + '</span>' +
                    '<span class="ev-jump-date">· ' + escapeHtml(nextShort) + '</span>' +
                  '</span>' +
                '</button>'
              : '') +
          '</div>';
      }

      container.innerHTML =
        '<div class="ev-root">' +
          '<div class="ev-card">' +
            '<div class="ev-cal-head">' +
              '<div>' +
                '<div class="ev-cal-month">' + MONTH_NAMES[state.month] + ' ' + state.year + '</div>' +
                '<div class="ev-sub">' + list.length + ' active radar item' + (list.length === 1 ? '' : 's') + '</div>' +
              '</div>' +
              '<div class="ev-cal-nav">' +
                '<button type="button" class="ev-btn" data-cal-nav="-1" aria-label="Previous month">‹</button>' +
                '<button type="button" class="ev-btn" data-cal-today="1" style="padding:7px 9px;">Today</button>' +
                '<button type="button" class="ev-btn" data-cal-nav="1" aria-label="Next month">›</button>' +
              '</div>' +
            '</div>' +
            '<div class="ev-cal-weekdays">' + WEEKDAYS.map(function (w) { return '<div>' + w + '</div>'; }).join('') + '</div>' +
            '<div class="cal-grid ev-cal-grid">' + cellsHtml + '</div>' +
            '<div class="ev-cal-legend">' +
              '<span><i class="ev-dot-swatch" style="background:#e05a3a;"></i>Overdue</span>' +
              '<span><i class="ev-dot-swatch" style="background:#d99026;"></i>Soon (≤7d)</span>' +
              '<span><i class="ev-dot-swatch" style="background:#1f9d8c;"></i>Later</span>' +
            '</div>' +
          '</div>' +
          '<div class="ev-card">' +
            '<div class="ev-card-title">' +
              '<span>Agenda · ' + escapeHtml(formatShortDate(state.selectedIso)) + '</span>' +
              (selectedItems.length
                ? '<span class="ev-pill up">' + selectedItems.length + ' due' + (selectedTotal > 0 ? ' · ' + escapeHtml(formatMoney(selectedTotal)) : '') + '</span>'
                : '<span class="ev-pill lat">Free</span>') +
            '</div>' +
            '<div style="display:flex;flex-direction:column;gap:8px;">' + agendaHtml + '</div>' +
          '</div>' +
        '</div>';

      // Wire events
      container.querySelectorAll('[data-cal-nav]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var delta = Number(btn.getAttribute('data-cal-nav'));
          var next = new Date(state.year, state.month + delta, 1);
          state.year = next.getFullYear();
          state.month = next.getMonth();
          build();
        });
      });

      var todayBtn = container.querySelector('[data-cal-today]');
      if (todayBtn) {
        todayBtn.addEventListener('click', function () {
          state.year = today.getFullYear();
          state.month = today.getMonth();
          state.selectedIso = todayIso;
          build();
        });
      }

      container.querySelectorAll('[data-iso]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var iso = btn.getAttribute('data-iso');
          var d = parseDateLocal(iso);
          if (d) {
            state.year = d.getFullYear();
            state.month = d.getMonth();
            state.selectedIso = iso;
            build();
          }
        });
      });

      var jumpBtn = container.querySelector('[data-jump-iso]');
      if (jumpBtn) {
        jumpBtn.addEventListener('click', function () {
          var iso = jumpBtn.getAttribute('data-jump-iso');
          var d = parseDateLocal(iso);
          if (d) {
            state.year = d.getFullYear();
            state.month = d.getMonth();
            state.selectedIso = iso;
            build();
          }
        });
      }

      container.querySelectorAll('.ev-agenda-item').forEach(function (el) {
        el.addEventListener('click', function () {
          if (!onSelectItem) return;
          var id = el.getAttribute('data-item-id');
          var found = list.find(function (it) { return String(it.id) === String(id); });
          if (found) onSelectItem(found);
        });
      });
    }

    build();
  }

  /* -------------------------------------------------------------------------- */
  /*  2. renderVault(container, vaultItems, { onCopy, onAddVault })             */
  /* -------------------------------------------------------------------------- */
  var DEFAULT_VAULT_ITEMS = [
    {
      id: 'vault-roadtax',
      title: 'Road Tax & Insurance',
      subtitle: 'Perodua Myvi · JPJ / Takaful',
      category: 'Vehicle',
      icon: '🚗',
      number: 'MYV-8824 • TKL-2026-44910',
      expiry: addDaysIso(42),
      holder: 'Etiqa Motor Takaful',
      notes: 'NCD 55% · Renewal via MyEG / JPJ',
      gradient: 'linear-gradient(135deg,#0f4c5c 0%,#1f7a7e 55%,#2ea39c 100%)'
    },
    {
      id: 'vault-laptop',
      title: 'Laptop Warranty',
      subtitle: 'AppleCare+ · MacBook Pro 14"',
      category: 'Warranty',
      icon: '💻',
      number: 'C02ZV8M9MD6R',
      expiry: addDaysIso(215),
      holder: 'Apple Malaysia',
      notes: 'Accidental damage + battery coverage',
      gradient: 'linear-gradient(135deg,#312e81 0%,#4f46e5 55%,#6366f1 100%)'
    },
    {
      id: 'vault-passport',
      title: 'Malaysian Passport',
      subtitle: 'Jabatan Imigresen Malaysia',
      category: 'Documents',
      icon: '🛂',
      number: 'A58492017',
      expiry: addDaysIso(640),
      holder: 'Biometric · 5-Year',
      notes: 'Keep 6 months validity before flying',
      gradient: 'linear-gradient(135deg,#7f1d1d 0%,#b4533c 60%,#c4573a 100%)'
    },
    {
      id: 'vault-fibre',
      title: 'Home Fibre Account',
      subtitle: 'Unifi Home 300Mbps',
      category: 'Telco',
      icon: '📡',
      number: '1048829104',
      expiry: addDaysIso(16),
      holder: 'Telekom Malaysia (TM)',
      notes: 'RM 129/mo · Auto-debit JomPAY',
      gradient: 'linear-gradient(135deg,#1e3a5f 0%,#0f766e 60%,#14b8a6 100%)'
    }
  ];

  var VAULT_GRADIENTS = [
    'linear-gradient(135deg,#0f4c5c 0%,#1f7a7e 60%,#2ea39c 100%)',
    'linear-gradient(135deg,#312e81 0%,#4f46e5 60%,#6366f1 100%)',
    'linear-gradient(135deg,#7f1d1d 0%,#b4533c 60%,#c4573a 100%)',
    'linear-gradient(135deg,#1e3a5f 0%,#0f766e 60%,#14b8a6 100%)',
    'linear-gradient(135deg,#365314 0%,#4f705b 60%,#65a30d 100%)'
  ];

  function renderVault(container, vaultItems, opts) {
    if (!container) return;
    ensureStyles();
    opts = opts || {};
    var onCopy = typeof opts.onCopy === 'function' ? opts.onCopy : null;
    var onAddVault = typeof opts.onAddVault === 'function' ? opts.onAddVault : null;

    var cards = Array.isArray(vaultItems) ? vaultItems : [];

    if (!cards.length) {
      container.innerHTML =
        '<div class="ev-root">' +
          '<div class="ev-card-title" style="margin:2px 2px 0;">' +
            '<div>' +
              '<div style="font-size:16px;font-weight:800;">Digital Vault</div>' +
              '<div class="ev-sub">Store important policy &amp; account numbers locally</div>' +
            '</div>' +
            '<button type="button" class="ev-btn primary" data-add-vault="1">+ Add</button>' +
          '</div>' +
          '<div class="ev-card" style="text-align:center;padding:28px 20px;">' +
            '<div style="font-size:15px;font-weight:700;margin-bottom:6px;">Your Vault is empty</div>' +
            '<div class="ev-sub" style="margin-bottom:14px;">Save road tax policies, warranties, passport details, or fibre account numbers here.</div>' +
            '<button type="button" class="ev-btn primary" data-add-vault="1">+ Add first card</button>' +
          '</div>' +
        '</div>';
      container.querySelectorAll('[data-add-vault]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (onAddVault) onAddVault();
        });
      });
      return;
    }

    var cardsHtml = cards.map(function (card, idx) {
      var grad = card.gradient || card.color || VAULT_GRADIENTS[idx % VAULT_GRADIENTS.length];
      var num = card.number || card.policyNumber || card.accountNumber || card.code || '—';
      var expiry = card.expiry || card.expiryDate || card.dueDateIso || null;
      var du = expiry ? daysUntil(expiry) : null;
      var statusLabel = du == null ? 'Stored'
        : du < 0 ? 'Expired'
        : du <= 30 ? 'Expiring ' + du + 'd'
        : 'Active';
      var statusCls = du == null ? 'lat' : du < 0 ? 'act' : du <= 30 ? 'up' : 'lat';
      var icon = card.icon || getCategoryMeta(card.category || card.title).icon;
      var subtitle = card.subtitle || card.provider || card.holder || card.category || 'Protected Document';

      return (
        '<div class="vault-card ev-vault-card" data-vault-idx="' + idx + '" tabindex="0" role="button" aria-label="' + escapeHtml(card.title) + ', tap to flip">' +
          '<div class="vault-inner ev-vault-inner">' +
            '<div class="vault-front ev-vault-face ev-vault-front" style="background:' + escapeHtml(grad) + ';">' +
              '<div class="ev-vault-top">' +
                '<span class="ev-vault-label">' + escapeHtml(card.category || 'Vault') + '</span>' +
                '<span class="ev-vault-badge">' + escapeHtml(statusLabel) + '</span>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:12px;">' +
                '<span style="font-size:28px;filter:drop-shadow(0 2px 6px rgba(0,0,0,.22));">' + icon + '</span>' +
                '<div style="min-width:0;">' +
                  '<div class="ev-vault-title">' + escapeHtml(card.title || 'Vault Card') + '</div>' +
                  '<div style="font-size:11.5px;opacity:.88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(subtitle) + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="ev-vault-hint">' +
                '<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;">' + (expiry ? 'Exp: ' + escapeHtml(formatShortDate(expiry)) : 'No expiry set') + '</span>' +
                '<span style="flex-shrink:0;white-space:nowrap;">Flip ↻</span>' +
              '</div>' +
            '</div>' +
            '<div class="vault-back ev-vault-face ev-vault-back">' +
              '<div class="ev-vault-top">' +
                '<div style="font-size:12px;font-weight:800;display:flex;align-items:center;gap:6px;">' +
                  '<span>' + icon + '</span><span>' + escapeHtml(card.title || 'Details') + '</span>' +
                '</div>' +
                '<span class="ev-pill ' + statusCls + '">' + escapeHtml(statusLabel) + '</span>' +
              '</div>' +
              '<div style="display:flex;flex-direction:column;gap:5px;">' +
                '<div class="ev-sub" style="font-weight:700;text-transform:uppercase;font-size:9.5px;letter-spacing:.05em;">Policy / Account Number</div>' +
                '<div class="ev-vault-num">' + escapeHtml(num) + '</div>' +
              '</div>' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                '<div style="min-width:0;">' +
                  '<div class="ev-sub" style="font-size:10.5px;">' + (expiry ? 'Expires ' + escapeHtml(formatShortDate(expiry)) : 'Stored locally') + '</div>' +
                  (card.notes ? '<div class="ev-sub" style="font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px;">' + escapeHtml(card.notes) + '</div>' : '') +
                '</div>' +
                '<button type="button" class="ev-btn primary" data-copy-val="' + escapeHtml(num) + '" style="flex-shrink:0;padding:6px 11px;">Copy</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    container.innerHTML =
      '<div class="ev-root">' +
        '<div class="ev-card-title" style="margin:2px 2px 0;">' +
          '<div>' +
            '<div style="font-size:16px;font-weight:800;">Digital Vault</div>' +
            '<div class="ev-sub">Tap any card to flip &amp; copy credentials</div>' +
          '</div>' +
          '<button type="button" class="ev-btn primary" data-add-vault="1">+ Add</button>' +
        '</div>' +
        '<div class="ev-vault-stack">' + cardsHtml + '</div>' +
      '</div>';

    // Add button
    var addBtn = container.querySelector('[data-add-vault]');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        if (onAddVault) onAddVault();
      });
    }

    // Flip interaction
    container.querySelectorAll('.ev-vault-card').forEach(function (cardEl) {
      var inner = cardEl.querySelector('.ev-vault-inner');
      function toggleFlip() {
        if (inner) inner.classList.toggle('flipped');
      }
      cardEl.addEventListener('click', function (e) {
        if (e.target && e.target.closest('[data-copy-val]')) return;
        toggleFlip();
      });
      cardEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFlip();
        }
      });
    });

    // Copy buttons
    container.querySelectorAll('[data-copy-val]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var text = btn.getAttribute('data-copy-val') || '';
        copyText(text, onCopy);
        var prev = btn.textContent;
        btn.textContent = 'Copied ✓';
        btn.disabled = true;
        setTimeout(function () {
          btn.textContent = prev;
          btn.disabled = false;
        }, 1400);
      });
    });
  }

  /* -------------------------------------------------------------------------- */
  /*  3. renderInsights(container, items, { formatMoney, xp, streak })          */
  /* -------------------------------------------------------------------------- */
  function estimateMonthlyHit(item, targetYear, targetMonth) {
    var cost = getItemCost(item);
    if (cost <= 0) return 0;
    var due = parseDateLocal(getItemDueIso(item));
    if (!due) return 0;
    var rec = String(item.recurrence || 'none').toLowerCase();

    var sameMonth = due.getFullYear() === targetYear && due.getMonth() === targetMonth;
    if (rec === 'none' || rec === 'once' || rec === 'one-time' || rec === '') {
      return sameMonth ? cost : 0;
    }

    var monthsDiff = (targetYear - due.getFullYear()) * 12 + (targetMonth - due.getMonth());
    if (monthsDiff < 0) return 0;

    if (rec.indexOf('month') >= 0) {
      if (rec.indexOf('bi') >= 0 || rec.indexOf('2') >= 0) return monthsDiff % 2 === 0 ? cost : 0;
      return cost;
    }
    if (rec.indexOf('quarter') >= 0) return monthsDiff % 3 === 0 ? cost : 0;
    if (rec.indexOf('half') >= 0 || rec.indexOf('semi') >= 0 || rec.indexOf('6') >= 0) return monthsDiff % 6 === 0 ? cost : 0;
    if (rec.indexOf('year') >= 0 || rec.indexOf('annual') >= 0) return monthsDiff % 12 === 0 ? cost : 0;
    if (rec.indexOf('week') >= 0) return cost * 4;
    return sameMonth ? cost : 0;
  }

  function renderInsights(container, items, opts) {
    if (!container) return;
    ensureStyles();
    opts = opts || {};
    var formatMoney = typeof opts.formatMoney === 'function' ? opts.formatMoney : defaultFormatMoney;
    var xp = Math.max(0, Math.floor(Number(opts.xp) || 0));
    var streak = Math.max(0, Math.floor(Number(opts.streak) || 0));
    var incomeRaw = opts.monthlyIncome != null ? Number(opts.monthlyIncome) : 4500;
    var income = isFinite(incomeRaw) && incomeRaw >= 0 ? incomeRaw : 4500;
    var onIncomeChange = typeof opts.onIncomeChange === 'function' ? opts.onIncomeChange : null;
    var list = (Array.isArray(items) ? items : []).filter(isItemActive);

    var rankInfo = getRankInfo(xp);
    var rankEmoji = rankInfo.rank === 'Zen Master' ? '👑'
      : rankInfo.rank === 'Navigator' ? '🧭'
      : rankInfo.rank === 'Scout' ? '🛡️' : '🌱';

    // Category spend aggregation
    var catTotals = Object.create(null);
    var totalSpend = 0;
    list.forEach(function (it) {
      var cost = getItemCost(it);
      if (cost <= 0) return;
      var cat = String(it.category || 'General');
      if (!catTotals[cat]) {
        var meta = getCategoryMeta(cat);
        catTotals[cat] = { name: cat, color: meta.color, icon: meta.icon, value: 0, count: 0 };
      }
      catTotals[cat].value += cost;
      catTotals[cat].count += 1;
      totalSpend += cost;
    });

    var catArr = Object.keys(catTotals).map(function (k) { return catTotals[k]; }).sort(function (a, b) {
      return b.value - a.value;
    });

    // Build SVG donut chart (148x148, r=58, stroke=14 -> 102px inner hole)
    function formatDonutAmountHtml(value) {
      var formatted = String(formatMoney(value) || '');
      var m = formatted.match(/^([A-Za-z$€£¥]+)\s*(.+)$/);
      if (m) {
        return '<span class="ev-donut-cur">' + escapeHtml(m[1]) + '</span><span>' + escapeHtml(m[2]) + '</span>';
      }
      return escapeHtml(formatted);
    }
    var radius = 58;
    var circumference = 2 * Math.PI * radius;
    var offset = 0;
    var donutSegments = '';
    if (totalSpend > 0) {
      donutSegments = catArr.map(function (c, i) {
        var frac = c.value / totalSpend;
        var dash = Math.max(2, frac * circumference);
        var seg =
          '<circle class="ev-donut-seg" data-cat-idx="' + i + '" cx="74" cy="74" r="' + radius + '" ' +
          'fill="none" stroke="' + escapeHtml(c.color) + '" stroke-width="14" ' +
          'stroke-dasharray="0 ' + circumference.toFixed(2) + '" ' +
          'data-target-dash="' + dash.toFixed(2) + ' ' + circumference.toFixed(2) + '" ' +
          'stroke-dashoffset="' + (-offset).toFixed(2) + '" ' +
          'transform="rotate(-90 74 74)" ' +
          'style="transition:stroke-dasharray .85s cubic-bezier(.22,.8,.28,1),opacity .2s ease;cursor:pointer;" />';
        offset += dash;
        return seg;
      }).join('');
    }

    var legendHtml = catArr.length
      ? catArr.slice(0, 6).map(function (c, i) {
          var pct = totalSpend > 0 ? Math.round((c.value / totalSpend) * 100) : 0;
          return (
            '<div class="ev-legend-row" data-cat-idx="' + i + '">' +
              '<div class="ev-legend-left">' +
                '<span class="ev-dot-swatch" style="background:' + escapeHtml(c.color) + ';width:9px;height:9px;"></span>' +
                '<span class="ev-legend-name">' + escapeHtml(c.name) + '</span>' +
              '</div>' +
              '<span style="font-weight:700;white-space:nowrap;">' + pct + '%</span>' +
            '</div>'
          );
        }).join('')
      : '<div class="ev-sub">Add items with RM estimates to visualize category spend.</div>';

    // 12-month forecast baseline
    var now = startOfDay(new Date());
    var baseMonths = [];
    for (var m = 0; m < 12; m++) {
      var dt = new Date(now.getFullYear(), now.getMonth() + m, 1);
      var sum = 0;
      var cnt = 0;
      list.forEach(function (it) {
        var hit = estimateMonthlyHit(it, dt.getFullYear(), dt.getMonth());
        if (hit > 0) {
          sum += hit;
          cnt += 1;
        }
      });
      baseMonths.push({
        label: MONTH_SHORT[dt.getMonth()],
        fullLabel: MONTH_NAMES[dt.getMonth()] + ' ' + dt.getFullYear(),
        base: sum,
        count: cnt
      });
    }

    var tierNames = ['Recruit', 'Scout', 'Navigator', 'Zen Master'];
    var tiersHtml = tierNames.map(function (t) {
      return '<div class="ev-tier' + (t === rankInfo.rank ? ' active' : '') + '">' + t + '</div>';
    }).join('');

    container.innerHTML =
      '<div class="ev-root">' +
        // Rank card
        '<div class="ev-rank-card">' +
          '<div class="ev-rank-top">' +
            '<div class="ev-shield">' + rankEmoji + '</div>' +
            '<div style="flex:1;min-width:0;">' +
              '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                '<span style="font-size:15px;font-weight:800;">' + escapeHtml(rankInfo.rank) + '</span>' +
                '<span class="ev-pill up">Lv.' + rankInfo.level + '</span>' +
                (streak > 0 ? '<span class="ev-pill act">🔥 ' + streak + 'd</span>' : '') +
              '</div>' +
              '<div class="ev-sub" style="margin-top:2px;">Admin Shield · ' + xp + ' / ' + rankInfo.nextXp + ' XP (' + rankInfo.progressPct + '%)</div>' +
            '</div>' +
          '</div>' +
          '<div class="xp-bar ev-xp-track">' +
            '<div class="ev-xp-fill" data-xp-pct="' + rankInfo.progressPct + '"></div>' +
          '</div>' +
          '<div class="ev-tiers">' + tiersHtml + '</div>' +
        '</div>' +

        // Category spend donut
        '<div class="ev-card">' +
          '<div class="ev-card-title">' +
            '<span>Spend by Category</span>' +
            '<span class="ev-pill lat">' + list.length + ' active</span>' +
          '</div>' +
          '<div class="ev-donut-wrap">' +
            '<div class="ev-donut-box">' +
              '<svg viewBox="0 0 148 148" width="148" height="148" role="img" aria-label="Category spend chart">' +
                '<circle cx="74" cy="74" r="' + radius + '" fill="none" stroke="var(--outline,#e4e6df)" stroke-width="14" />' +
                donutSegments +
              '</svg>' +
              '<div class="ev-donut-center">' +
                '<div class="ev-donut-val" data-donut-val="1">' + formatDonutAmountHtml(totalSpend) + '</div>' +
                '<div class="ev-donut-lbl" data-donut-lbl="1">Total Est.</div>' +
              '</div>' +
            '</div>' +
            '<div class="ev-donut-legend">' + legendHtml + '</div>' +
          '</div>' +
        '</div>' +

        // 12-month cashflow forecast
        '<div class="ev-card">' +
          '<div class="ev-card-title">' +
            '<span>12-Month RM Forecast</span>' +
            '<span class="ev-pill act" data-heavy-badge="1">0 heavy</span>' +
          '</div>' +
          '<div class="ev-sub">Compare upcoming bills against your salary &amp; buffer.</div>' +
          '<div class="ev-income-row">' +
            '<label class="ev-income-label" for="evIncomeInput">Monthly Income</label>' +
            '<div class="ev-income-input-wrap">' +
              '<span class="ev-income-prefix">RM</span>' +
              '<input id="evIncomeInput" class="ev-income-input" type="number" min="0" step="100" value="' + escapeHtml(income) + '" data-income-input="1" aria-label="Monthly Income in RM" />' +
            '</div>' +
          '</div>' +
          '<div class="ev-slider-row">' +
            '<span style="font-size:11.5px;font-weight:700;min-width:68px;">Buffer: <span data-buf-val="1">10%</span></span>' +
            '<input type="range" min="0" max="40" step="5" value="10" data-buf-slider="1" aria-label="Buffer percentage" />' +
          '</div>' +
          '<div class="ev-ratio-box" data-ratio-box="1"></div>' +
          '<div class="bar-chart ev-bars-wrap" data-bars-wrap="1"></div>' +
          '<div class="ev-forecast-detail" data-forecast-detail="1"></div>' +
        '</div>' +
      '</div>';

    // Animate XP bar and donut segments
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        var xpFill = container.querySelector('.ev-xp-fill');
        if (xpFill) xpFill.style.width = xpFill.getAttribute('data-xp-pct') + '%';
        container.querySelectorAll('.ev-donut-seg').forEach(function (seg) {
          seg.setAttribute('stroke-dasharray', seg.getAttribute('data-target-dash'));
        });
      });
    });

    // Interactive donut selection
    var donutValEl = container.querySelector('[data-donut-val]');
    var donutLblEl = container.querySelector('[data-donut-lbl]');
    var selectedCatIdx = -1;
    function selectCat(idx) {
      selectedCatIdx = selectedCatIdx === idx ? -1 : idx;
      container.querySelectorAll('.ev-legend-row').forEach(function (row) {
        row.classList.toggle('active', Number(row.getAttribute('data-cat-idx')) === selectedCatIdx);
      });
      container.querySelectorAll('.ev-donut-seg').forEach(function (seg) {
        var sIdx = Number(seg.getAttribute('data-cat-idx'));
        seg.style.opacity = selectedCatIdx === -1 || sIdx === selectedCatIdx ? '1' : '0.28';
      });
      if (selectedCatIdx >= 0 && catArr[selectedCatIdx]) {
        donutValEl.innerHTML = formatDonutAmountHtml(catArr[selectedCatIdx].value);
        donutLblEl.textContent = catArr[selectedCatIdx].name;
      } else {
        donutValEl.innerHTML = formatDonutAmountHtml(totalSpend);
        donutLblEl.textContent = 'Total Est.';
      }
    }
    container.querySelectorAll('[data-cat-idx]').forEach(function (el) {
      el.addEventListener('click', function () {
        selectCat(Number(el.getAttribute('data-cat-idx')));
      });
    });

    // Forecast bar chart + buffer slider + income ratio
    var barsWrap = container.querySelector('[data-bars-wrap]');
    var detailEl = container.querySelector('[data-forecast-detail]');
    var ratioBoxEl = container.querySelector('[data-ratio-box]');
    var incomeInputEl = container.querySelector('[data-income-input]');
    var sliderEl = container.querySelector('[data-buf-slider]');
    var bufValEl = container.querySelector('[data-buf-val]');
    var heavyBadgeEl = container.querySelector('[data-heavy-badge]');
    var selectedMonthIdx = 0;

    function updateForecast() {
      var bufPct = Number(sliderEl.value) || 0;
      bufValEl.textContent = bufPct + '%';

      var computed = baseMonths.map(function (m) {
        var buffer = m.base * (bufPct / 100);
        return {
          label: m.label,
          fullLabel: m.fullLabel,
          base: m.base,
          buffer: buffer,
          total: m.base + buffer,
          count: m.count
        };
      });

      var totalYear = computed.reduce(function (s, m) { return s + m.total; }, 0);
      var avg = totalYear / 12;
      var heavyThreshold = Math.max(1, avg * 1.2);
      var maxVal = Math.max.apply(null, computed.map(function (m) { return m.total; }).concat([1]));
      var heavyCount = 0;

      // Income vs Bills summary ratio bar
      if (income > 0) {
        var avgPct = Math.round((avg / income) * 100);
        var avgLeftover = income - avg;
        var avgOver = avgLeftover < 0;
        var fillClass = avgPct > 100 ? ' over' : avgPct >= 50 ? ' warn' : '';
        ratioBoxEl.innerHTML =
          '<div class="ev-ratio-meta">' +
            '<span style="font-weight:700;color:var(--on-bg,#181c1b);overflow:hidden;text-overflow:ellipsis;">Avg ' + escapeHtml(formatMoney(avg)) + '/mo · ' + avgPct + '% of salary</span>' +
            '<span style="flex-shrink:0;font-weight:700;color:' + (avgOver ? '#dc2626' : 'var(--up-accent,#1f7a7e)') + ';">' +
              (avgOver ? 'Short ' + escapeHtml(formatMoney(Math.abs(avgLeftover))) : 'Leftover ~' + escapeHtml(formatMoney(avgLeftover))) +
            '</span>' +
          '</div>' +
          '<div class="ev-ratio-track"><div class="ev-ratio-fill' + fillClass + '" style="width:' + Math.min(100, Math.max(0, avgPct)) + '%;"></div></div>';
      } else {
        ratioBoxEl.innerHTML =
          '<div class="ev-ratio-meta">' +
            '<span style="font-weight:700;">Avg ' + escapeHtml(formatMoney(avg)) + '/mo</span>' +
            '<span class="ev-sub">Enter monthly salary to see leftover</span>' +
          '</div>';
      }

      barsWrap.innerHTML = computed.map(function (m, idx) {
        var isOver = income > 0 && m.total > income;
        var isHeavy = m.total > 0 && (m.total >= heavyThreshold || (income > 0 && m.total >= income * 0.5));
        if (isHeavy) heavyCount += 1;
        var heightPct = m.total > 0 ? Math.max(8, Math.round((m.total / maxVal) * 100)) : 4;
        var bufSharePct = m.total > 0 ? Math.round((m.buffer / m.total) * 100) : 0;
        var barCls = 'ev-bar-fill' + (isOver ? ' over' : isHeavy ? ' heavy' : '') + (idx === selectedMonthIdx ? ' selected' : '');
        var lblCls = 'ev-bar-lbl' + (isOver ? ' over' : isHeavy ? ' heavy' : '');
        return (
          '<div class="ev-bar-col" data-month-idx="' + idx + '" title="' + escapeHtml(m.fullLabel + ': ' + formatMoney(m.total)) + '">' +
            '<div class="ev-bar-track">' +
              '<div class="' + barCls + '" style="height:' + heightPct + '%;">' +
                (bufSharePct > 0 ? '<div class="ev-bar-buf" style="height:' + bufSharePct + '%;"></div>' : '') +
              '</div>' +
            '</div>' +
            '<div class="' + lblCls + '">' + m.label + '</div>' +
          '</div>'
        );
      }).join('');

      heavyBadgeEl.textContent = heavyCount + ' heavy';
      heavyBadgeEl.className = 'ev-pill ' + (heavyCount > 0 ? 'act' : 'lat');

      var sel = computed[selectedMonthIdx] || computed[0];
      var isSelOver = income > 0 && sel.total > income;
      var isSelHeavy = sel.total > 0 && (sel.total >= heavyThreshold || (income > 0 && sel.total >= income * 0.5));
      var selPct = income > 0 ? Math.round((sel.total / income) * 100) : null;
      var selLeftover = income > 0 ? income - sel.total : null;
      var selTag = isSelOver ? ' · Over' : isSelHeavy ? ' · Heavy' : '';
      var selSubRight = income > 0
        ? (selLeftover < 0
            ? 'Short ' + escapeHtml(formatMoney(Math.abs(selLeftover))) + ' · ' + selPct + '%'
            : 'Left ' + escapeHtml(formatMoney(selLeftover)) + ' · ' + selPct + '%')
        : 'Avg ' + escapeHtml(formatMoney(avg)) + '/mo';

      detailEl.innerHTML =
        '<div style="min-width:0;flex:1;">' +
          '<div style="font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:' + (isSelOver ? '#dc2626' : 'inherit') + ';">' + escapeHtml(sel.fullLabel) + selTag + '</div>' +
          '<div class="ev-sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + sel.count + ' item' + (sel.count === 1 ? '' : 's') + ' · Base ' + escapeHtml(formatMoney(sel.base)) + ' + ' + bufPct + '% buf</div>' +
        '</div>' +
        '<div style="flex-shrink:0;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;">' +
          '<div style="font-size:13.5px;font-weight:800;line-height:1.2;color:' + (isSelOver ? '#dc2626' : 'inherit') + ';">' + escapeHtml(formatMoney(sel.total)) + '</div>' +
          '<div class="ev-sub" style="font-size:10px;white-space:nowrap;color:' + (isSelOver ? '#dc2626' : 'var(--on-variant,#565e59)') + ';">' + selSubRight + '</div>' +
        '</div>';

      barsWrap.querySelectorAll('[data-month-idx]').forEach(function (col) {
        col.addEventListener('click', function () {
          selectedMonthIdx = Number(col.getAttribute('data-month-idx'));
          updateForecast();
        });
      });
    }

    if (incomeInputEl) {
      var handleIncomeChange = function () {
        var next = Number(incomeInputEl.value);
        income = isFinite(next) && next >= 0 ? next : 0;
        if (onIncomeChange) onIncomeChange(income);
        updateForecast();
      };
      incomeInputEl.addEventListener('input', handleIncomeChange);
      incomeInputEl.addEventListener('change', handleIncomeChange);
    }

    sliderEl.addEventListener('input', updateForecast);
    updateForecast();
  }

  /* -------------------------------------------------------------------------- */
  /*  4. openScanModal(onExtracted)                                             */
  /* -------------------------------------------------------------------------- */
  var SAMPLE_BILLS = [
    {
      chip: 'TNB Electricity',
      provider: 'Tenaga Nasional Berhad',
      account: '2200-4918-7731',
      billDate: 'Monthly Statement',
      refLabel: 'Usage: 512 kWh',
      badgeColor: '#dc2626',
      confidence: '98%',
      extracted: {
        title: 'TNB Electricity Bill',
        category: 'Utilities',
        dueDaysOffset: 6,
        leadDays: 5,
        recurrence: 'monthly',
        estimatedCost: 186.4,
        notes: 'Scanned from TNB statement · Acct 2200-4918-7731 (512 kWh).'
      }
    },
    {
      chip: 'Car Road Tax',
      provider: 'JPJ Malaysia · LKM',
      account: 'WXY 4821 · 1.5L',
      billDate: 'Annual Renewal',
      refLabel: 'Takaful Ready',
      badgeColor: '#0f766e',
      confidence: '96%',
      extracted: {
        title: 'Car Road Tax Renewal',
        category: 'Vehicle',
        dueDaysOffset: 18,
        leadDays: 14,
        recurrence: 'yearly',
        estimatedCost: 90,
        notes: 'Scanned JPJ road tax notice · Plate WXY 4821 (1.5L).'
      }
    },
    {
      chip: 'Fibre Bill',
      provider: 'Unifi Home Fibre',
      account: '1048829104',
      billDate: '300Mbps Plan',
      refLabel: 'Auto-debit JomPAY',
      badgeColor: '#ea580c',
      confidence: '99%',
      extracted: {
        title: 'Unifi Home Fibre Bill',
        category: 'Telco',
        dueDaysOffset: 11,
        leadDays: 7,
        recurrence: 'monthly',
        estimatedCost: 129,
        notes: 'Scanned Unifi statement · Acct 1048829104 (300Mbps).'
      }
    }
  ];

  function openScanModal(onExtracted) {
    ensureStyles();
    var existing = document.getElementById('ev-scan-modal-backdrop');
    if (existing) existing.remove();

    var backdrop = document.createElement('div');
    backdrop.id = 'ev-scan-modal-backdrop';
    backdrop.className = 'ev-scan-backdrop';

    var currentIdx = 0;
    var scanTimer = null;

    function getExtractedPayload(bill) {
      var ex = bill.extracted;
      return {
        title: ex.title,
        category: ex.category,
        dueDateIso: addDaysIso(ex.dueDaysOffset),
        leadDays: ex.leadDays,
        recurrence: ex.recurrence,
        estimatedCost: ex.estimatedCost,
        notes: ex.notes
      };
    }

    function closeModal() {
      if (scanTimer) {
        clearTimeout(scanTimer);
        scanTimer = null;
      }
      document.removeEventListener('keydown', onKey);
      backdrop.remove();
    }

    function onKey(e) {
      if (e.key === 'Escape') closeModal();
    }
    document.addEventListener('keydown', onKey);

    function renderModal(scanning) {
      var bill = SAMPLE_BILLS[currentIdx];
      var payload = getExtractedPayload(bill);

      var tabsHtml = SAMPLE_BILLS.map(function (b, idx) {
        return '<button type="button" class="ev-sample-tab' + (idx === currentIdx ? ' active' : '') + '" data-sample-idx="' + idx + '">' + escapeHtml(b.chip) + '</button>';
      }).join('');

      var bodyHtml = scanning
        ? '<div class="ev-sub" style="text-align:center;font-weight:700;padding:12px 0;">AI laser reading Malaysian bill fields…</div>'
        : '<div class="ev-scan-fields">' +
            '<div class="ev-field-box" style="grid-column:1/-1;"><div class="k">Title · ' + bill.confidence + ' match</div><div class="v">' + escapeHtml(payload.title) + '</div></div>' +
            '<div class="ev-field-box"><div class="k">Category</div><div class="v">' + escapeHtml(payload.category) + '</div></div>' +
            '<div class="ev-field-box"><div class="k">Est. Amount</div><div class="v">' + escapeHtml(defaultFormatMoney(payload.estimatedCost)) + '</div></div>' +
            '<div class="ev-field-box"><div class="k">Due Date</div><div class="v">' + escapeHtml(formatShortDate(payload.dueDateIso)) + '</div></div>' +
            '<div class="ev-field-box"><div class="k">Recurrence</div><div class="v" style="text-transform:capitalize;">' + escapeHtml(payload.recurrence) + ' · ' + payload.leadDays + 'd lead</div></div>' +
          '</div>';

      backdrop.innerHTML =
        '<div class="ev-scan-modal" role="dialog" aria-modal="true" aria-label="AI Bill Scanner">' +
          '<div class="ev-card-title" style="margin-bottom:0;">' +
            '<div>' +
              '<div style="font-size:15px;font-weight:800;">AI Bill Scanner</div>' +
              '<div class="ev-sub">' + (scanning ? 'Scanning document…' : 'Ready to prefill your radar card') + '</div>' +
            '</div>' +
            '<button type="button" class="ev-btn ghost" data-scan-close="1" aria-label="Close scanner">✕</button>' +
          '</div>' +
          '<div class="ev-sample-tabs">' + tabsHtml + '</div>' +
          '<div class="scan-frame ev-scan-frame">' +
            '<div class="ev-bill-paper">' +
              '<div class="ev-bill-head">' +
                '<div>' +
                  '<div style="font-weight:800;font-size:12.5px;color:' + bill.badgeColor + ';">' + escapeHtml(bill.provider) + '</div>' +
                  '<div style="font-size:10px;color:#64748b;">' + escapeHtml(bill.billDate) + '</div>' +
                '</div>' +
                '<div style="font-size:10px;font-weight:800;padding:2px 7px;border-radius:999px;background:#f1f5f9;color:#0f172a;">' + (scanning ? 'SCANNING' : bill.confidence) + '</div>' +
              '</div>' +
              '<div class="ev-bill-row"><span>Account / Ref</span><strong>' + escapeHtml(bill.account) + '</strong></div>' +
              '<div class="ev-bill-row"><span>Detail</span><span>' + escapeHtml(bill.refLabel) + '</span></div>' +
              '<div class="ev-bill-row"><span>Due Date</span><strong>' + escapeHtml(formatShortDate(payload.dueDateIso)) + '</strong></div>' +
              '<div class="ev-bill-row" style="margin-top:6px;padding-top:6px;border-top:1px solid #e2e8f0;font-size:13px;">' +
                '<span>Total Due</span><strong>' + escapeHtml(defaultFormatMoney(payload.estimatedCost)) + '</strong>' +
              '</div>' +
            '</div>' +
            '<div class="scan-laser ev-scan-laser' + (scanning ? '' : ' done') + '"></div>' +
          '</div>' +
          bodyHtml +
          '<div style="display:flex;gap:8px;justify-content:flex-end;">' +
            '<button type="button" class="ev-btn" data-scan-next="1">Next Sample</button>' +
            '<button type="button" class="ev-btn primary" data-scan-use="1"' + (scanning ? ' disabled style="opacity:.5;cursor:wait;"' : '') + '>Use in form</button>' +
          '</div>' +
        '</div>';

      backdrop.querySelector('[data-scan-close]').addEventListener('click', closeModal);
      backdrop.querySelector('[data-scan-next]').addEventListener('click', function () {
        currentIdx = (currentIdx + 1) % SAMPLE_BILLS.length;
        startScan();
      });
      backdrop.querySelectorAll('[data-sample-idx]').forEach(function (tab) {
        tab.addEventListener('click', function () {
          var nextIdx = Number(tab.getAttribute('data-sample-idx'));
          if (nextIdx === currentIdx && !scanning) return;
          currentIdx = nextIdx;
          startScan();
        });
      });

      var useBtn = backdrop.querySelector('[data-scan-use]');
      if (useBtn && !scanning) {
        useBtn.addEventListener('click', function () {
          var result = getExtractedPayload(SAMPLE_BILLS[currentIdx]);
          closeModal();
          if (typeof onExtracted === 'function') onExtracted(result);
        });
      }
    }

    function startScan() {
      if (scanTimer) clearTimeout(scanTimer);
      renderModal(true);
      scanTimer = setTimeout(function () {
        scanTimer = null;
        renderModal(false);
      }, 1400);
    }

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal();
    });

    document.body.appendChild(backdrop);
    startScan();
  }

  /* -------------------------------------------------------------------------- */
  /*  5. openNotifications(container, items, { onSnooze, onFocus, onClose })    */
  /* -------------------------------------------------------------------------- */
  function openNotifications(container, items, opts) {
    ensureStyles();
    opts = opts || {};
    var onSnooze = typeof opts.onSnooze === 'function' ? opts.onSnooze : null;
    var onFocus = typeof opts.onFocus === 'function' ? opts.onFocus : null;
    var onClose = typeof opts.onClose === 'function' ? opts.onClose : null;

    var list = (Array.isArray(items) ? items : []).filter(isItemActive);

    var overdue = [];
    var due3 = [];
    var due7 = [];

    list.forEach(function (it) {
      var du = daysUntil(getItemDueIso(it));
      if (du < 0) overdue.push({ item: it, days: du });
      else if (du <= 3) due3.push({ item: it, days: du });
      else if (du <= 7) due7.push({ item: it, days: du });
    });

    var byDaysAsc = function (a, b) { return a.days - b.days; };
    overdue.sort(byDaysAsc);
    due3.sort(byDaysAsc);
    due7.sort(byDaysAsc);

    var totalAlerts = overdue.length + due3.length + due7.length;

    function renderGroup(title, entries, cls, pillCls) {
      if (!entries.length) return '';
      var rows = entries.map(function (entry) {
        var it = entry.item;
        var meta = getCategoryMeta(it.category);
        var cost = getItemCost(it);
        return (
          '<div class="ev-notif-item ' + cls + '" data-notif-id="' + escapeHtml(it.id) + '">' +
            '<div class="ev-notif-top">' +
              '<div style="display:flex;align-items:flex-start;gap:8px;min-width:0;">' +
                '<span style="font-size:17px;line-height:1.2;">' + meta.icon + '</span>' +
                '<div style="min-width:0;">' +
                  '<div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(it.title || 'Reminder') + '</div>' +
                  '<div class="ev-sub">' + escapeHtml(it.category || 'General') + (cost > 0 ? ' · ' + escapeHtml(defaultFormatMoney(cost)) : '') + '</div>' +
                '</div>' +
              '</div>' +
              '<span class="ev-pill ' + pillCls + '" style="flex-shrink:0;">' + escapeHtml(formatCountdown(entry.days)) + '</span>' +
            '</div>' +
            '<div class="ev-notif-actions">' +
              '<button type="button" class="ev-btn" data-snooze-id="' + escapeHtml(it.id) + '">+7d Snooze</button>' +
              '<button type="button" class="ev-btn primary" data-focus-id="' + escapeHtml(it.id) + '">Open</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="ev-notif-group">' +
          '<div class="ev-notif-gtitle"><span>' + escapeHtml(title) + '</span><span>' + entries.length + '</span></div>' +
          rows +
        '</div>'
      );
    }

    var target = container;
    var ownedOverlay = null;
    if (!target) {
      ownedOverlay = document.createElement('div');
      ownedOverlay.className = 'ev-scan-backdrop';
      target = document.createElement('div');
      target.className = 'ev-scan-modal';
      ownedOverlay.appendChild(target);
      document.body.appendChild(ownedOverlay);
    }

    target.innerHTML =
      '<div class="ev-notif-inner" style="display:flex;flex-direction:column;gap:10px;padding:14px;overflow-y:auto;flex:1;">' +
        '<div class="ev-card-title" style="margin-bottom:2px;">' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span style="font-size:15px;font-weight:800;">Alerts Inbox</span>' +
            '<span class="ev-pill ' + (totalAlerts > 0 ? 'act' : 'lat') + '">' + totalAlerts + '</span>' +
          '</div>' +
          '<button type="button" class="ev-btn ghost" data-notif-close="1" aria-label="Close alerts">✕</button>' +
        '</div>' +
        (totalAlerts > 0
          ? renderGroup('Overdue', overdue, 'urgent', 'act') +
            renderGroup('Due within 3 days', due3, 'soon', 'up') +
            renderGroup('Due within 7 days', due7, 'heads', 'lat')
          : '<div class="ev-empty">' +
              '<div style="font-size:26px;margin-bottom:6px;">😌</div>' +
              '<div style="font-weight:700;color:var(--on-bg,#181c1b);">All clear for the next 7 days</div>' +
              '<div style="margin-top:3px;">No escalating bills or renewals right now.</div>' +
            '</div>') +
      '</div>';

    function closeDrawer() {
      if (ownedOverlay) ownedOverlay.remove();
      if (onClose) onClose();
    }

    var closeBtn = target.querySelector('[data-notif-close]');
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (ownedOverlay) {
      ownedOverlay.addEventListener('click', function (e) {
        if (e.target === ownedOverlay) closeDrawer();
      });
    }

    target.querySelectorAll('[data-snooze-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-snooze-id');
        btn.textContent = 'Snoozed +7d';
        btn.disabled = true;
        if (onSnooze) onSnooze(id, 7);
      });
    });

    target.querySelectorAll('[data-focus-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-focus-id');
        if (ownedOverlay) ownedOverlay.remove();
        if (onFocus) onFocus(id);
      });
    });
  }

  /* -------------------------------------------------------------------------- */
  /*  Public API                                                                */
  /* -------------------------------------------------------------------------- */
  window.ExtraViews = {
    renderCalendar: renderCalendar,
    renderVault: renderVault,
    renderInsights: renderInsights,
    openScanModal: openScanModal,
    openNotifications: openNotifications,
    getRankInfo: getRankInfo
  };
})();
