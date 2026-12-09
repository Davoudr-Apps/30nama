/* Boot, router, rail, modals, splash, back handling. */
(function () {
  var stack = [], current = null, rootEl = null, swapT = null, $ = N.$, el = N.el;
  var content = null;
  var RAIL = [
    ['search', 'search', function () { N.go('search', {}, { reset: true }); }],
    ['home', 'home', function () { N.go('home', {}, { reset: true }); }],
    ['cw', 'history', function () { N.go('home', { tab: 'cw' }, { reset: true }); }],
    ['movies', 'movies', function () { N.go('archive', { slug: 'movies', name: N.t('movies') }, { reset: true }); }],
    ['series', 'series', function () { N.go('archive', { slug: 'series', name: N.t('series') }, { reset: true }); }],
    ['anime', 'anime', function () { N.go('archive', { slug: 'anime', name: N.t('anime') }, { reset: true }); }],
    ['watchlist', 'bookmark', function () { N.go('list', { name: 'watch' }, { reset: true }); }],
    ['liked', 'heart', function () { N.go('list', { name: 'like' }, { reset: true }); }],
    ['archive', 'archive', function () { N.go('archive', {}, { reset: true }); }],
    ['settings', 'settings', function () { N.go('settings', {}, { reset: true }); }]
  ];
  var ACCT = ['account', 'user', function () { N.go('settings', { section: 'account' }, { reset: true }); }];

  /* ---------------- themes ---------------- */
  N.THEMES = [
    { v: 'media', c: '' }, { v: 'crimson', c: '#F0454A' }, { v: 'ocean', c: '#3B8BFF' }, { v: 'emerald', c: '#22C67A' }, { v: 'amber', c: '#F5A524' }, { v: 'violet', c: '#9B6BFF' }
  ];
  N.setTheme = function (t) { N.store.set('theme', t); document.documentElement.setAttribute('data-theme', t); };

  /* ---------------- home cache ---------------- */
  var hc = { t: 0, p: null };
  N.getHome = function () {
    if (hc.p && Date.now() - hc.t < 300000) return hc.p;
    hc.t = Date.now();
    hc.p = N.api.get('home_stream').then(function (r) { N.store.set('homeCache', r); return r; }).catch(function (e) {
      hc.p = null;
      var c = N.store.get('homeCache', null); // last good Home: show it instead of an error, and retry in the background
      if (c) { setTimeout(function () { N.getHome(); }, 15000); return c; }
      throw e;
    });
    return hc.p;
  };
  N.dropHome = function () { hc.p = null; cwc.p = null; };
  // continue-watching list: kept 2 minutes, dropped whenever playback ends (it changes then)
  var cwc = { t: 0, p: null };
  // resolves to the merged list (server + progress recorded on this TV, see cw.js); server failures leave the local part
  N.getCW = function () {
    if (!N.isLoggedIn()) return Promise.resolve(N.cw.merge(null, 'not signed in'));
    if (!(cwc.p && Date.now() - cwc.t < 120000)) {
      cwc.t = Date.now();
      cwc.p = N.api.get('continue_watching').then(function (r) { return { r: r }; }, function (e) { cwc.p = null; return { r: null, e: (e && (e.msg || e.message)) || 'error' }; });
    }
    return cwc.p.then(function (x) { return N.cw.merge(x.r, x.e); });
  };
  N.dropCW = function () { cwc.p = null; };
  // archive pages: kept 5 minutes per (slug, sort, page) so revisiting Movies/Series/Anime is instant
  var ac = {};
  N.archiveCache = {
    get: function (k) { var e = ac[k]; return e && Date.now() - e.t < 300000 ? e.p : null; },
    put: function (k, p) { ac[k] = { t: Date.now(), p: p }; p.catch(function () { if (ac[k] && ac[k].p === p) delete ac[k]; }); return p; }
  };

  /* ---------------- splash ---------------- */
  var splash = { t0: Date.now(), done: false, dotsT: null, failT: null };
  function splashExit() {
    if (splash.done) return; splash.done = true; clearTimeout(splash.dotsT); clearTimeout(splash.failT);
    var s = $('splash'); s.classList.add('out');
    setTimeout(function () { s.style.display = 'none'; s.innerHTML = ''; }, 450);
  }
  N.splashReady = function () {
    if (splash.done) return;
    var wait = Math.max(0, 1200 - (Date.now() - splash.t0));
    setTimeout(splashExit, wait);
  };

  /* ---------------- rail ---------------- */
  var rail = N.rail = { items: [], open: false, mem: null, pill: null, root: null };
  var Y0 = 206, PITCH = 68, ACCT_Y = 966;
  function yOf(i) { return i < RAIL.length ? Y0 + i * PITCH : ACCT_Y; }
  rail.build = function () {
    var r = rail.root = $('rail'); r.innerHTML = ''; rail.items = [];
    r.appendChild(el('div', 'rail-base')); r.appendChild(el('div', 'rail-scrim'));
    r.appendChild(el('div', 'rail-panel')); var br = el('div', 'rail-brand'); br.appendChild(N.ui.logo()); r.appendChild(br);
    rail.pill = el('div', 'rail-pill'); r.appendChild(rail.pill);
    RAIL.concat([ACCT]).forEach(function (m, i) {
      var b = el('button', 'ri' + (m[0] === 'account' ? ' acct' : '')); b._key = m[0]; b._y = yOf(i); b.style.top = b._y + 'px';
      if (m[0] === 'account') { var av = el('div', 'av'); av.appendChild(N.ui.icon('user')); b.appendChild(av); }
      else b.appendChild(N.ui.icon(m[1]));
      var lb = el('span', 'lb', N.t(m[0] === 'home' ? 'suggestions' : m[0] === 'cw' ? 'continueWatching' : m[0])); lb.style.transitionDelay = (i * 20) + 'ms'; b.appendChild(lb);
      b.onenter = function () { rail.go(m); };
      b.onclick = function () { rail.go(m); };
      b.onfocus2 = function () { rail.pill.style.transform = 'translateY(' + b._y + 'px)'; };
      // pointer: hovering an icon expands the menu on that item (clicks on the page never reach the collapsed menu)
      b.onmouseenter = function () { if (rail.hushed()) return; if (!rail.open) rail.enter(); N.nav.focus(b, true); };
      b.onnav = function (dir) {
        if (dir === 'up') return rail.items[i - 1] || true;
        if (dir === 'down') return rail.items[i + 1] || true;
        if (N.ui.step(dir) > 0) { rail.close(true); return true; } // towards content
        return true;
      };
      r.appendChild(b); rail.items.push(b);
    });
    rail.mark();
  };
  rail.curKey = function () {
    var i = stack.length - 1, e = stack[i];
    while (e && e.name === 'details' && i > 0) { i--; e = stack[i]; }
    if (!e) return '';
    if (e.name === 'archive' && e.params && (e.params.slug === 'movies' || e.params.slug === 'series' || e.params.slug === 'anime')) return e.params.slug;
    if (e.name === 'settings' && e.params && e.params.section === 'account') return 'account';
    if (e.name === 'home' && e.params && e.params.tab === 'cw') return 'cw';
    if (e.name === 'list') return e.params && e.params.name === 'like' ? 'liked' : 'watchlist';
    return e.name;
  };
  rail.mark = function () {
    var k = rail.curKey();
    rail.items.forEach(function (b) { b.classList.toggle('cur', b._key === k); });
  };
  rail.visible = function () { return !!rail.root && !rail.root.classList.contains('gone'); };
  rail.enter = function () {
    if (!rail.visible() || rail.open) return;
    if (N.nav.cur && !rail.isRail(N.nav.cur)) rail.mem = N.nav.cur;
    rail.open = true; rail.root.classList.add('open');
    var k = rail.curKey(), t = rail.items[1];
    rail.items.forEach(function (b) { if (b._key === k) t = b; });
    rail.pill.style.transition = 'none'; rail.pill.style.transform = 'translateY(' + t._y + 'px)';
    void rail.pill.offsetWidth; rail.pill.style.transition = '';
    N.nav.focus(t, true); t.onfocus2();
  };
  // after Back closes the menu, the pointer still resting on it (Magic Remote hand jitter) must not reopen it:
  // hovering opens it again only once the pointer has really moved away (or the cursor was hidden)
  var hush = null, px = 0, py = 0;
  document.addEventListener('mousemove', function (e) { px = e.clientX; py = e.clientY; if (hush && Math.abs(px - hush.x) + Math.abs(py - hush.y) > 80) hush = null; });
  document.addEventListener('cursorStateChange', function (e) { if (!(e.detail && e.detail.visibility)) hush = null; });
  rail.hushed = function () { return !!hush; };
  rail.backClose = function () { var u = document.elementFromPoint(px, py); hush = u && u.closest && u.closest('#rail .ri') ? { x: px, y: py } : null; N.nav.backEat = true; rail.close(true); };
  rail.isRail = function (e) { return !!e && e.classList && e.classList.contains('ri'); };
  rail.close = function (restore) {
    if (!rail.open) return;
    rail.open = false; rail.root.classList.remove('open');
    var m = rail.mem; rail.mem = null;
    if (restore) {
      if (m && m.offsetWidth > 0 && rootEl && rootEl.contains(m)) N.nav.focus(m, true);
      else N.nav.focusFirst(rootEl || content);
    }
  };
  rail.go = function (m) {
    var same = rail.curKey() === m[0];
    rail.close(false);
    if (same && current && stack.length === 1) { rail.mem = null; if (N.nav.cur && rail.isRail(N.nav.cur)) N.nav.clear(); N.nav.focusFirst(rootEl); return; }
    m[2]();
  };
  // keep the expanded panel in sync with focus: leaving the rail by any route (pointer, modal return, screen change, player) collapses it
  N.nav.onFocusChange = function (e) {
    N.ui.cardFocus(e);
    // "Match the selected title": the page background follows the focused poster
    if (e && e._post && document.body.classList.contains('pg-other') && N.store.get('theme', 'crimson') === 'media') N.stage.show(e._post);
    if (!rail.root) return;
    var inRail = rail.isRail(e);
    if (inRail && !rail.open && rail.visible()) { rail.open = true; rail.root.classList.add('open'); }
    else if (!inRail && rail.open && !modal) { rail.open = false; rail.root.classList.remove('open'); rail.mem = null; }
  };
  // start-edge press with nothing to the start side opens the rail
  N.nav.onEdge = function (dir) {
    if (rail.open || !rail.visible() || (dir !== 'left' && dir !== 'right')) return;
    if (N.ui.step(dir) < 0) rail.enter();
  };

  /* ---------------- modal (confirm sheet) ---------------- */
  var modal = null;
  N.confirm = function (o) {
    if (modal) return;
    var m = el('div', 'modal'), box = el('div', 'box');
    box.appendChild(el('div', 'mt', o.title)); box.appendChild(el('div', 'mb', o.body || ''));
    var row = el('div', 'acts'), cancel = N.ui.btn(o.cancel || N.t('cancel'), function () { N.closeModal(true); }, '');
    var ok = N.ui.btn(o.ok, function () { N.closeModal(); o.onOk(); }, o.danger ? 'danger' : 'primary');
    row.appendChild(cancel); row.appendChild(ok); box.appendChild(row); m.appendChild(box); document.body.appendChild(m);
    modal = { el: m, prev: N.nav.cur, onCancel: o.onCancel };
    if (o.okFirst) { row.insertBefore(ok, cancel); }
    N.nav.pushScope(m); void m.offsetWidth; m.classList.add('show'); N.nav.focus(o.okFirst ? ok : cancel, true);
  };
  N.closeModal = function (cancelled) {
    if (!modal) return; var m = modal; modal = null;
    if (cancelled && m.onCancel) setTimeout(m.onCancel, 0);
    N.nav.popScope(); m.el.classList.remove('show');
    setTimeout(function () { if (m.el.parentNode) m.el.parentNode.removeChild(m.el); }, 260);
    if (m.prev && m.prev.offsetWidth > 0) N.nav.focus(m.prev, true); else N.nav.clear();
  };
  function exitApp() {
    try { if (window.tizen && tizen.application) { tizen.application.getCurrentApplication().exit(); return; } } catch (e) {}
    try { if (window.webOS && webOS.platformBack) { webOS.platformBack(); return; } } catch (e) {}
    try { window.close(); } catch (e) { N.toast('Exit'); }
  }
  N.confirmExit = function () {
    N.confirm({ title: N.t('exitTitle'), body: N.t('exitBody'), ok: N.t('exit'), danger: false, onOk: exitApp });
  };

  /* ---------------- router ---------------- */
  function setChrome(name, params) {
    rail.root.classList.toggle('gone', name === 'login');
    // every page except Home (suggestions) and a title's own page wears the theme background
    document.body.classList.toggle('pg-other', !(name === 'home' && !(params && params.tab === 'cw')) && name !== 'details' && name !== 'login');
    N.nav.hoverOk = null; N.currentPost = null; document.body.classList.remove('browsing');
    N.stage.dim(0); N.stage.details(false);
  }
  function build(entry) {
    var oldCur = current, old = rootEl;
    if (oldCur && oldCur.destroy) { try { oldCur.destroy(); } catch (e) {} }
    if (old && old.parentNode) old.parentNode.removeChild(old);
    N.nav.clear(); N.nav.locked = false;
    var r = el('div', 'screen enter ' + entry.name); content.appendChild(r); rootEl = r;
    setChrome(entry.name, entry.params);
    rail.mark();
    current = N.screens[entry.name](r, entry.params || {}, entry.focus) || {};
  }
  function render(entry) {
    clearTimeout(swapT);
    if (rail.open) { rail.open = false; rail.root.classList.remove('open'); rail.mem = null; }
    if (rootEl && current) {
      N.nav.clear(); build(entry);
    } else build(entry);
  }
  // opts: reset (clear history), replace (swap top entry)
  N.go = function (name, params, opts) {
    opts = opts || {};
    var entry = { name: name, params: params || {} };
    if (opts.reset) stack = [entry];
    else if (opts.replace && stack.length) stack[stack.length - 1] = entry;
    else {
      if (stack.length && current && current.focusState) stack[stack.length - 1].focus = current.focusState();
      stack.push(entry);
    }
    render(entry);
  };
  N.onBack = function () {
    if (modal) { N.closeModal(true); return; }
    if (N.player.open) { N.player.askExit(); return; }
    if (rail.open) { rail.backClose(); return; } // Back on the menu: collapse it and return to the content (nothing else in that press)
    if (current && current.back && current.back()) return;
    if (stack.length > 1) { stack.pop(); render(stack[stack.length - 1]); return; }
    var top = stack[stack.length - 1];
    if (top && (top.name !== 'home' || (top.params && top.params.tab)) && top.name !== 'login' && rail.visible()) { N.go('home', {}, { reset: true }); return; } // other top-level screens go Home
    N.confirmExit(); // Home (or login): exit confirm
  };
  N.onLogout = function () { N.dropHome(); N.go('login', {}, { reset: true }); };
  N.onPlayerClosed = function () {
    N.dropCW();
    N.stage.restore();
    if (current && current.onPlayerClosed) current.onPlayerClosed();
    else if (N.nav.cur === null && rootEl) N.nav.focusFirst(rootEl);
  };
  N.rerender = function () { // re-render the current screen (language change etc.)
    var e = stack[stack.length - 1]; if (e) { if (current && current.focusState) e.focus = current.focusState(); build(e); }
  };

  function bootError(e) {
    N.splashReady(); var rr = rail.root || $('rail'); if (rr) rr.classList.add('gone'); rootEl && (rootEl.innerHTML = ''); // rail.build() may never have run (servers unreachable at launch)
    var r = el('div', 'screen enter'); content.innerHTML = ''; content.appendChild(r); rootEl = r; current = null;
    var w = el('div', 'center-msg'); w.appendChild(N.ui.icon('warn'));
    try { console.warn('boot error', e && e.message); } catch (x) {}
    w.appendChild(el('div', 'm', N.t('error') + '. ' + N.t('tryAgain')));
    var b = N.ui.btn(N.t('retry'), function () { if (booting) return; b.lastChild.textContent = N.t('loading'); boot(); }, 'primary'); w.appendChild(b); r.appendChild(w); N.nav.focus(b, true);
  }
  var booting = false; // one boot at a time (Retry can be pressed again while a slow attempt is still running)
  function boot() {
    if (booting) return; booting = true;
    N.api.init().then(function () {
      rail.build();
      var p = Promise.resolve();
      if (N.isLoggedIn()) {
        p = N.api.call('user', {}).then(function (j) {
          if (j && j.success && j.result) {
            var u = j.result.user_session ? j.result : (j.result.user || null);
            if (u && u.user_session) N.setSession(u); else { N.session.user = Object.assign({}, N.session.user, j.result); N.store.set('session', N.session); }
          }
        }).catch(function () {});
      }
      return p;
    }).then(function () {
      booting = false;
      if (N.isLoggedIn() || N.store.get('guest', false) === true) N.go('home', {}, { reset: true });
      else N.go('login', {}, { reset: true });
    }).catch(function (e) { booting = false; bootError(e); });
  }

  // Scale the 1920x1080 stage on smaller windows (desktop testing). No-op on a 1080p TV.
  function fit() {
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080), r = document.documentElement;
    if (Math.abs(s - 1) < 0.01) { r.style.transform = ''; return; }
    r.style.transform = 'scale(' + s + ')'; r.style.transformOrigin = '0 0';
  }
  window.addEventListener('resize', fit);

  // Scale the 1920x1080 stage down on smaller windows (desktop testing). No-op on a 1080p TV.
  function fit() {
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080), r = document.documentElement;
    if (Math.abs(s - 1) < 0.01) { r.style.transform = ''; return; }
    r.style.transform = 'scale(' + s + ')'; r.style.transformOrigin = '0 0';
  }
  window.addEventListener('resize', fit);

  document.addEventListener('DOMContentLoaded', function () {
    fit();
    content = $('content');
    if (N.store.get('calm', false)) document.body.classList.add('calm');
    N.setTheme(N.store.get('theme', 'crimson'));
    // colour keys: yellow = watchlist, blue = like (focused poster, or the title on the details page)
    N.nav.pushHandler(function (e) {
      if (N.player.open || (e.keyCode !== N.keys.YELLOW && e.keyCode !== N.keys.BLUE)) return false;
      var p = (N.nav.cur && N.nav.cur._post) || N.currentPost; if (!p) return false;
      N.lists.toggle(e.keyCode === N.keys.YELLOW ? 'watch' : 'like', p);
      if (N.nav.cur) N.ui.cardFocus(N.nav.cur);
      return true;
    });
    fit();
    N.nav.registerKeys();
    splash.dotsT = setTimeout(function () { var d = document.querySelector('#splash .dots3'); if (d) d.classList.add('on'); }, 1800);
    splash.failT = setTimeout(splashExit, 10000);
    boot();
  });
})();
