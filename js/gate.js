/* THE DOOR ON EVERY PAGE (12/1/2026). Tony: "im incongnito on tribe awaken and its not asking me for an email" / "people
   have total access" / "change it". The home page asked only after two minutes, and no other page asked at all.
   Now every page that loads engage.js asks after 45 seconds of reading (counted across pages, only while the tab is in
   front), the same way and in the same words as the home page. Joining opens the site on that device for good, and so
   does Tony's own pass (tribeawaken.com/?tony once on a device). The home page keeps its own door (home-v2.js). */
(function () {
  if (window.__taGate) return; window.__taGate = true;
  var LIMIT = 45, ua = navigator.userAgent || '';
  if (/bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(ua) || navigator.webdriver || /[?&]nogate\b/.test(location.search)) return;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  if (/[?&](member|tony)\b/.test(location.search)) set('ta-member', '1');
  if (get('ta-member') === '1') return;
  function start() {
    if (document.getElementById('gate')) return;          // the home page has its own door
    var ENDPOINT = 'https://tribeawaken-capture.netlify.app/', JOIN = 'https://ancestralpeaks-members.netlify.app/api/join';
    var css = document.createElement('style');
    css.textContent =
      '.ta-gate{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-right,0px)) max(16px,env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));background:rgba(12,10,9,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);opacity:0;transition:opacity .5s}' +
      '.ta-gate.on{opacity:1}' +
      '.ta-gate-card{max-width:30rem;width:100%;background:#16110e;color:#f3ede2;border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:28px 24px;font:17px/1.55 -apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;box-shadow:0 30px 80px rgba(0,0,0,.45)}' +
      '.ta-gate-card .lb{margin:0 0 8px;font-size:.74rem;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#d1a63c}' +
      '.ta-gate .ta-gate-card h2{margin:0 0 10px!important;font:700 1.7rem/1.15 Georgia,"Times New Roman",serif!important;color:#fff!important;letter-spacing:0!important;text-transform:none!important}' +
      '.ta-gate .ta-gate-card p{color:rgba(243,237,226,.8)!important}' +
      '.ta-gate-card p{margin:0 0 16px;color:rgba(243,237,226,.8)}' +
      '.ta-gate-card form{display:flex;flex-wrap:wrap;gap:10px}' +
      '.ta-gate-card input{flex:1 1 14rem;min-width:0;font:inherit;padding:13px 15px;border-radius:12px;border:1px solid rgba(255,255,255,.22);background:#0f0b09;color:#fff}' +
      '.ta-gate-card button{flex:0 0 auto;font:700 1rem/1 inherit;padding:14px 20px;border:0;border-radius:999px;background:#a4431f;color:#fff;cursor:pointer}' +
      '.ta-gate-card .fine{margin:12px 0 0;font-size:.82rem;color:rgba(243,237,226,.6)}' +
      'html.ta-gated,html.ta-gated body{overflow:hidden}';
    document.head.appendChild(css);
    var g = document.createElement('div');
    g.className = 'ta-gate'; g.hidden = true; g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true'); g.setAttribute('aria-labelledby', 'taGateTitle');
    g.innerHTML = '<div class="ta-gate-card"><p class="lb">TribeAwaken · free</p>' +
      '<h2 id="taGateTitle">You are welcome here. Join, free, to keep exploring.</h2>' +
      '<p>Joining is free: the magazine every morning, the journal, the breath, and readings and chapters from the books. Leave your address and the door stays open.</p>' +
      '<form><label for="ta-gate-email" style="position:absolute;left:-9999px">Your email address</label>' +
      '<input id="ta-gate-email" type="email" name="email" required autocomplete="email" placeholder="you@example.com" spellcheck="false">' +
      '<button type="submit">Join free →</button></form>' +
      '<p class="fine">Your address stays with our team and is never shared or sold.</p></div>';
    document.body.appendChild(g);
    var shown = false, seen = Number(get('ta-seen-s')) || 0;
    function open() {
      if (shown) return; shown = true; g.hidden = false;
      requestAnimationFrame(function () { g.classList.add('on'); });
      document.documentElement.classList.add('ta-gated');
      setTimeout(function () { var i = g.querySelector('input'); if (i) i.focus({ preventScroll: true }); }, 400);
    }
    function close() {
      set('ta-member', '1'); g.classList.remove('on'); document.documentElement.classList.remove('ta-gated');
      setTimeout(function () { g.hidden = true; }, 600);
    }
    g.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (g.querySelector('input').value || '').trim(); if (!/.+@.+\..+/.test(email)) return;
      var btn = g.querySelector('button'); btn.disabled = true; btn.style.opacity = '.6';
      var lang = (document.documentElement.getAttribute('data-mag-edition') || (document.documentElement.lang || 'en').slice(0, 2));
      var body = new URLSearchParams();
      body.set('form-name', 'tribe-capture'); body.set('email', email); body.set('source', 'gate-every-page');
      body.set('edition', lang); body.set('page', location.pathname); body.set('bot-field', '');
      try { fetch(JOIN, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify({ email: email, first: '', source: 'gate-every-page', page: location.pathname }), keepalive: true }).catch(function () {}); } catch (e) {}
      fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() })
        .catch(function () {}).then(function () {
          g.querySelector('h2').textContent = 'Thank you. The door is open.';
          g.querySelector('form').hidden = true;
          setTimeout(close, 1800);
        });
    });
    if (seen >= LIMIT) { open(); return; }
    var tick = setInterval(function () {
      if (document.visibilityState !== 'visible') return;
      seen += 5; set('ta-seen-s', String(seen));
      if (seen >= LIMIT) { clearInterval(tick); open(); }
    }, 5000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
