// How often each skin has been downloaded, beside its button. GitHub counts the downloads of the release's files,
// but forgets a file's count when it is replaced: skins/download-base.json keeps what the replaced ones had.
(function () {
  var API = 'https://api.github.com/repos/dd1000001000/dd1000001000.github.io/releases/tags/skins';
  var KEY = 'zhiyi-skin-downloads';
  var KEEP = 10 * 60 * 1000;  // GitHub answers an address 60 such requests an hour
  var BASE = new URL('../skins/download-base.json', document.currentScript.src);
  var counts = null;
  var spans = Array.prototype.map.call(document.querySelectorAll('a[href*="/releases/download/skins/"]'), function (a) {
    var el = document.createElement('span');
    el.className = 'muted dl-count';
    el.hidden = true;
    a.parentNode.appendChild(el);
    return { file: a.getAttribute('href').split('/').pop(), el: el };
  });

  function show() {
    var en = document.documentElement.lang === 'en';
    spans.forEach(function (s) {
      var n = counts && counts[s.file];
      s.el.hidden = n === undefined || n === null;
      if (!s.el.hidden) s.el.textContent = en ? n + (n === 1 ? ' download' : ' downloads') : '下载 ' + n + ' 次';
    });
  }

  function json(url, options) {
    return fetch(url, options).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }

  var saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* private mode */ }
  counts = saved && saved.counts;
  show();
  new MutationObserver(show).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  if (saved && Date.now() - saved.at < KEEP) return;

  Promise.all([json(API), json(BASE, { cache: 'no-cache' })]).then(function (got) {
    counts = {};
    got[0].assets.forEach(function (a) { counts[a.name] = a.download_count + (got[1][a.name] || 0); });
    show();
    try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), counts: counts })); } catch (e) { /* private mode */ }
  }).catch(function () { /* GitHub out of reach: the old numbers, or none */ });
})();
