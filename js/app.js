/* Stock Signals — rendering + interactions (vanilla JS, no dependencies).
 *
 * Data arrives via loader.js: window.__RECS_PROMISE resolves to the active
 * data object (data.json when served over HTTP, js/data.js from file://).
 */
(function () {
  'use strict';

  var $ = function (sel, el) { return (el || document).querySelector(sel); };

  var WATCH_KEY = 'stocksignals.watchlist.v1';
  var BANNER_KEY = 'stocksignals.bannerDismissed.v1';

  function storageGet(key, fallback) {
    try { return window.localStorage.getItem(key) || fallback; }
    catch (e) { return fallback; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  var watch = {};
  try {
    JSON.parse(storageGet(WATCH_KEY, '[]')).forEach(function (s) { watch[s] = true; });
  } catch (e) { watch = {}; }

  function watchList() { return Object.keys(watch); }

  var state = { q: '', sector: 'all', risk: 'all', sort: 'score', watchOnly: false };

  var ACTION_LABEL = { strong_buy: 'Strong Buy', buy: 'Buy', watch: 'Watch' };
  var RISK_LABEL = { low: 'Low', medium: 'Medium', high: 'High' };
  var REGIME_LABEL = { risk_on: 'Risk-on', neutral: 'Neutral', risk_off: 'Risk-off' };
  var REGIME_CLASS = { risk_on: 'ms-on', neutral: 'ms-neutral', risk_off: 'ms-off' };

  var DATA = window.RECS;

  /* ---------- formatting ---------- */

  function fmtMoney(n) {
    return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function fmtPct(n) {
    return (n >= 0 ? '+' : '−') + Math.abs(n).toFixed(1) + '%';
  }

  function fmtWhen(iso) {
    var d = new Date(iso);
    return isNaN(d.getTime()) ? String(iso) : d.toLocaleString();
  }

  function upsidePct(s) { return ((s.target - s.price) / s.price) * 100; }
  function riskPct(s) { return ((s.price - s.stopLow) / s.price) * 100; }

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function scoreClass(score) {
    if (score >= 80) return 'score-hot';
    if (score >= 65) return 'score-warm';
    if (score >= 50) return 'score-mild';
    return 'score-cool';
  }

  function sparkline(values, width, height) {
    var min = Math.min.apply(null, values);
    var max = Math.max.apply(null, values);
    var range = (max - min) || 1;
    var step = width / ((values.length - 1) || 1);
    var pts = values.map(function (v, i) {
      var x = (i * step).toFixed(1);
      var y = (height - 3 - ((v - min) / range) * (height - 6)).toFixed(1);
      return x + ',' + y;
    }).join(' ');
    var up = values[values.length - 1] >= values[0];
    var color = up ? 'var(--up)' : 'var(--down)';
    return '<svg class="spark" viewBox="0 0 ' + width + ' ' + height + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<polyline points="' + pts + '" fill="none" stroke="' + color + '" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>';
  }

  /* ---------- rendering ---------- */

  function renderIndices() {
    $('#indices').innerHTML = (DATA.indices || []).map(function (ix) {
      var cls = ix.change >= 0 ? 'up' : 'down';
      return '<div class="index-tile">' +
        '<div class="idx-head"><span class="idx-name">' + esc(ix.name) + '</span>' +
        '<span class="idx-ticker">' + esc(ix.ticker) + '</span></div>' +
        '<div class="idx-val">' + ix.value.toFixed(2) + '</div>' +
        '<div class="idx-chg ' + cls + '">' + fmtPct(ix.change) + '</div>' +
        sparkline(ix.spark, 120, 34) +
        '</div>';
    }).join('');
  }

  function renderMarketStatus() {
    var el = $('#market-status');
    if (!el) return;
    var m = DATA.market;
    if (!m || !m.headline) { el.hidden = true; return; }
    var regime = REGIME_LABEL[m.regime] ? m.regime : 'neutral';
    var risks = (m.keyRisks && m.keyRisks.length)
      ? '<span class="ms-risks">Risks: ' + m.keyRisks.map(esc).join(' · ') + '</span>'
      : '';
    el.hidden = false;
    el.innerHTML =
      '<div class="ms-chip ' + REGIME_CLASS[regime] + '">' + REGIME_LABEL[regime] + '</div>' +
      '<div class="ms-body"><strong>' + esc(m.headline) + '</strong>' +
      (m.summary ? '<span class="ms-summary">' + esc(m.summary) + '</span>' : '') +
      risks + '</div>';
  }

  function cardHTML(s) {
    var starred = !!watch[s.symbol];
    var up = upsidePct(s);
    return '<article class="card' + (starred ? ' is-starred' : '') + '" data-sym="' + esc(s.symbol) + '">' +
      '<header class="card-top">' +
        '<div class="card-id"><span class="sym">' + esc(s.symbol) + '</span>' +
        '<span class="name">' + esc(s.name) + '</span></div>' +
        '<button class="star" data-star="' + esc(s.symbol) + '" aria-pressed="' + starred + '" ' +
          'aria-label="Toggle watchlist for ' + esc(s.symbol) + '">★</button>' +
      '</header>' +
      '<div class="badges">' +
        '<span class="badge action-' + esc(s.action) + '">' + ACTION_LABEL[s.action] + '</span>' +
        '<span class="badge">' + esc(s.sector) + '</span>' +
        '<span class="badge risk-' + esc(s.risk) + '">' + RISK_LABEL[s.risk] + ' risk</span>' +
      '</div>' +
      '<div class="score-row"><span class="score-num ' + scoreClass(s.score) + '">' + s.score + '</span>' +
        '<span class="score-track"><i class="' + scoreClass(s.score) + '" style="width:' + s.score + '%"></i></span></div>' +
      '<div class="spark-wrap">' + sparkline(s.spark, 300, 52) + '</div>' +
      '<dl class="price-row">' +
        '<div><dt>Price</dt><dd>' + fmtMoney(s.price) + '</dd></div>' +
        '<div><dt>Target</dt><dd>' + fmtMoney(s.target) +
          ' <em class="' + (up >= 0 ? 'up' : 'down') + '">' + fmtPct(up) + '</em></dd></div>' +
        '<div><dt>Stop</dt><dd>' + fmtMoney(s.stopLow) + '</dd></div>' +
      '</dl>' +
      '<p class="rationale">' + esc(s.rationale) + '</p>' +
      '<footer class="card-foot"><span class="horizon">≈ ' + s.horizonDays + '-day horizon</span>' +
        '<button class="details-btn" data-details="' + esc(s.symbol) + '">Details →</button></footer>' +
    '</article>';
  }

  function filteredStocks() {
    var q = state.q.trim().toLowerCase();
    var list = DATA.stocks.filter(function (s) {
      if (state.watchOnly && !watch[s.symbol]) return false;
      if (state.sector !== 'all' && s.sector !== state.sector) return false;
      if (state.risk !== 'all' && s.risk !== state.risk) return false;
      if (q && s.symbol.toLowerCase().indexOf(q) < 0 && s.name.toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var sorters = {
      score: function (a, b) { return b.score - a.score; },
      upside: function (a, b) { return upsidePct(b) - upsidePct(a); },
      name: function (a, b) { return a.symbol.localeCompare(b.symbol); }
    };
    return list.sort(sorters[state.sort] || sorters.score);
  }

  function renderGrid() {
    var list = filteredStocks();
    $('#grid').innerHTML = list.map(cardHTML).join('');
    $('#empty').hidden = list.length > 0;
    var source = DATA.sample ? 'sample data' : 'AI analysis';
    $('#count-line').textContent = 'Showing ' + list.length + ' of ' + DATA.stocks.length +
      ' recommendations — ' + source + ' as of ' + DATA.asOf;
  }

  function updateWatchCount() {
    var n = watchList().length;
    $('#watch-count').textContent = n ? '(' + n + ')' : '';
  }

  /* ---------- watchlist ---------- */

  function toggleWatch(symbol) {
    if (watch[symbol]) delete watch[symbol];
    else watch[symbol] = true;
    storageSet(WATCH_KEY, JSON.stringify(watchList()));
    updateWatchCount();
    renderGrid();
  }

  /* ---------- modal ---------- */

  function openModal(symbol) {
    var s = null;
    for (var i = 0; i < DATA.stocks.length; i++) {
      if (DATA.stocks[i].symbol === symbol) { s = DATA.stocks[i]; break; }
    }
    if (!s) return;

    var up = upsidePct(s);
    var rows = [
      ['Price', fmtMoney(s.price)],
      ['Target', fmtMoney(s.target) + ' <em class="' + (up >= 0 ? 'up' : 'down') + '">' + fmtPct(up) + '</em>'],
      ['Stop (exit)', fmtMoney(s.stopLow) + ' <em class="down">−' + riskPct(s).toFixed(1) + '%</em>'],
      ['Entry zone', fmtMoney(s.entryZone[0]) + ' – ' + fmtMoney(s.entryZone[1])],
      ['Horizon', '≈ ' + s.horizonDays + ' trading days'],
      ['Sector', esc(s.sector)]
    ];

    var factorKeys = ['momentum', 'trend', 'volatility', 'catalyst'];
    var factors = factorKeys.map(function (k) {
      var v = s.factors[k];
      return '<div class="factor"><span class="factor-label">' + k + '</span>' +
        '<span class="factor-track"><i class="' + scoreClass(v) + '" style="width:' + v + '%"></i></span>' +
        '<span class="factor-val ' + scoreClass(v) + '">' + v + '</span></div>';
    }).join('');

    $('#modal-content').innerHTML =
      '<div class="modal-head">' +
        '<h2 id="modal-title">' + esc(s.symbol) + '<span class="name">' + esc(s.name) + '</span></h2>' +
        '<span class="badge action-' + esc(s.action) + '">' + ACTION_LABEL[s.action] + '</span>' +
      '</div>' +
      '<dl class="modal-grid">' + rows.map(function (r) {
        return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>';
      }).join('') + '</dl>' +
      '<h3>Factor breakdown</h3>' + factors +
      '<h3>Why it is on the list</h3><p>' + esc(s.rationale) + '</p>' +
      '<h3>Catalysts to watch</h3><ul>' +
        s.catalysts.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>' +
      '<h3>Key risks</h3><ul>' +
        s.risks.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' +
      '<p class="modal-note">' +
      (DATA.sample
        ? 'Sample data for demonstration — not financial advice.'
        : 'AI-generated analysis as of ' + esc(fmtWhen(DATA.generatedAt || DATA.asOf)) +
          ' — educational information only, not financial advice.') +
      '</p>';

    $('#modal').hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    $('#modal').hidden = true;
    document.body.classList.remove('modal-open');
  }

  /* ---------- performance view ---------- */

  function renderPerformance() {
    var p = window.PERFORMANCE;
    var sum = $('#perf-summary'), table = $('#perf-table'), empty = $('#perf-empty');
    var note = $('#perf-note'), symWrap = $('#perf-symbols-wrap');
    if (!p || !p.calls || !p.calls.length) {
      sum.innerHTML = '';
      table.innerHTML = '';
      note.textContent = '';
      if (symWrap) symWrap.hidden = true;
      empty.hidden = false;
      return;
    }
    empty.hidden = true;
    var s = p.summary || {};
    var cards = [
      ['Resolved calls', s.resolved != null ? s.resolved : '—'],
      ['Win rate', s.winRatePct != null ? s.winRatePct + '%' : '—'],
      ['Avg R', s.avgR != null ? s.avgR : '—'],
      ['Avg return', s.avgReturnPct != null ? fmtPct(s.avgReturnPct) : '—'],
      ['Open now', s.open != null ? s.open : '—'],
      ['Open avg R*', s.openUnrealizedAvgR != null ? s.openUnrealizedAvgR : '—']
    ];
    sum.innerHTML = cards.map(function (c) {
      return '<div class="stat-card"><span class="stat-val">' + c[1] +
        '</span><span class="stat-lbl">' + c[0] + '</span></div>';
    }).join('');

    var STATUS = {
      target_hit: ['Hit target', 'pt-win'],
      stopped: ['Stopped out', 'pt-loss'],
      time_exit: ['Time exit', 'pt-flat'],
      open: ['Open', 'pt-open']
    };

    var ps = p.perSymbol || [];
    $('#perf-symbols').innerHTML =
      '<div class="pt-row pt-head pt-row-sm"><span>Symbol</span><span>Resolved</span>' +
      '<span>Win rate</span><span>Avg R</span></div>' + ps.map(function (r) {
        return '<div class="pt-row pt-row-sm"><span class="pt-sym">' + esc(r.symbol) + '</span>' +
          '<span>' + r.resolved + '</span>' +
          '<span>' + (r.winRatePct != null ? r.winRatePct + '%' : '—') + '</span>' +
          '<span>' + (r.avgR != null ? r.avgR : '—') + '</span></div>';
      }).join('');
    if (symWrap) symWrap.hidden = !ps.length;

    var shown = p.calls.slice(0, 60);
    var rows = shown.map(function (c) {
      var st = STATUS[c.status] || [c.status, 'pt-flat'];
      var ret = c.returnPct != null ? c.returnPct :
        (c.unrealizedReturnPct != null ? c.unrealizedReturnPct : null);
      var r = c.r != null ? c.r :
        (c.unrealizedR != null ? c.unrealizedR : null);
      var cls = ret != null ? (ret >= 0 ? 'up' : 'down') : '';
      return '<div class="pt-row" title="' + esc(c.rationale || '') + '">' +
        '<span>' + esc(c.asOf || '') + '</span>' +
        '<span class="pt-sym">' + esc(c.symbol) + '</span>' +
        '<span>' + (ACTION_LABEL[c.action] || esc(c.action)) + '</span>' +
        '<span>' + fmtMoney(c.price) + '</span>' +
        '<span><span class="pt-badge ' + st[1] + '">' + st[0] + '</span></span>' +
        '<span>' + (c.exit != null ? fmtMoney(c.exit) :
          (c.currentClose != null ? fmtMoney(c.currentClose) + '*' : '—')) + '</span>' +
        '<span class="' + cls + '">' + (ret != null ? fmtPct(ret) : '—') + '</span>' +
        '<span class="' + cls + '">' + (r != null ? r.toFixed(2) : '—') + '</span></div>';
    }).join('');
    table.innerHTML =
      '<div class="pt-row pt-head"><span>Date</span><span>Symbol</span><span>Action</span>' +
      '<span>Entry</span><span>Status</span><span>Exit</span><span>Return</span><span>R</span></div>' +
      rows;

    var extra = p.calls.length > shown.length
      ? ' · showing latest ' + shown.length + ' of ' + p.calls.length : '';
    note.textContent = 'Evaluated ' + (s.evaluatedAt ? fmtWhen(s.evaluatedAt) : '') +
      ' · entry = recommendation-day close · same-day stop/target ties count as stops' +
      ' · * = unrealized at latest close' + extra;
  }

  function switchView(name) {
    var picks = name !== 'perf';
    $('#view-picks').hidden = !picks;
    $('#view-perf').hidden = picks;
    $('#tab-picks').classList.toggle('active', picks);
    $('#tab-perf').classList.toggle('active', !picks);
    $('#tab-picks').setAttribute('aria-pressed', String(picks));
    $('#tab-perf').setAttribute('aria-pressed', String(!picks));
    if (!picks) renderPerformance();
  }

  /* ---------- init ---------- */

  function initApp() {
    // Header: source pill + as-of line
    var pill = $('#data-pill');
    if (DATA.sample) {
      pill.textContent = 'Sample data';
    } else {
      pill.textContent = 'AI · ' + (DATA.model || 'pipeline');
      pill.classList.remove('pill-sample');
      pill.classList.add('pill-ai');
    }
    $('#asof').textContent = 'Data as of ' + DATA.asOf +
      (DATA.generatedAt ? ' · generated ' + fmtWhen(DATA.generatedAt) : '');

    // Banner: demo notice vs. AI disclaimer
    var banner = $('#banner');
    var bannerText = $('#banner-text');
    if (DATA.sample) {
      bannerText.innerHTML = '⚠️ <strong>Demonstration build.</strong> All prices, scores, and ' +
        'recommendations here are static samples for layout and workflow testing — not live ' +
        'market data, and not financial advice.';
      if (!storageGet(BANNER_KEY, '')) banner.hidden = false;
    } else {
      bannerText.innerHTML = '⚠️ <strong>AI-generated analysis</strong>' +
        (DATA.model ? ' by ' + esc(DATA.model) : '') +
        ' as of ' + esc(fmtWhen(DATA.generatedAt || DATA.asOf)) +
        '. Educational information only — <strong>not financial advice</strong>. ' +
        'Verify anything before acting on it.';
      banner.hidden = false; // always shown for AI data; dismiss is per-session
    }
    $('#banner-close').addEventListener('click', function () {
      banner.hidden = true;
      if (DATA.sample) storageSet(BANNER_KEY, '1');
    });

    // Sector filter options
    var sectors = [];
    DATA.stocks.forEach(function (s) {
      if (s.sector && sectors.indexOf(s.sector) < 0) sectors.push(s.sector);
    });
    sectors.sort();
    $('#sector').innerHTML = '<option value="all">All sectors</option>' + sectors.map(function (sec) {
      return '<option value="' + esc(sec) + '">' + esc(sec) + '</option>';
    }).join('');

    // Wiring
    $('#grid').addEventListener('click', function (e) {
      var starBtn = e.target.closest('[data-star]');
      if (starBtn) { toggleWatch(starBtn.getAttribute('data-star')); return; }
      var detBtn = e.target.closest('[data-details]');
      var card = e.target.closest('.card');
      if (detBtn) { openModal(detBtn.getAttribute('data-details')); return; }
      if (card) { openModal(card.getAttribute('data-sym')); }
    });

    $('#modal').addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) closeModal();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('#modal').hidden) closeModal();
    });

    $('#search').addEventListener('input', function (e) {
      state.q = e.target.value;
      renderGrid();
    });

    $('#sector').addEventListener('change', function (e) {
      state.sector = e.target.value;
      renderGrid();
    });

    $('#risk').addEventListener('change', function (e) {
      state.risk = e.target.value;
      renderGrid();
    });

    $('#sort').addEventListener('change', function (e) {
      state.sort = e.target.value;
      renderGrid();
    });

    $('#watch-toggle').addEventListener('click', function (e) {
      state.watchOnly = !state.watchOnly;
      e.currentTarget.classList.toggle('active', state.watchOnly);
      e.currentTarget.setAttribute('aria-pressed', String(state.watchOnly));
      renderGrid();
    });

    $('#tab-picks').addEventListener('click', function () { switchView('picks'); });
    $('#tab-perf').addEventListener('click', function () { switchView('perf'); });

    // First render
    renderIndices();
    renderMarketStatus();
    renderGrid();
    updateWatchCount();
    renderPerformance();
  }

  (function start() {
    (window.__RECS_PROMISE || Promise.resolve(window.RECS)).then(function (data) {
      if (data && Array.isArray(data.stocks)) DATA = data;
      if (!DATA || !Array.isArray(DATA.stocks)) {
        document.body.insertAdjacentHTML('afterbegin',
          '<p style="padding:16px;color:#ff5d5d">Data missing or invalid: expected js/data.js ' +
          '(file:// mode) or data.json next to the page (http mode).</p>');
        return;
      }
      initApp();
    });
  })();
})();
