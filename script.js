/* Khayrul Bashar portfolio: vanilla JS, no dependencies. */
(function () {
  'use strict';

  var doc = document;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  var yearEl = doc.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky header + back-to-top ---------- */
  var header = doc.getElementById('header');
  var toTop = doc.getElementById('toTop');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 20);
    if (toTop) toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Mobile menu ---------- */
  var menu = doc.getElementById('menu');
  var toggle = doc.getElementById('menuToggle');
  function setMenu(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle('open', open);
    doc.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(!menu.classList.contains('open'));
    });
  }
  if (menu) {
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
  }

  /* ---------- Active menu link on scroll ---------- */
  var links = menu ? menu.querySelectorAll('a[href^="#"]') : [];
  if ('IntersectionObserver' in window && links.length) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && byId[entry.target.id]) {
          links.forEach(function (a) { a.classList.remove('active'); });
          byId[entry.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) {
      var s = doc.getElementById(id);
      if (s) spy.observe(s);
    });
  }

  /* ---------- Typing animation ---------- */
  var typingEl = doc.getElementById('typing');
  var phrases = [
    "I'm a Full-time Freelancer",
    "I'm a Level 2 Seller on Fiverr",
    "I'm a Web Analytics Expert",
    "My expertise in Facebook Pixel Setup",
    "My expertise in Conversion API Setup",
    "My expertise in Google Analytics 4 Setup",
    "My expertise in GA4 Custom Report Creation",
    "My expertise in Google Ads Conversion Tracking",
    "My expertise in Enhanced Conversion issue fix",
    "My expertise in Google Consent Mode V2",
    "My expertise in Server Side Tracking"
  ];
  if (typingEl) {
    if (reduceMotion) {
      typingEl.textContent = phrases[2];
    } else {
      var p = 0, c = 0, deleting = false;
      (function tick() {
        var word = phrases[p];
        c += deleting ? -1 : 1;
        typingEl.textContent = word.slice(0, c);
        var delay = deleting ? 30 : 70;
        if (!deleting && c === word.length) { deleting = true; delay = 1600; }
        else if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 350; }
        setTimeout(tick, delay);
      })();
    }
  }

  /* ---------- Reveal on scroll + skill bars ---------- */
  var reveals = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Reviews slider ---------- */
  var track = doc.getElementById('reviews');
  var bar = doc.getElementById('revBar');
  function step() {
    var item = track.querySelector('.review');
    return item ? item.getBoundingClientRect().width + 20 : 300;
  }
  function updateBar() {
    if (!bar || !track) return;
    var max = track.scrollWidth - track.clientWidth;
    var visible = track.clientWidth / track.scrollWidth;
    var pos = max > 0 ? track.scrollLeft / max : 0;
    bar.style.width = (visible * 100) + '%';
    bar.style.left = (pos * (1 - visible) * 100) + '%';
  }
  function slide(dir) {
    var max = track.scrollWidth - track.clientWidth - 2;
    var behavior = reduceMotion ? 'auto' : 'smooth';
    if (dir > 0 && track.scrollLeft >= max) {
      track.scrollTo({ left: 0, behavior: behavior });
    } else if (dir < 0 && track.scrollLeft <= 2) {
      track.scrollTo({ left: track.scrollWidth, behavior: behavior });
    } else {
      track.scrollBy({ left: dir * step(), behavior: behavior });
    }
  }
  if (track) {
    var prev = doc.getElementById('revPrev');
    var next = doc.getElementById('revNext');
    if (prev) prev.addEventListener('click', function () { slide(-1); stopAuto(); });
    if (next) next.addEventListener('click', function () { slide(1); stopAuto(); });
    track.addEventListener('scroll', updateBar, { passive: true });
    window.addEventListener('resize', updateBar);
    updateBar();

    // Gentle autoplay that pauses on hover/focus/touch and stops after manual use.
    var auto = null;
    function startAuto() {
      if (reduceMotion || auto) return;
      auto = setInterval(function () { slide(1); }, 4000);
    }
    function pauseAuto() { clearInterval(auto); auto = null; }
    var stopped = false;
    function stopAuto() { stopped = true; pauseAuto(); }
    track.addEventListener('mouseenter', pauseAuto);
    track.addEventListener('mouseleave', function () { if (!stopped) startAuto(); });
    track.addEventListener('focusin', pauseAuto);
    track.addEventListener('touchstart', stopAuto, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting && !stopped) startAuto(); else pauseAuto();
        });
      }, { threshold: 0.3 }).observe(track);
    }
  }

  /* ---------- Lightbox (projects + reviews) ---------- */
  var lb = doc.getElementById('lightbox');
  var lbImg = doc.getElementById('lbImg');
  var lbCap = doc.getElementById('lbCap');
  var group = [], current = 0;

  function show(i) {
    current = (i + group.length) % group.length;
    var btn = group[current];
    var img = btn.querySelector('img');
    var title = btn.querySelector('.project-title');
    lbImg.src = btn.getAttribute('data-full');
    lbImg.alt = img ? img.alt : '';
    lbCap.textContent = (title ? title.textContent : (img ? img.alt : '')) + '  (' + (current + 1) + ' / ' + group.length + ')';
    lb.classList.toggle('tall', btn.classList.contains('review'));
  }
  function open(btn) {
    var parent = btn.parentElement;
    group = Array.prototype.slice.call(parent.querySelectorAll('[data-full]'));
    show(group.indexOf(btn));
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    doc.body.classList.add('no-scroll');
  }
  function close() {
    if (typeof lb.close === 'function') lb.close(); else lb.removeAttribute('open');
  }
  if (lb) {
    doc.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-full]');
      if (btn) open(btn);
    });
    lb.addEventListener('close', function () { doc.body.classList.remove('no-scroll'); lbImg.src = ''; });
    doc.getElementById('lbClose').addEventListener('click', close);
    doc.getElementById('lbPrev').addEventListener('click', function () { show(current - 1); });
    doc.getElementById('lbNext').addEventListener('click', function () { show(current + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(current - 1);
      if (e.key === 'ArrowRight') show(current + 1);
    });
  }
})();
