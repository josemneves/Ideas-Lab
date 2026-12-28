/* Builds the page from js/data.js, carries the orange square between the
   name and the projects as you scroll, and listens for secret words. */
(function () {
  var SITE = window.SITE, PROJECTS = window.PROJECTS;
  var page = document.getElementById('page');
  var dot = document.getElementById('dot');
  var jump = document.getElementById('jump');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeUrl(u) { return /^https?:/i.test(u || '') ? u : ''; }

  // The last "i" loses its own dot; the orange square takes its place
  function dotted(name) {
    var k = name.lastIndexOf('i');
    if (k < 0) return esc(name) + '<span class="spot"></span>';
    return esc(name.slice(0, k)) + '<span class="i">ı<span class="spot"></span></span>' + esc(name.slice(k + 1));
  }

  function project(p) {
    var url = safeUrl(p.live), name = esc(p.name);
    return '<article class="project"><div class="fade">' +
      '<h2 class="name">' + (url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + name + '</a>' : name) + '<span class="spot"></span></h2>' +
      '<p class="note">' + esc(p.pitch) + '</p>' +
      (url ? '' : '<p class="state">' + esc(p.state || 'in the making') + '</p>') +
      '</div></article>';
  }

  page.innerHTML =
    '<section class="home" id="home"><div class="fade">' +
      '<h1 class="name"><a class="me" id="me" href="me/" aria-label="' + esc(SITE.name) + ', about me">' + dotted(SITE.name) + '</a></h1>' +
      '<p class="note">' + esc(SITE.line) + '</p>' +
    '</div></section>' +
    '<section class="projects" id="projects" aria-label="Projects">' + PROJECTS.map(project).join('') + '</section>';

  document.getElementById('contact').href = 'mailto:' + SITE.email;

  /* ------------------------------------------------- the travelling square */

  var blocks = [].slice.call(page.querySelectorAll('.home, .project'));
  var spots = blocks.map(function (b) { return b.querySelector('.spot'); });
  var queued = false, inProjects = false;

  function mix(a, b, t) { return a + (b - a) * t; }

  function draw() {
    queued = false;
    var mid = window.innerHeight / 2;
    var centres = blocks.map(function (b) { var r = b.getBoundingClientRect(); return r.top + r.height / 2; });

    blocks.forEach(function (b, i) {
      var f = 1 - Math.abs(centres[i] - mid) / (window.innerHeight * 0.42);
      b.style.setProperty('--f', Math.max(0, Math.min(1, f * 1.15)).toFixed(3));
    });

    // which two blocks is the middle of the screen between, and how far along?
    var k = 0;
    while (k < blocks.length - 2 && centres[k + 1] <= mid) k++;
    var next = Math.min(k + 1, blocks.length - 1);
    var t = next === k ? 0 : Math.max(0, Math.min(1, (mid - centres[k]) / (centres[next] - centres[k])));
    t = t * t * (3 - 2 * t);
    var a = spots[k].getBoundingClientRect(), z = spots[next].getBoundingClientRect();
    dot.style.transform = 'translate(' + mix(a.left, z.left, t).toFixed(1) + 'px,' + mix(a.top, z.top, t).toFixed(1) + 'px) scale(' + (mix(a.width, z.width, t) / 10).toFixed(3) + ')';

    var now = blocks.length > 1 && centres[1] < window.innerHeight * 0.75;
    if (now !== inProjects) {
      inProjects = now;
      jump.textContent = now ? 'home' : 'projects';
      jump.setAttribute('href', now ? '#home' : '#projects');
    }
  }

  function queue() { if (!queued) { queued = true; requestAnimationFrame(draw); } }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queue);
  draw();

  jump.addEventListener('click', function (e) {
    e.preventDefault();
    var target = inProjects ? blocks[0] : blocks[1];
    if (target) target.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
  });

  /* ------------------- the name: blue floods out of the square, then /me */

  var flood = null;
  document.getElementById('me').addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || calm.matches || flood) return;
    e.preventDefault();
    var href = this.href, r = dot.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    flood = document.createElement('div');
    flood.className = 'flood';
    flood.style.setProperty('--x', x + 'px');
    flood.style.setProperty('--y', y + 'px');
    flood.style.setProperty('--r', Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))) + 'px');
    document.body.appendChild(flood);
    setTimeout(function () { window.location.href = href; }, 620);
  });
  // coming back with the browser's back button must not leave the page blue
  window.addEventListener('pageshow', function () { if (flood) { flood.remove(); flood = null; } });

  /* ------------------------------------ secret words, typed anywhere */

  var typed = '';
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
    typed = (typed + e.key).slice(-32);
    var eggs = window.EASTER_EGGS || [];
    if (!eggs.length) return;
    for (var n = 3; n <= typed.length; n++) {
      var h = window.PLTR_SECRET.hash(typed.slice(-n));
      for (var i = 0; i < eggs.length; i++) if (eggs[i].hash === h) { window.location.href = eggs[i].page; return; }
    }
  });
})();
