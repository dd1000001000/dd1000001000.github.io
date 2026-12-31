// The tutorial pages: language buttons, search and the list of pages on a narrow screen.
(function () {
  // Each language has its own pages; the button goes to the same place in the other one.
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem('zhiyi-lang', b.dataset.lang); } catch (e) { /* private mode */ }
      if (b.getAttribute('aria-pressed') !== 'true') location.href = b.dataset.href + location.hash;
    });
  });

  var toc = document.querySelector('.guide-toc');
  var narrow = window.matchMedia('(max-width: 900px)');
  function fold() { toc.open = !narrow.matches; }
  narrow.addEventListener('change', fold);
  fold();

  // ---------- search ----------
  var input = document.getElementById('q');
  var list = document.getElementById('results');
  var index = null, loading = null;

  function load() {  // the index is fetched when the box is first used
    if (!loading) {
      loading = fetch('search.json').then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
      }).then(function (entries) { index = entries; show(); })
        .catch(function () { loading = null; });
    }
  }

  function item(entry, words) {
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = entry.u;
    var head = document.createElement('strong');
    head.textContent = entry.h ? entry.t + ' › ' + entry.h : entry.t;
    var at = entry.x.toLowerCase().indexOf(words[0]);
    var text = document.createElement('span');
    text.textContent = (at > 20 ? '…' : '') + entry.x.slice(Math.max(0, at - 20), Math.max(0, at - 20) + 70);
    a.appendChild(head);
    a.appendChild(text);
    li.appendChild(a);
    return li;
  }

  function show() {
    var words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    list.textContent = '';
    list.hidden = !words.length || !index;
    if (list.hidden) return;
    var found = [];
    index.forEach(function (entry) {
      var head = (entry.t + ' ' + entry.h).toLowerCase();
      var all = head + ' ' + entry.x.toLowerCase();
      if (words.every(function (w) { return all.indexOf(w) >= 0; })) {
        var inHead = words.filter(function (w) { return head.indexOf(w) >= 0; }).length;
        found.push({ entry: entry, rank: inHead });
      }
    });
    found.sort(function (a, b) { return b.rank - a.rank; });  // a heading that names it comes first
    found.slice(0, 12).forEach(function (f) { list.appendChild(item(f.entry, words)); });
    if (!found.length) {
      var li = document.createElement('li');
      li.className = 'none';
      li.textContent = input.dataset.none;
      list.appendChild(li);
    }
  }

  input.addEventListener('focus', function () { load(); show(); });
  input.addEventListener('input', function () { load(); show(); });
  input.addEventListener('keydown', function (e) {
    var first = list.querySelector('a');
    if (e.key === 'Enter' && first) location.href = first.getAttribute('href');
    if (e.key === 'Escape') { input.value = ''; show(); }
  });
  list.addEventListener('click', function (e) {  // a result on the page already open: close the list
    if (e.target.closest('a')) list.hidden = true;
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.guide-search')) list.hidden = true;
  });
})();
