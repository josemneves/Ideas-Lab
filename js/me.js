/* The /me page: a lighthouse whose beam points at the menu, and six sections.
   Every section is an address (#socials, #recs/lisbon, #writings/slug) and is
   built here from js/data.js. */
(function () {
  var SITE = window.SITE;
  var SECTIONS = ['socials', 'takes', 'projects', 'writings', 'journey', 'recs'];
  var ART = { socials: 'bottle', takes: 'seagull', projects: 'shipyard', writings: 'quill', journey: 'compass' };
  var $ = function (id) { return document.getElementById(id); };
  var cover = $('cover'), paper = $('paper'), page = $('page'), beam = $('beam'), lamp = $('lamp'), menu = $('menu'), tabs = $('tabs');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  window.ARTICLES = {};

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeUrl(u) { return /^(https?:|mailto:)/i.test(u || '') ? u : ''; }
  function link(url, inner, cls) {
    var out = /^http/i.test(url);
    return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + esc(url) + '"' + (out ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>';
  }
  function art(name, cls) { return '<div class="art ' + (cls || '') + '" data-art="' + esc(name) + '" aria-hidden="true"></div>'; }
  // drawings are masks, so they take the colour of the text around them
  function hang(root) {
    [].forEach.call(root.querySelectorAll('[data-art]'), function (el) {
      var u = 'url("/me/art/' + el.getAttribute('data-art') + '.webp")';
      el.style.setProperty('-webkit-mask-image', u);
      el.style.setProperty('mask-image', u);
    });
  }

  var ICONS = {
    x: '<path d="M3 3h5.2l4.6 6.3L18.3 3H21l-7 8.1L21.5 21h-5.2l-5-6.8L5.4 21H2.7l7.3-8.6zm3.6 1.9 10.6 14.2h1.3L7.9 4.9z" fill="currentColor"/>',
    linkedin: '<path fill-rule="evenodd" d="M3 3h18v18H3zM6 10v8h2.6v-8zM7.3 5.8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM10.4 10v8H13v-4.2c0-1.1.5-1.8 1.5-1.8s1.4.7 1.4 1.9V18h2.6v-4.7c0-2.3-1.2-3.5-2.9-3.5-1.2 0-2.1.5-2.6 1.3V10z" fill="currentColor"/>',
    github: '<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.8 1a9.5 9.5 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .6 1.3.2 2.3.1 2.6.7.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" fill="currentColor"/>',
    email: '<path d="M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>'
  };
  function icon(n) { return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; }

  function head(title, drawing, line) {
    return '<header class="head"><div><h1 tabindex="-1">' + esc(title) + '</h1>' + (line ? '<p class="lead">' + esc(line) + '</p>' : '') + '</div>' + (drawing ? art(drawing, 'plate') : '') + '</header>';
  }

  /* --------------------------------------------------------- the sections */

  var views = {};

  views.socials = function () {
    return head('socials', ART.socials) + '<ul class="cards">' + window.SOCIALS.map(function (s) {
      var u = safeUrl(s.url);
      return '<li>' + link(u, icon(s.icon) + '<span><small>' + esc(s.label) + '</small><strong>' + esc(s.text) + '</strong></span>', 'card') +
        (s.copy ? '<button class="pill" type="button" data-copy="' + esc(s.text) + '">copy</button>' : '') + '</li>';
    }).join('') + '</ul>';
  };

  views.takes = function () {
    var x = window.SOCIALS.filter(function (s) { return s.icon === 'x'; })[0];
    return head('takes', ART.takes, 'Short opinions, posted on X.') + '<ul class="posts">' + window.TAKES.map(function (t) {
      return '<li>' + link(safeUrl(t.url), '<p>' + esc(t.text) + '</p><small>' + esc(t.date) + ' <span>read on X ↗</span></small>', 'take') + '</li>';
    }).join('') + '<li>' + link(x.url, '<strong>' + esc(x.text) + '</strong><small>' + (window.TAKES.length ? 'all of them, on X ↗' : 'read them on X ↗') + '</small>', 'take solid') + '</li></ul>';
  };

  views.projects = function () {
    return head('projects', ART.projects, SITE.line) + '<ul class="rows">' + window.PROJECTS.map(function (p) {
      var u = safeUrl(p.live);
      var inner = '<h2>' + esc(p.name) + '</h2><p>' + esc(p.pitch) + '</p><small>' + (u ? 'open ↗' : esc(p.state || 'in the making')) + '</small>';
      return '<li>' + (u ? link(u, inner, 'row') : '<div class="row">' + inner + '</div>') + '</li>';
    }).join('') + '</ul>';
  };

  views.writings = function (slug) {
    var all = window.WRITINGS;
    var w = slug && all.filter(function (a) { return a.slug === slug; })[0];
    if (w) return '<article class="article"><a class="up" href="#writings">← writings</a><h1 tabindex="-1">' + esc(w.title) + '</h1><p class="when">' + esc(w.date) + '</p><div id="text"></div></article>';
    return head('writings', ART.writings, 'Opinion pieces, written by me.') + (all.length ? '<ul class="rows">' + all.map(function (a) {
      return '<li><a class="row" href="#writings/' + esc(a.slug) + '"><h2>' + esc(a.title) + '</h2><p>' + esc(a.line) + '</p><small>' + esc(a.date) + '</small></a></li>';
    }).join('') + '</ul>' : '<p class="empty">The first one is still being written.</p>');
  };

  function why(q, a) { return q ? '<li class="why"><details><summary>' + esc(q) + '</summary><p>' + esc(a) + '</p></details></li>' : ''; }
  function stopText(s) { return '<div class="where"><h2>' + esc(s.place) + '</h2><p>' + esc(s.what) + '</p></div>'; }

  views.journey = function () {
    var side = 0;
    return head('journey', ART.journey, count() + ' stops and one wrong turn. Tap the questions.') +
      '<div class="route" id="route"><svg id="lines" aria-hidden="true"></svg><ol>' + window.JOURNEY.map(function (s) {
        if (s.pair) {
          return why(s.q, s.a) + '<li class="stop pair">' + s.pair.map(function (h, i) {
            return '<div class="half">' + art(h.art, 'tile') + stopText(h) + '<span class="pin ' + (i ? 'b' : 'a') + '"></span></div>';
          }).join('') + '</li>';
        }
        side = 1 - side;
        return why(s.q, s.a) + '<li class="stop ' + (side ? 'left' : 'right') + (s.turn ? ' turn' : '') + '">' + art(s.art, 'tile') + '<span class="pin"></span>' + stopText(s) + '</li>' +
          (s.after ? why(s.after.q, s.after.a) : '');
      }).join('') + '</ol></div>';
  };
  function count() {
    var n = window.JOURNEY.reduce(function (t, s) { return t + (s.pair ? s.pair.length : 1); }, 0);
    return ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'][n] || n;
  }

  views.recs = function (slug) {
    var g = slug && window.GUIDES.filter(function (x) { return x.slug === slug && x.lists; })[0];
    if (g) return guide(g);
    return '<header class="head only"><div><h1 tabindex="-1">recs</h1><p class="lead">Books I’d lend you, and places I’d send you.</p></div></header>' +
      '<section aria-label="Books"><div class="shelf"><div class="stage">' + art('shelf', 'plank') + '<div class="books">' +
      window.BOOKS.map(function (b, i) {
        return '<button type="button" class="book b' + i % 4 + '" data-book="' + i + '" aria-pressed="' + (i === 0) + '" aria-label="' + esc(b.title + ', ' + b.author) + '"><b>' + esc(b.title) + '</b><i>' + esc(b.spine || b.author) + '</i></button>';
      }).join('') + '</div></div></div><div class="blurb" id="blurb" aria-live="polite">' + blurb(0) + '</div></section>' +
      '<section aria-label="City guides"><h2 class="sub">guides</h2><ul class="guides">' + window.GUIDES.map(function (c) {
        var inner = art(c.art, 'tile') + '<h3>' + esc(c.title) + '</h3><p>' + esc(c.line) + '</p><small>' + (c.lists ? 'open the guide →' : 'still being written') + '</small>';
        return '<li>' + (c.lists ? '<a class="guide" href="#recs/' + esc(c.slug) + '">' + inner + '</a>' : '<div class="guide off">' + inner + '</div>') + '</li>';
      }).join('') + '</ul></section>';
  };
  function blurb(i) {
    var b = window.BOOKS[i];
    return b ? '<h3>' + esc(b.title) + '</h3><p class="by">' + esc(b.author) + '</p><p>' + esc(b.text) + '</p>' : '';
  }

  function guide(g) {
    var n = 0, pins = '', lists = g.lists.map(function (l, k) {
      return '<section class="k' + k % 4 + '"><h2>' + esc(l.name) + '</h2><ul>' + l.places.map(function (p) {
        var url = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.name + ' ' + (p.near || g.near || g.title));
        var id = p.at ? ++n : 0, tag = id ? '<span class="num" aria-hidden="true">' + id + '</span>' : '<span class="num none" aria-hidden="true"></span>';
        if (id) pins += link(url, String(id), 'mark k' + k % 4).replace('<a', '<a data-n="' + id + '" data-x="' + p.at[0] + '" data-y="' + p.at[1] + '" aria-label="' + esc(p.name) + '" title="' + esc(p.name) + '"');
        return '<li' + (id ? ' data-n="' + id + '"' : '') + '>' + link(url, tag + '<strong>' + esc(p.name) + '</strong>' + (p.note ? '<em>' + esc(p.note) + '</em>' : '')) + '</li>';
      }).join('') + '</ul></section>';
    }).join('');
    return '<a class="up" href="#recs">← recs</a>' + head(g.title, g.art, g.line) +
      (g.map ? '<figure class="map"><div class="pan" tabindex="0" role="group" aria-label="Map of ' + esc(g.title) + '"><div class="sheet">' + art(g.map, 'streets') + (g.areas || []).map(function (a) { return '<span class="area" data-x="' + a[1] + '" data-y="' + a[2] + '" aria-hidden="true">' + esc(a[0]) + '</span>'; }).join('') + pins + '</div></div><figcaption>Tap a place to open it in Google Maps. Map data © ' + link('https://www.openstreetmap.org/copyright', 'OpenStreetMap contributors') + '</figcaption></figure>' : '') +
      '<div class="lists">' + lists + '</div>';
  }

  /* ------------------------------------------------------------- articles */

  function inline(s) {
    return esc(s)
      .replace(/\[([^\]]+)\]\((https?:[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  }
  function prose(t) {
    return String(t).trim().split(/\n\s*\n/).map(function (b) {
      b = b.trim();
      if (/^##\s/.test(b)) return '<h2>' + inline(b.replace(/^##\s+/, '')) + '</h2>';
      if (/^>/.test(b)) return '<blockquote><p>' + inline(b.replace(/^>\s?/gm, '')) + '</p></blockquote>';
      if (/^-\s/.test(b)) return '<ul>' + b.split(/\n(?=-\s)/).map(function (l) { return '<li>' + inline(l.replace(/^-\s+/, '')) + '</li>'; }).join('') + '</ul>';
      return '<p>' + inline(b) + '</p>';
    }).join('');
  }
  function openArticle(slug) {
    var box = $('text');
    function show() { if (box.isConnected) box.innerHTML = window.ARTICLES[slug] ? prose(window.ARTICLES[slug]) : '<p>This one could not be opened. Try again in a moment.</p>'; }
    if (window.ARTICLES[slug]) return show();
    var s = document.createElement('script');
    s.src = '/me/writings/' + encodeURIComponent(slug) + '.js';
    s.onload = s.onerror = show;
    document.head.appendChild(s);
  }

  /* ----------------------------------------- the line through the journey */

  function drawRoute() {
    var box = $('route'), svg = $('lines');
    if (!box) return;
    var R = box.getBoundingClientRect(), stops = [].slice.call(box.querySelectorAll('.stop'));
    function at(el) { var r = el.getBoundingClientRect(); return { x: r.left + r.width / 2 - R.left, y: r.top + r.height / 2 - R.top }; }
    function curve(a, b, sway) {
      var h = (b.y - a.y) * .45;
      return 'M' + a.x + ' ' + a.y + 'C' + (a.x + sway) + ' ' + (a.y + h) + ' ' + (b.x + sway) + ' ' + (b.y - h) + ' ' + b.x + ' ' + b.y;
    }
    var small = R.width < 760, sway = small ? 5 : 26, blue = '', fresh = '', lost = '';
    stops.forEach(function (s, i) {
      var next = stops[i + 1], from = [].map.call(s.querySelectorAll('.pin'), at);
      if (s.classList.contains('turn')) {
        // the old plan: a dashed line that ends in a cross
        var p = from[0], d = small ? 16 : -58, e = { x: p.x + d, y: p.y + (small ? 96 : 120) }, c = small ? 5 : 8;
        lost += curve(p, e, 0) + 'M' + (e.x - c) + ' ' + (e.y - c) + 'l' + 2 * c + ' ' + 2 * c + 'm0 ' + -2 * c + 'l' + -2 * c + ' ' + 2 * c;
      }
      if (!next) return;
      var to = [].map.call(next.querySelectorAll('.pin'), at), k = i % 2 ? -1 : 1;
      from.forEach(function (a) { to.forEach(function (b) {
        var d = curve(a, b, from.length + to.length > 2 ? 0 : s.classList.contains('turn') ? (small ? -8 : 64) : sway * k);
        if (s.classList.contains('turn')) fresh += d; else blue += d;
      }); });
    });
    svg.setAttribute('viewBox', '0 0 ' + R.width + ' ' + R.height);
    svg.innerHTML = '<defs><clipPath id="seen"><rect id="ink" width="100%" height="0"/></clipPath></defs>' +
      '<path class="ahead" d="' + blue + fresh + '"/><g clip-path="url(#seen)"><path class="blue" d="' + blue + '"/><path class="fresh" d="' + fresh + '"/></g><path class="lost" d="' + lost.replace(/M[^M]*$/, '') + '"/><path class="cross" d="' + (lost.match(/M[^M]*$/) || [''])[0] + '"/>';
    travel();
  }
  function travel() {
    var box = $('route'), ink = $('ink');
    if (!box || !ink) return;
    var top = box.getBoundingClientRect().top;
    // follows the middle of the screen, and catches up with the bottom at the end of the page
    var left = document.documentElement.scrollHeight - innerHeight - window.scrollY;
    var y = calm.matches ? 1e6 : innerHeight * (.62 + .38 * Math.max(0, 1 - left / 400)) - top;
    ink.setAttribute('height', Math.max(0, y));
    [].forEach.call(box.querySelectorAll('.pin'), function (p) { p.classList.toggle('on', p.getBoundingClientRect().top - top < y); });
  }

  /* ----------------------------------------------------------- behaviour */

  page.addEventListener('click', function (e) {
    var c = e.target.closest('[data-copy]'), b = e.target.closest('[data-book]');
    if (b) pick(b);
    if (!c) return;
    var done = function (t) { c.textContent = t; setTimeout(function () { c.textContent = 'copy'; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(c.getAttribute('data-copy')).then(function () { done('copied'); }, function () { done('not copied'); });
    else done('not copied');
  });
  function pick(b) {
    if (b.getAttribute('aria-pressed') === 'true') return;
    [].forEach.call(page.querySelectorAll('.book'), function (x) { x.setAttribute('aria-pressed', x === b); });
    $('blurb').innerHTML = blurb(+b.getAttribute('data-book'));
  }
  function point(e) {
    var b = e.target.closest && e.target.closest('[data-book]');
    if (b) pick(b);
    var n = e.target.closest && e.target.closest('[data-n]');
    [].forEach.call(page.querySelectorAll('[data-n]'), function (x) { x.classList.toggle('lit', !!n && x.getAttribute('data-n') === n.getAttribute('data-n')); });
  }
  page.addEventListener('pointerover', point);
  page.addEventListener('focusin', point);

  /* ------------------------------------------------------------ the beam */

  var aimed = null;
  function aim(el) {
    aimed = el || (cover.classList.contains('awake') ? $('castaway') : $('who'));
    var l = lamp.getBoundingClientRect(), t = aimed.getBoundingClientRect();
    var x = l.left + l.width / 2, y = l.top + l.height / 2;
    var a = Math.atan2(t.top + t.height / 2 - y, t.left + Math.min(t.width, 420) / 2 - x) * 180 / Math.PI;
    if (a < 0) a += 360; // always turn through the left, never round the back
    beam.style.setProperty('--x', x + 'px');
    beam.style.setProperty('--y', y + 'px');
    beam.style.setProperty('--a', a.toFixed(2) + 'deg');
    [].forEach.call(menu.querySelectorAll('a'), function (m) { m.classList.toggle('lit', m === aimed); });
  }
  menu.addEventListener('pointerover', function (e) { var a = e.target.closest('a'); if (a) aim(a); });
  menu.addEventListener('focusin', function (e) { aim(e.target.closest('a')); });
  menu.addEventListener('pointerleave', function () { aim(); });

  /* ------------------------------------- the secret: somebody is at home */

  var knocks = [].slice.call(cover.querySelectorAll('.knock')), bottle = $('castaway'), note = $('note'), B = window.BOTTLE;
  function knock() {
    var awake = cover.classList.toggle('awake');
    bottle.hidden = !awake;
    knocks.forEach(function (k) { k.setAttribute('aria-pressed', awake); });
    $('news').textContent = awake ? 'A light comes on. There is a bottle in the sea.' : '';
    aim();
  }
  if (B) {
    knocks.forEach(function (k) { k.addEventListener('click', knock); });
    note.innerHTML = '<form method="dialog"><button class="shut" aria-label="Close"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="2.4"/></svg></button></form>' +
      '<h2 id="note-title">' + esc(B.title) + '</h2><p>' + esc(B.text) + '</p>' +
      (B.place ? '<div class="spot"><strong>' + esc(B.place) + '</strong>' + (B.why ? '<p>' + esc(B.why) + '</p>' : '') + '</div>' +
        link('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(B.place + ' ' + (B.near || '')), 'take me there ↗', 'reply') :
        '<div class="spot blank"><p>' + esc(B.soon) + '</p></div>') + '<p class="sign">' + esc(SITE.name) + '</p>';
    bottle.addEventListener('click', function () { note.showModal(); });
    note.addEventListener('click', function (e) { if (e.target === note) note.close(); }); // outside the paper
  } else knocks.forEach(function (k) { k.remove(); });

  /* ------------------------------------------------------------- routing */

  function show(first) {
    var h = decodeURIComponent(location.hash.slice(1)).split('/'), name = SECTIONS.indexOf(h[0]) < 0 ? '' : h[0];
    var last = document.body.getAttribute('data-at') || '';
    document.body.className = name ? '' : 'blue';
    document.body.setAttribute('data-at', name);
    document.querySelector('meta[name=theme-color]').content = name ? getComputedStyle(document.body).backgroundColor : '#105BFF';
    cover.hidden = !!name;
    paper.hidden = !name;
    document.title = (name ? (h[1] ? h[1].replace(/-/g, ' ') : name) + ' · ' : '') + SITE.name;
    if (!name) {
      page.innerHTML = '';
      var back = last && menu.querySelector('[href="#' + last + '"]');
      if (back) back.focus({ preventScroll: true });
      aim(back);
      return;
    }
    page.innerHTML = views[name](h[1]);
    page.className = 'page ' + name;
    hang(page);
    [].forEach.call(page.querySelectorAll('[data-x]'), function (m) {
      m.style.setProperty('left', m.getAttribute('data-x') + '%');
      m.style.setProperty('top', m.getAttribute('data-y') + '%');
    });
    [].forEach.call(tabs.querySelectorAll('a'), function (a) {
      var on = a.getAttribute('href') === '#' + name;
      if (on) { a.setAttribute('aria-current', 'page'); a.parentNode.parentNode.scrollLeft = a.offsetLeft - 40; } else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
    if ($('text')) openArticle(h[1]);
    if ($('route')) { new ResizeObserver(drawRoute).observe($('route')); drawRoute(); }
    var pan = page.querySelector('.pan');
    if (pan) pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) * .55;
    if (!first) { var t = page.querySelector('h1'); if (t) t.focus({ preventScroll: true }); }
  }

  $('who').textContent = $('brand').textContent = SITE.name;
  menu.innerHTML = tabs.innerHTML = SECTIONS.map(function (s) { return '<li><a href="#' + s + '">' + s + '</a></li>'; }).join('');
  hang(cover);
  window.addEventListener('hashchange', function () { show(false); });
  window.addEventListener('scroll', travel, { passive: true });
  window.addEventListener('resize', function () { if (!cover.hidden) aim(aimed); travel(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!cover.hidden) aim(aimed); });
  show(true);
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.add('ready'); }); });
})();
