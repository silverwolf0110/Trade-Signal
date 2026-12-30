/* Stock Signals — data loader.
 *
 * Served over http(s): fetches data.json (cache-busted) so runs of the AI
 * pipeline appear on refresh, and polls for new runs while the page is open.
 * Opened from file://: keeps using the embedded js/data.js fallback.
 */
(function () {
  'use strict';

  var POLL_MS = 5 * 60 * 1000; // check for new AI data every 5 minutes
  var isHttp = location.protocol === 'http:' || location.protocol === 'https:';

  function announce(data) {
    window.RECS = data;
    try {
      window.dispatchEvent(new CustomEvent('recs-ready', { detail: data }));
    } catch (e) { /* very old browsers — ignore */ }
  }

  if (!isHttp) {
    window.__RECS_PROMISE = Promise.resolve(window.RECS);
    window.__PERF_PROMISE = fetchPerf().catch(function () { return null; });
    return;
  }

  function fetchRecs() {
    return fetch('data.json?ts=' + Date.now(), { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      });
  }

  function fetchPerf() {
    return fetch('performance.json?ts=' + Date.now(), { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      });
   }

  var first = fetchRecs().then(
    function (d) { announce(d); return d; },
    function (err) {
      console.warn('data.json unavailable — using embedded fallback.', err);
      return window.RECS;
    }
  );
  window.__RECS_PROMISE = first;
  window.__PERF_PROMISE = fetchPerf().catch(function () { return null; });

  // Poll for new AI runs; show a toast instead of re-rendering mid-session.
  setInterval(function () {
    fetchRecs().then(function (d) {
      if (d && d.generatedAt && window.RECS &&
          d.generatedAt !== window.RECS.generatedAt) {
        showUpdateToast();
      }
    }).catch(function () { /* site served without data.json yet — ignore */ });
    fetchPerf().then(function (p) {
      if (p) window.PERFORMANCE = p;
    }).catch(function () { /* no track record yet — ignore */ });
  }, POLL_MS);

  function showUpdateToast() {
    if (document.getElementById('update-toast')) return;
    var t = document.createElement('div');
    t.id = 'update-toast';
    t.className = 'update-toast';
    t.innerHTML = 'New AI analysis available. ' +
      '<button id="toast-reload">Reload</button>' +
      '<button id="toast-dismiss" aria-label="Dismiss">✕</button>';
    document.body.appendChild(t);
    document.getElementById('toast-reload').addEventListener('click', function () {
      location.reload();
    });
    document.getElementById('toast-dismiss').addEventListener('click', function () {
      t.remove();
    });
  }
})();
