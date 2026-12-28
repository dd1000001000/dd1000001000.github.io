// The skin gallery: Chinese is written in the page, the English sits in data-en beside it.
(function () {
  var texts = document.querySelectorAll('[data-en]');
  var pictures = document.querySelectorAll('[data-en-alt]');
  var zh = [], zhAlt = [];
  texts.forEach(function (el) { zh.push(el.innerHTML); });
  pictures.forEach(function (el) { zhAlt.push(el.alt); });

  function setLanguage(lang) {
    var en = lang === 'en';
    document.documentElement.lang = en ? 'en' : 'zh-CN';
    texts.forEach(function (el, i) { el.innerHTML = en ? el.dataset.en : zh[i]; });
    pictures.forEach(function (el, i) { el.alt = en ? el.dataset.enAlt : zhAlt[i]; });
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
    b.addEventListener('click', function () { setLanguage(b.dataset.lang); });
  });
  setLanguage(initialLanguage());
})();
