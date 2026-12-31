// The skin gallery: Chinese is written in the page, the English sits in data-en beside it.
(function () {
  var texts = document.querySelectorAll('[data-en]');
  var pictures = document.querySelectorAll('[data-en-alt]');
  var zh = [], zhAlt = [];
  var labelled = document.querySelectorAll('[data-en-label]');
  var zhLabel = [];
  labelled.forEach(function (el) { zhLabel.push(el.getAttribute('aria-label')); });
  texts.forEach(function (el) { zh.push(el.innerHTML); });
  pictures.forEach(function (el) { zhAlt.push(el.alt); });

  function setLanguage(lang) {
    var en = lang === 'en';
    document.documentElement.lang = en ? 'en' : 'zh-CN';
    texts.forEach(function (el, i) { el.innerHTML = en ? el.dataset.en : zh[i]; });
    pictures.forEach(function (el, i) { el.alt = en ? el.dataset.enAlt : zhAlt[i]; });
    labelled.forEach(function (el, i) { el.setAttribute('aria-label', en ? el.dataset.enLabel : zhLabel[i]); });
    reels.forEach(function (r) { r.nameThumbs(); });
    document.querySelector('[data-guide]').setAttribute('href', en ? '../guide/en/' : '../guide/');
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    try { localStorage.setItem('zhiyi-lang', lang); } catch (e) { /* private mode */ }
  }

  function initialLanguage() {
    var asked = new URLSearchParams(location.search).get('lang');
    if (asked === 'en' || asked === 'zh') return asked;
    try {
      var saved = localStorage.getItem('zhiyi-lang');
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (e) { /* private mode */ }
    return /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { window.zhiyiFade(function () { setLanguage(b.dataset.lang); }); });
  });
  // ---------- left to right: one skin of a series in the middle, its neighbours beside it ----------
  function reel(section) {
    var track = section.querySelector('.track');
    var slides = Array.prototype.slice.call(track.children);
    var thumbs = section.querySelectorAll('.thumbs button');
    var strip = section.querySelector('.thumbs');
    var current = 0;

    function mark(i) {
      current = i;
      slides.forEach(function (s, n) { s.classList.toggle('on', n === i); });
      thumbs.forEach(function (b, n) { b.setAttribute('aria-current', String(n === i)); });
      section.querySelector('.count').textContent = (i + 1) + ' / ' + slides.length;
      section.querySelector('.prev').disabled = i === 0;
      section.querySelector('.next').disabled = i === slides.length - 1;
      var t = thumbs[i];  // keep the thumbnail in sight where the strip itself scrolls
      strip.scrollTo({ left: t.offsetLeft - (strip.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
    }

    function place(i) { return slides[i].offsetLeft - (track.clientWidth - slides[i].offsetWidth) / 2; }

    function go(i, behavior) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      mark(i);
      track.scrollTo({ left: place(i), behavior: behavior || 'smooth' });
    }

    var settle;
    track.addEventListener('scroll', function () {  // after a swipe: whichever is nearest the middle
      clearTimeout(settle);
      settle = setTimeout(function () {
        var best = 0;
        slides.forEach(function (s, n) {
          if (Math.abs(place(n) - track.scrollLeft) < Math.abs(place(best) - track.scrollLeft)) best = n;
        });
        if (best !== current) mark(best);
      }, 120);
    }, { passive: true });

    section.querySelector('.prev').addEventListener('click', function () { go(current - 1); });
    section.querySelector('.next').addEventListener('click', function () { go(current + 1); });
    thumbs.forEach(function (b, i) { b.addEventListener('click', function () { go(i); }); });
    slides.forEach(function (s, i) {
      s.addEventListener('click', function (e) { if (i !== current) { e.preventDefault(); go(i); } });
    });

    return {
      section: section,
      slides: slides,
      go: go,
      step: function (by) { go(current + by); },
      settle: function () { go(current, 'instant'); },
      nameThumbs: function () {  // a thumbnail is called what its skin is called, in the language shown
        thumbs.forEach(function (b, i) {
          var name = slides[i].querySelector('h3').firstElementChild || slides[i].querySelector('h3');
          b.title = name.textContent;
          b.setAttribute('aria-label', name.textContent);
        });
      }
    };
  }
  var reels = Array.prototype.map.call(document.querySelectorAll('.series'), reel);

  // ---------- top to bottom: one series per screen ----------
  // As on the main page: on a wide window where every series fits, a wheel gesture or a paging key moves
  // exactly one series. Otherwise (phones, short windows, reduced motion) the page scrolls normally.
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var dots = document.querySelectorAll('.dots a');
  var navlinks = document.querySelectorAll('.navlink[href^="#"]');
  var shown = 0;
  var lockUntil = 0;

  function paged() { return document.documentElement.classList.contains('paged'); }
  function updatePaging() {
    document.documentElement.classList.toggle('paged', !reduceMotion.matches && window.innerWidth > 900 &&
      reels.every(function (r) { return r.section.scrollHeight <= window.innerHeight + 2; }));
  }
  function page(i) {
    i = Math.max(0, Math.min(reels.length - 1, i));
    reels[i].section.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }

  window.addEventListener('wheel', function (e) {
    if (!paged() || e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault();
    var now = performance.now();
    // One page per gesture: events that keep arriving (trackpad inertia) extend the lock.
    if (now < lockUntil) { lockUntil = Math.max(lockUntil, now + 200); return; }
    if (Math.abs(e.deltaY) < 4) return;
    lockUntil = now + 800;
    page(shown + (e.deltaY > 0 ? 1 : -1));
  }, { passive: false });

  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); reels[shown].step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); reels[shown].step(1); }
    var by = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (by && paged()) { e.preventDefault(); page(shown + by); }
  });

  var seen = new IntersectionObserver(function (entries) {  // whichever series holds the middle of the window
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      shown = reels.findIndex(function (r) { return r.section === entry.target; });
      var id = '#' + entry.target.id;
      dots.forEach(function (d) { d.setAttribute('aria-current', String(d.getAttribute('href') === id)); });
      navlinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === id); });
    });
  }, { rootMargin: '-50% 0px -50% 0px' });
  reels.forEach(function (r) { seen.observe(r.section); });

  window.addEventListener('resize', function () {
    updatePaging();
    reels.forEach(function (r) { r.settle(); });
  });
  reduceMotion.addEventListener('change', updatePaging);

  setLanguage(initialLanguage());
  reels.forEach(function (r) { r.go(0, 'instant'); });
  updatePaging();
  // #<skin> opens that skin, #<series> that series.
  var skin = document.getElementById('s-' + location.hash.slice(1));
  if (skin) {
    reels.forEach(function (r) {
      var i = r.slides.indexOf(skin);
      if (i < 0) return;
      r.go(i, 'instant');
      r.section.scrollIntoView({ behavior: 'instant' });
    });
  } else {
    var linked = location.hash && document.getElementById(location.hash.slice(1));
    if (linked) linked.scrollIntoView({ behavior: 'instant' });
  }
})();
