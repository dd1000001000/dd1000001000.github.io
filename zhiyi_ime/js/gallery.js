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
    nameThumbs();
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
  // ---------- left to right: one skin in the middle, its neighbours beside it ----------
  var track = document.querySelector('.track');
  var slides = Array.prototype.slice.call(track.children);
  var thumbs = document.querySelectorAll('.thumbs button');
  var strip = document.querySelector('.thumbs');
  var current = 0;

  function nameThumbs() {  // a thumbnail is called what its skin is called, in the language shown
    thumbs.forEach(function (b, i) {
      var name = slides[i].querySelector('h3').firstElementChild || slides[i].querySelector('h3');
      b.title = name.textContent;
      b.setAttribute('aria-label', name.textContent);
    });
  }

  function mark(i) {
    current = i;
    slides.forEach(function (s, n) { s.classList.toggle('on', n === i); });
    thumbs.forEach(function (b, n) { b.setAttribute('aria-current', String(n === i)); });
    document.querySelector('.count').textContent = (i + 1) + ' / ' + slides.length;
    document.querySelector('.prev').disabled = i === 0;
    document.querySelector('.next').disabled = i === slides.length - 1;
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

  document.querySelector('.prev').addEventListener('click', function () { go(current - 1); });
  document.querySelector('.next').addEventListener('click', function () { go(current + 1); });
  thumbs.forEach(function (b, i) { b.addEventListener('click', function () { go(i); }); });
  slides.forEach(function (s, i) {
    s.addEventListener('click', function (e) { if (i !== current) { e.preventDefault(); go(i); } });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(current + 1); }
  });

  var turned = 0;  // the wheel turns one skin at a time, unless the page itself has somewhere to scroll
  window.addEventListener('wheel', function (e) {
    if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (document.documentElement.scrollHeight > window.innerHeight + 2) return;
    e.preventDefault();
    if (Date.now() - turned < 220) return;
    turned = Date.now();
    go(current + (e.deltaY > 0 ? 1 : -1));
  }, { passive: false });
  window.addEventListener('resize', function () { go(current, 'instant'); });

  setLanguage(initialLanguage());
  var asked = document.getElementById('s-' + location.hash.slice(1));
  go(asked ? slides.indexOf(asked) : 0, 'instant');
})();
