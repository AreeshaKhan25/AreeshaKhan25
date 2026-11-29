/* ============================================================
   Areesha Khan — portfolio behaviour
   No jQuery, no CDN libraries. Vanilla, guarded, progressive.
   ============================================================ */
(function () {
  'use strict';

  var BASE = document.documentElement.dataset.base || './';
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---------- header: stuck state + mobile menu ---------- */
  var header = $('header');
  var menuBtn = $('#menu');
  var nav = $('#nav');

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-' +
        (open ? 'close' : 'menu') + '"></use></svg>';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-menu"></use></svg>';
      }
    });
  }

  /* ---------- scroll: header, scroll-top, scrollspy ---------- */
  var topBtn = $('#scroll-top');
  var navLinks = $$('.navbar a[href^="#"]');
  var sections = navLinks
    .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);

  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;

    if (header) header.classList.toggle('stuck', y > 24);
    if (topBtn) topBtn.classList.toggle('on', y > 400);

    if (sections.length) {
      var mark = y + (window.innerHeight * 0.3);
      var current = sections[0];
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= mark) current = sections[i];
      }
      navLinks.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current.id);
      });
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function observe(nodes) {
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('seen'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('seen'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    nodes.forEach(function (n) { io.observe(n); });
  }
  observe($$('[data-reveal]'));

  /* ---------- typewriter ---------- */
  var typeEl = $('.typing-text');
  if (typeEl) {
    var phrases = [
      'full-stack systems',
      'applied ML pipelines',
      'Flutter apps that ship',
      'automation that holds up',
      'software with proofs attached'
    ];
    if (reduce) {
      typeEl.textContent = phrases[0];
    } else {
      var p = 0, c = 0, deleting = false;
      (function tick() {
        var word = phrases[p];
        c += deleting ? -1 : 1;
        typeEl.textContent = word.slice(0, c);
        var wait = deleting ? 28 : 62;
        if (!deleting && c === word.length) { deleting = true; wait = 1600; }
        else if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; wait = 320; }
        setTimeout(tick, wait);
      })();
    }
  }

  /* ---------- year ---------- */
  var yr = $('#yr');
  if (yr) yr.textContent = new Date().getFullYear();

  /* ============================================================
     SKILLS
     ============================================================ */
  var skillsHost = $('#skillsContainer');
  if (skillsHost) {
    fetch(BASE + 'skills.json')
      .then(function (r) { return r.json(); })
      .then(function (groups) {
        skillsHost.innerHTML = groups.map(function (g, gi) {
          var tiles = g.items.map(function (s) {
            return '<div class="skill" title="' + esc(s.name) + '">' +
              '<img src="https://skillicons.dev/icons?i=' + encodeURIComponent(s.slug) +
              '" alt="" width="24" height="24" loading="lazy">' +
              '<span>' + esc(s.name) + '</span></div>';
          }).join('');
          return '<div class="skillset" data-reveal style="--d:' + (gi * 70) + 'ms">' +
            '<h4>' + esc(g.group) + '</h4>' +
            '<div class="skillgrid">' + tiles + '</div></div>';
        }).join('');
        observe($$('[data-reveal]', skillsHost));
      })
      .catch(function () {
        skillsHost.innerHTML = '<p class="noresult">Skills list unavailable — ' +
          '<a href="https://github.com/AreeshaKhan25" style="color:var(--violet)">see GitHub</a>.</p>';
      });
  }

  /* ============================================================
     PROJECTS
     ============================================================ */
  function card(p, i) {
    var thumb;
    if (p.image) {
      thumb = '<div class="thumb">' +
        '<img src="' + BASE + 'assets/images/projects/' + esc(p.image) + '.jpg" alt="' +
        esc(p.name) + ' screenshot" loading="lazy" width="1568" height="697">' +
        (p.links && p.links.view
          ? '<span class="ribbon live"><i></i> Live</span>'
          : (p.badge ? '<span class="ribbon">' + esc(p.badge) + '</span>' : '')) +
        '</div>';
    } else {
      var cv = p.cover || {};
      thumb = '<div class="thumb generated">' +
        '<span class="mesh"></span>' +
        '<span class="inner"><span class="glyph">' + esc(cv.glyph || p.name) + '</span>' +
        '<span class="sub">' + esc(cv.sub || (p.stack || []).join(' · ')) + '</span></span>' +
        (p.badge ? '<span class="ribbon">' + esc(p.badge) + '</span>' : '') +
        '</div>';
    }

    var stack = (p.stack || []).map(function (s) {
      return '<span>' + esc(s) + '</span>';
    }).join('');

    var links = '';
    if (p.links && p.links.view) {
      links += '<a href="' + esc(p.links.view) + '" target="_blank" rel="noopener">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-eye"></use></svg> Live</a>';
    }
    if (p.links && p.links.code) {
      links += '<a href="' + esc(p.links.code) + '" target="_blank" rel="noopener">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-code"></use></svg> Code</a>';
    }

    return '<article class="proj" data-cat="' + esc((p.categories || []).join(' ')) +
      '" data-reveal style="--d:' + ((i % 3) * 90) + 'ms">' +
      thumb +
      '<div class="body">' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<p>' + esc(p.desc) + '</p>' +
        '<div class="stack">' + stack + '</div>' +
        '<div class="links">' + links + '</div>' +
      '</div></article>';
  }

  var featuredHost = $('#projectsContainer');
  var allHost = $('#allProjects');

  if (featuredHost || allHost) {
    fetch(BASE + 'projects/projects.json')
      .then(function (r) { return r.json(); })
      .then(function (data) {

        if (featuredHost) {
          featuredHost.innerHTML = data.filter(function (p) { return p.featured; })
            .slice(0, 6).map(card).join('');
          observe($$('[data-reveal]', featuredHost));
        }

        if (allHost) {
          allHost.innerHTML = data.map(card).join('');
          observe($$('[data-reveal]', allHost));
          buildFilters(data);
        }
      })
      .catch(function () {
        var host = featuredHost || allHost;
        host.innerHTML = '<p class="noresult">Projects failed to load — ' +
          '<a href="https://github.com/AreeshaKhan25?tab=repositories" style="color:var(--violet)">' +
          'browse them on GitHub</a>.</p>';
      });
  }

  /* ---------- filters (projects page) ---------- */
  function buildFilters(data) {
    var bar = $('#filters');
    if (!bar) return;

    var labels = { all: 'All', web: 'Web', mobile: 'Mobile', ml: 'ML & Data', systems: 'Systems' };
    var counts = { all: data.length };
    data.forEach(function (p) {
      (p.categories || []).forEach(function (c) { counts[c] = (counts[c] || 0) + 1; });
    });

    bar.innerHTML = Object.keys(labels)
      .filter(function (k) { return counts[k]; })
      .map(function (k, i) {
        return '<button type="button" data-f="' + k + '"' + (i === 0 ? ' class="on"' : '') + '>' +
          labels[k] + '<span class="n">' + counts[k] + '</span></button>';
      }).join('');

    var empty = $('#noresult');

    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-f]');
      if (!btn) return;
      var f = btn.dataset.f;

      $$('button', bar).forEach(function (b) { b.classList.toggle('on', b === btn); });

      var shown = 0;
      $$('.proj', allHost).forEach(function (el) {
        var hit = f === 'all' || (' ' + el.dataset.cat + ' ').indexOf(' ' + f + ' ') > -1;
        el.classList.toggle('hide', !hit);
        if (hit) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    });
  }

  /* ---------- tab-away title ---------- */
  var realTitle = document.title;
  document.addEventListener('visibilitychange', function () {
    document.title = document.hidden ? 'Come back — still here.' : realTitle;
  });

})();
