/* TribeAwaken site menu: the strip tucks away on scroll, Magazine & Journal opens on hover or tap, the full menu opens and closes */
(function () {
  var root = document.documentElement;
  function onScroll() { root.classList.toggle('tan-scrolled', (window.scrollY || root.scrollTop) > 160); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  var drop = document.querySelector('.tan-drop');
  if (drop) {
    var b = drop.querySelector('button');
    var set = function (o) { drop.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o)); };
    b.addEventListener('click', function (e) { e.stopPropagation(); set(!drop.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!drop.contains(e.target)) set(false); });
  }
  var burger = document.querySelector('.tan-burger'), menu = document.getElementById('tanMenu');
  if (burger && menu) {
    var setOpen = function (o) { root.classList.toggle('tan-menu-open', o); burger.setAttribute('aria-expanded', String(o)); menu.setAttribute('aria-hidden', String(!o)); };
    burger.addEventListener('click', function () { setOpen(!root.classList.contains('tan-menu-open')); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }
})();

/* THE FLOATING MENU (12/2/2026). Tony: "the menu that floats", "the floating menu bar has to have everything".
   It travels with the reader on every page that carries the site menu. On a laptop it is a panel on the right
   edge (his 11/10 ruling: the right side, not the bottom); on a phone or tablet it is a bar at the bottom, two
   rows of five, whose last button opens the full menu. Every item is read from the page's own full menu
   (#tanMenu), so each language edition is labelled in its own language. A page without #tanMenu gets nothing,
   and the home pages keep their own floating navigation. */
(function () {
  var menu = document.getElementById('tanMenu'), burger = document.querySelector('.tan-burger');
  if (!menu || !burger || document.querySelector('.taf') || document.querySelector('.thumbbar')) return;
  var nav = menu.querySelector('nav'); if (!nav) return;
  var root = document.documentElement, first = nav.querySelector('a[href]');
  /* the language of the menu itself (some translated articles still carry the English menu) */
  var lang = (/^\/(es|ja|lt)\//.exec(first ? first.getAttribute('href') : '') || [0, 'en'])[1];

  var ICON = {
    home: '<path d="M3.5 11.2 12 4l8.5 7.2"/><path d="M5.8 9.6V20h12.4V9.6"/><path d="M10 20v-5.5h4V20"/>',
    human: '<path d="M12 20.2s-7.7-4.7-7.7-10.3a4.3 4.3 0 0 1 7.7-2.6 4.3 4.3 0 0 1 7.7 2.6c0 5.6-7.7 10.3-7.7 10.3z"/>',
    community: '<circle cx="9" cy="8.2" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17.2" cy="9.2" r="2.5"/><path d="M17 14.1c2.4.4 4 2.7 4 5.9"/>',
    magazine: '<rect x="3.5" y="4.5" width="17" height="15" rx="1.6"/><path d="M7 8.5h10M7 12h4.2M7 15.5h4.2"/><rect x="13.8" y="12" width="3.2" height="3.5"/>',
    journal: '<path d="M4 20l1.2-4.6L16.4 4.2a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8 4 20z"/><path d="M14.4 6.2l3.4 3.4"/>',
    podcasts: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.5 21h7"/>',
    books: '<path d="M12 6.6c-1.8-1.3-4.3-2-8-2v13c3.7 0 6.2.7 8 2 1.8-1.3 4.3-2 8-2v-13c-3.7 0-6.2.7-8 2z"/><path d="M12 6.6v13"/>',
    peaks: '<path d="M2.5 19.5 9 7.5l3.7 6.3 2.3-3.6 6.5 9.3z"/>',
    teaching: '<path d="M12 3c.6 3.4 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.2 1-3.6 2.2-4.8.3 1.5 1 2.4 1.9 2.8C10.2 9.3 10.6 6 12 3z"/>',
    teams: '<rect x="3" y="7.5" width="18" height="12" rx="2"/><path d="M9 7.5v-2A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5v2M3 13h18"/>',
    about: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.3 18.9a6.5 6.5 0 0 1 11.4 0"/>',
    write: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.6 7.2 8.4 6.3 8.4-6.3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>'
  };
  /* short names for the phone bar; where a language is not listed the page's own menu words are used */
  var SHORT = {
    en: { home: 'Home', human: 'Human', community: 'Community', magazine: 'Magazine', journal: 'Journal', podcasts: 'Podcasts', books: 'Books', peaks: 'Peaks', teaching: 'Teaching' },
    es: { human: 'Humana', community: 'Comunidad', books: 'Libros', peaks: 'Peaks' },
    ja: { human: '人', community: '共同体', podcasts: 'Podcast', peaks: 'Peaks' },
    lt: { human: 'Žmogus', community: 'Bendrija', podcasts: 'Laidos', peaks: 'Peaks' }
  }[lang] || { peaks: 'Peaks' };
  var PODCASTS = { en: 'Podcasts', es: 'Pódcasts', ja: 'ポッドキャスト', lt: 'Tinklalaidės' }[lang] || 'Podcasts';

  function words(a) {
    var t = '';
    a.childNodes.forEach(function (n) { if (n.nodeType === 3) t += n.nodeValue; });
    return t.replace(/\s*→\s*$/, '').replace(/\s+/g, ' ').trim();
  }
  function find(test) {
    var all = menu.querySelectorAll('a[href]');
    for (var i = 0; i < all.length; i++) if (test(all[i].getAttribute('href'), all[i])) return all[i];
    return null;
  }
  function has(s) { return function (h) { return h.indexOf(s) > -1; }; }

  /* Podcasts belongs in the full menu too, so the full menu really does hold everything */
  if (!find(has('/podcasts'))) {
    var p = document.createElement('a');
    p.href = '/podcasts/';
    p.innerHTML = '<small>08</small>';
    p.appendChild(document.createTextNode(PODCASTS));
    nav.appendChild(p);
  }

  var src = {
    home: first,
    human: find(has('/human-resilience')),
    community: find(has('/community-resilience')),
    magazine: find(has('/magazine')),
    journal: find(has('/journal')),
    podcasts: find(has('/podcasts')),
    books: find(has('ancestralwatch.com')),
    peaks: find(has('ancestralpeaks.com')),
    teaching: find(has('/teaching')),
    teams: find(has('/teams')),
    about: find(function (h) { return /#about|\/about\//.test(h); }),
    write: menu.querySelector('.tan-foot a.tan-write') || find(has('/contact'))
  };
  var here = location.pathname.replace(/index\.html$/, '');
  function isHere(key, a) {
    var u; try { u = new URL(a.href, location.href); } catch (e) { return false; }
    if (u.origin !== location.origin || u.hash) return false;
    var p = u.pathname.replace(/index\.html$/, '');
    return key === 'home' || p === '/' ? here === p : here.indexOf(p) === 0;
  }
  function item(key, short) {
    var a = src[key]; if (!a) return '';
    var full = words(a), label = short ? (SHORT[key] || full) : full, on = isHere(key, a);
    return '<a class="taf-i taf-' + key + (on ? ' on' : '') + '" href="' + a.getAttribute('href') + '"' +
      (on ? ' aria-current="page"' : '') + (short && label !== full ? ' aria-label="' + full.replace(/"/g, '&quot;') + '"' : '') + '>' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICON[key] + '</svg><span class="taf-t">' + label + '</span></a>';
  }
  var name = nav.getAttribute('aria-label') || 'Pages', menuWord = words(burger) || 'Menu';

  var rail = document.createElement('nav');
  rail.className = 'taf taf-rail'; rail.setAttribute('aria-label', name + ' · TribeAwaken');
  rail.innerHTML = ['home', 'human', 'community', 'magazine', 'journal', 'podcasts'].map(function (k) { return item(k); }).join('') +
    '<i class="taf-rule" aria-hidden="true"></i>' + ['books', 'peaks'].map(function (k) { return item(k); }).join('') +
    '<i class="taf-rule" aria-hidden="true"></i>' + ['teaching', 'teams', 'about', 'write'].map(function (k) { return item(k); }).join('');

  var bar = document.createElement('nav');
  bar.className = 'taf taf-bar'; bar.setAttribute('aria-label', name + ' · TribeAwaken');
  bar.innerHTML = ['home', 'magazine', 'journal', 'podcasts', 'books', 'human', 'community', 'teaching', 'peaks'].map(function (k) { return item(k, true); }).join('') +
    '<button type="button" class="taf-i taf-menu" aria-controls="tanMenu" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICON.menu + '</svg><span class="taf-t">' + menuWord + '</span></button>';

  document.body.appendChild(rail); document.body.appendChild(bar);
  root.classList.add('taf-on');

  /* the last button opens the full menu, through the same button the top bar uses */
  bar.querySelector('.taf-menu').addEventListener('click', function () { burger.click(); try { burger.focus({ preventScroll: true }); } catch (e) {} });

  /* the phone bar steps aside while someone is typing, so it never sits on a form */
  document.addEventListener('focusin', function (e) { root.classList.toggle('taf-typing', !!(e.target.closest && e.target.closest('input,textarea,select,[contenteditable]') && !e.target.closest('.taf'))); });
  document.addEventListener('focusout', function () { root.classList.remove('taf-typing'); });

  /* On the bar: fit the words to the buttons, and leave room under the page's last lines so the bar never covers them. */
  var wide = window.matchMedia('(min-width:981px) and (hover:hover) and (pointer:fine)');
  var foot = null, footPad = 0;
  function fit() {
    if (foot) { foot.style.paddingBottom = ''; foot = null; }
    document.body.style.paddingBottom = '';
    if (wide.matches) return;
    var size = 12.2, labels = bar.querySelectorAll('.taf-t');
    for (;;) {
      bar.style.setProperty('--taf-fs', size + 'px');
      var over = false;
      for (var i = 0; i < labels.length; i++) if (labels[i].scrollWidth > labels[i].clientWidth + 1) { over = true; break; }
      if (!over || size <= 10.5) break;
      size -= .5;
    }
    var room = bar.offsetHeight + 22;
    var feet = document.querySelectorAll('body > footer, body > * > footer, body > * > * > footer'), last = feet[feet.length - 1];
    if (last && Math.abs(last.getBoundingClientRect().bottom + window.scrollY - root.scrollHeight) < 6) {
      foot = last; footPad = parseFloat(getComputedStyle(last).paddingBottom) || 0;
      last.style.paddingBottom = 'calc(' + (footPad + room) + 'px + env(safe-area-inset-bottom, 0px))';
    } else {
      document.body.style.paddingBottom = 'calc(' + ((parseFloat(getComputedStyle(document.body).paddingBottom) || 0) + room) + 'px + env(safe-area-inset-bottom, 0px))';
    }
  }
  var t; function refit() { clearTimeout(t); t = setTimeout(fit, 150); }
  fit(); window.addEventListener('resize', refit); window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);

  /* On a laptop the names show once, briefly, on the first page of a visit, so the icons are never a riddle */
  try {
    if (wide.matches && !sessionStorage.getItem('taf-shown')) {
      sessionStorage.setItem('taf-shown', '1');
      setTimeout(function () { rail.classList.add('taf-show'); }, 700);
      setTimeout(function () { rail.classList.remove('taf-show'); }, 4200);
    }
  } catch (e) {}
})();
