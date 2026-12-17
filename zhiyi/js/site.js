// Zhiyi IME website: language switch, one screen per scroll, typing demo.
// Plain script, no build step. The Chinese text is the page itself; English is below.
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- language ---------- */

  var EN = {
    skip: 'Skip to downloads',
    brand: 'Zhiyi IME',
    navLabel: 'Sections', dotsLabel: 'Pages',
    navHome: 'Home', navContext: 'Context', navLearn: 'Learning mode', navFeatures: 'Features',
    navModels: 'Models', navDownload: 'Download',
    heroPill: 'New in 1.8 · Glass design',
    heroTitle: 'Typing that<br>reads context',
    heroLead: 'A small model on your computer reads the text before the caret and puts the word you mean first. ' +
      'It works offline: what you type never leaves your computer.',
    heroWin: 'Download for Windows', heroMac: 'Download for macOS',
    heroFine: '1.8.3 · Free and open source · <a href="https://github.com/dd1000001000/zhiyi_ime">GitHub</a>' +
      ' · GitHub blocked? <a href="#download">Use the mirror</a>',
    demoLabel: 'Typing demo: pinyin goes in, the candidate window updates, Space commits',
    demoCaption: 'Candidates are the real output of the 1.8.3 model',
    demoKey: 'Key',
    ctxEyebrow: 'Reads context',
    ctxTitle: 'Type quanli three times, get three different words',
    ctxSub: 'Real results from the model that ships with 1.8.3. The star marks the model’s pick; it comes first, ' +
      'so Space commits it.',
    ctxGloss1: '“Every citizen should defend their lawful …” → rights',
    ctxGloss2: '“For his dream, he gave it …” → all his strength',
    ctxGloss3: '“This department’s …” → power',
    ctxFine: 'Model zhen-feather-1206 · runs on the CPU · offline',
    learnEyebrow: 'Learning mode',
    learnTitle: 'Pick up a language while you type',
    learnSub: 'Each candidate shows its meaning and part of speech in another language. Chinese candidates go to ' +
      'English, Japanese, Korean, French, German, Spanish or Russian; English candidates go to Chinese. ' +
      'Offline language packs, looked up on your computer.',
    learnZhEn: 'Chinese → English', learnZhJa: 'Chinese → Japanese', learnEnZh: 'English → Chinese',
    learnTip: 'Want the translation itself? Type <kbd>xianzai</kbd> and press <kbd>Ctrl + 1</kbd>: ' +
      'you get <strong>now</strong> instead of “现在”.',
    featEyebrow: 'Features',
    featTitle: 'Everything daily typing needs',
    f1t: 'Pinyin · Shuangpin · Wubi',
    f1d: 'Six shuangpin layouts sharing one dictionary and learning history; Ctrl+Space cycles through them.',
    f2t: 'Fuzzy pinyin by region',
    f2d: 'Presets for Sichuan, Hunan–Hubei, Jiangnan, Fujian–Taiwan and Guangdong, or save your own.',
    f3t: 'Chinese and English mixed',
    f3d: 'Type a whole English word in Chinese mode and it shows up among the candidates.',
    f4t: 'Skins',
    f4d: 'Change the colors, spacing and background picture of the candidate window; a bundled tool checks and previews them.',
    f5t: 'Quick phrases',
    f5d: '“dh” types your phone number; “riqi” and “shijian” give today’s date and time.',
    f6t: 'U mode · V mode',
    f6d: 'Type unknown characters by strokes; start with v for Chinese numerals, capital amounts and lunar dates.',
    f7t: 'Learns as you type',
    f7d: 'Words you use move up; press Backspace right after committing to undo that lesson.',
    f8t: 'Offline, nothing uploaded',
    f8d: 'Models run on your computer; the experience program is off by default and stays on your computer.',
    modEyebrow: 'Models',
    modTitle: 'Our own models, open weights',
    modSub: 'Word choice, next words and offline translation are trained by Zhiyi; the weights are on Hugging Face ' +
      'under Apache-2.0.',
    modInUse: 'In the IME', modShips: 'Ships with 1.8.3',
    modFeatDesc: 'Chinese–English word choice, next words and sentence composition. It ranks candidates by the ' +
      'text before the caret, on the CPU, offline.',
    modView: 'View on Hugging Face',
    mMini: 'A smaller Chinese–English model', mFlash: 'Multilingual word choice',
    mPumpkin: 'Multilingual word choice, the larger size', mTrans: 'Offline translation for learning mode',
    modAll: 'All models →', modEval: 'Training and evaluation →',
    dlTitle: 'Try it now',
    dlSub: 'The buttons download the installer directly. If GitHub is slow or blocked, the ModelScope mirror has ' +
      'the same files.',
    dlWinMeta: '1.8.3 · Windows 10 / 11 · 64-bit · about 122 MB',
    dlMacMeta: '1.8.3 · .pkg · about 154 MB',
    dlGithub: 'Download from GitHub', dlMirror: 'Mirror (ModelScope)',
    dlReleases: 'All releases and notes', dlOffline: 'Offline packages (ModelScope)',
    footLicense: 'Zhiyi IME · code GPL-3.0 · model weights Apache-2.0',
    footThanks: 'Built on <a href="https://github.com/deanxyuan/cxx-ime">CxxIME</a> · thanks to rime-ice and other ' +
      'open-source projects',
    title: 'Zhiyi IME · the input method that reads context',
    description: 'Zhiyi IME: a free, open-source Chinese and English input method. A small model on your computer ' +
      'reads the text before the caret and puts the word you mean first, offline. For Windows and macOS.'
  };

  var ZH = {};  // filled from the page as written
  var textEls = document.querySelectorAll('[data-i18n]');
  var ariaEls = document.querySelectorAll('[data-i18n-aria]');
  var metaDesc = document.querySelector('meta[name="description"]');
  textEls.forEach(function (el) { ZH[el.dataset.i18n] = el.innerHTML; });
  ariaEls.forEach(function (el) { ZH['aria:' + el.dataset.i18nAria] = el.getAttribute('aria-label'); });
  ZH.title = document.title;
  ZH.description = metaDesc.content;

  function setLanguage(lang) {
    var en = lang === 'en';
    document.documentElement.lang = en ? 'en' : 'zh-CN';
    textEls.forEach(function (el) {
      var key = el.dataset.i18n;
      el.innerHTML = en ? (EN[key] || '') : ZH[key];
    });
    ariaEls.forEach(function (el) {
      var key = el.dataset.i18nAria;
      el.setAttribute('aria-label', en ? EN[key] : ZH['aria:' + key]);
    });
    document.title = en ? EN.title : ZH.title;
    metaDesc.content = en ? EN.description : ZH.description;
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
  var firstLang = initialLanguage();
  if (firstLang === 'en') setLanguage('en');

  /* ---------- one screen per scroll ---------- */
  // On wide screens where every screen fits the window, a wheel gesture or a paging key moves exactly one
  // screen. Otherwise (phones, short windows, reduced motion) the page scrolls normally.

  var screens = Array.prototype.slice.call(document.querySelectorAll('.screen'));
  var dots = document.querySelectorAll('.dots a');
  var navlinks = document.querySelectorAll('.navlink[href^="#"]');
  var current = 0;
  var lockUntil = 0;

  function pagingOn() {
    if (reduceMotion.matches || window.innerWidth <= 900) return false;
    return screens.every(function (s) { return s.scrollHeight <= window.innerHeight + 2; });
  }
  function updatePaging() { document.documentElement.classList.toggle('paged', pagingOn()); }

  function goTo(i) {
    i = Math.max(0, Math.min(screens.length - 1, i));
    screens[i].scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }

  window.addEventListener('wheel', function (e) {
    if (!document.documentElement.classList.contains('paged') || e.ctrlKey) return;
    e.preventDefault();
    var now = performance.now();
    // One page per gesture: events that keep arriving (trackpad inertia) extend the lock.
    if (now < lockUntil) { lockUntil = Math.max(lockUntil, now + 200); return; }
    if (Math.abs(e.deltaY) < 4) return;
    lockUntil = now + 800;
    goTo(current + (e.deltaY > 0 ? 1 : -1));
  }, { passive: false });

  window.addEventListener('keydown', function (e) {
    if (!document.documentElement.classList.contains('paged') || e.altKey || e.ctrlKey || e.metaKey) return;
    var tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON' || (tag === 'A' && e.key === ' ')) return;
    var step = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (e.key === ' ') step = e.shiftKey ? -1 : 1;
    if (e.key === 'Home') { e.preventDefault(); goTo(0); return; }
    if (e.key === 'End') { e.preventDefault(); goTo(screens.length - 1); return; }
    if (step) { e.preventDefault(); goTo(current + step); }
  });

  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      current = screens.indexOf(entry.target);
      var id = '#' + entry.target.id;
      dots.forEach(function (d) { d.setAttribute('aria-current', String(d.getAttribute('href') === id)); });
      navlinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === id); });
    });
  }, { threshold: 0.55 });
  screens.forEach(function (s) { seen.observe(s); });

  updatePaging();
  // Opened with #download etc. (also through the root's redirect): start on that screen.
  var linked = location.hash && document.getElementById(location.hash.slice(1));
  if (linked) linked.scrollIntoView({ behavior: 'instant' });
  window.addEventListener('resize', updatePaging);
  reduceMotion.addEventListener('change', updatePaging);

  /* ---------- typing demo ---------- */
  // Every step is the real output of laya_smoke --text with the 1.8.3 model (zhen-feather-1206), top 4.

  var PHRASES = [
    { punct: '，', steps: [["j",["就","级","集","家"]],["ji",["记","级","集","几"]],["jin",["今","进","金","紧"]],["jint",["今天","津贴","尽头","紧贴"]],["jinti",["今天","浸提","近体","津贴"]],["jintia",["今天","金条","禁条","今天是"]],["jintian",["今天","今天是","今天在","今天晚上"]],["jintiant",["今天天","今天听","进天堂","今天天气"]],["jintianti",["今天天气好","今天听","今天天气","今天体检"]],["jintiantia",["今天天气","今天提啊","浸提安提阿","近体安提阿"]],["jintiantian",["今天天","今天提案","进天天","金天天"]],["jintiantianq",["今天天气","今天天气好","今天天气不好","今天天桥"]],["jintiantianqi",["今天天气","今天天气好","今天天气不好","今天天气不错"]],["jintiantianqiz",["今天天气真","今天天气在","今天天气这"]],["jintiantianqizh",["今天天气真","今天天气这","今天天气中"]],["jintiantianqizhe",["今天天气这","今天天气着","今天天气者","今天天气折"]],["jintiantianqizhen",["今天天气真","今天天气阵","今天天气震","今天天气镇"]],["jintiantianqizhenb",["今天天气真棒","今天天气真把","今天天气珍宝","今天天气甄别"]],["jintiantianqizhenbu",["今天天气真不","今天天气针布","今天天气真部","今天天气真步"]],["jintiantianqizhenbuc",["今天天气真不错"]],["jintiantianqizhenbucu",["今天天气真不错","今天天气真不粗","今天天气真不促","今天天气阵不粗"]],["jintiantianqizhenbucuo",["今天天气真不错","今天天气阵不错","今天天气震不错","今天天气镇不错"]]] },
    { punct: '！', steps: [["w",["我","为","无","问"]],["wo",["我","握","窝","卧"]],["wom",["我们","我没","我吗","我买"]],["wome",["我们","我么","我没","我盟"]],["women",["我们","women","我盟","我们将"]],["womenq",["我们去","我们却","我们请","我们寝室"]],["womenqu",["我们去","我们却","我们确信","我们去吗"]],["womenquc",["我们去吃","我们取出","我们去除","我们去次"]],["womenquch",["我们去吃","我们取出","我们去除","我们驱车"]],["womenquchi",["我们去吃","我们龋齿","我们驱驰","我们曲尺"]],["womenquchif",["我们去吃饭"]],["womenquchifa",["我们去吃饭","我们去吃法","我们去赤发","我们去持法"]],["womenquchifan",["我们去吃饭","我们取吃饭","我们区吃饭","我门去吃饭"]],["womenquchifanb",["我们去吃饭吧","我们取吃饭吧","我们去吃饭把","我们去吃范本"]],["womenquchifanba",["我们去吃饭吧","我们去吃饭把","我们去吃饭八","我们取吃饭吧"]]] }
  ];
  var STAR = '<svg class="star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C12.84 9.36 14.64 11.16 24 ' +
    '12C14.64 12.84 12.84 14.64 12 24C11.16 14.64 9.36 12.84 0 12C9.36 11.16 11.16 9.36 12 0Z"/></svg>';

  // The animation as a list of frames: what is committed, the pinyin being typed, its candidates, the key.
  var frames = [];
  var committed = '';
  frames.push({ text: '', code: '', cands: [], key: '', ms: 900 });
  PHRASES.forEach(function (p, pi) {
    p.steps.forEach(function (step, k) {
      var last = k === p.steps.length - 1;
      frames.push({ text: committed, code: step[0], cands: step[1], key: step[0].slice(-1), ms: last ? 1100 : 150 });
    });
    committed += p.steps[p.steps.length - 1][1][0];
    frames.push({ text: committed, code: '', cands: [], key: 'Space', ms: 450 });
    committed += p.punct;
    frames.push({ text: committed, code: '', cands: [], key: p.punct, ms: pi === PHRASES.length - 1 ? 2600 : 600 });
  });
  var STILL = PHRASES[0].steps.length;  // the first phrase typed in full, for reduced motion

  var textEl = document.getElementById('demo-text');
  var preEl = document.getElementById('demo-pre');
  var candEl = document.getElementById('demo-cands');
  var keyEl = document.getElementById('demo-key');

  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  function show(f) {
    textEl.textContent = f.text;
    preEl.textContent = f.code;
    keyEl.textContent = f.key === 'Space' ? (document.documentElement.lang === 'en' ? 'Space' : '空格')
      : (f.key ? f.key.toUpperCase() : '·');
    if (!f.cands.length) { candEl.hidden = true; return; }
    var rows = f.cands.map(function (w, i) {
      return '<div class="cand-row' + (i === 0 ? ' rec' : '') + '"><span class="n">' + (i + 1) + '.</span>' +
        escapeHtml(w) + (i === 0 ? STAR : '') + '</div>';
    });
    candEl.innerHTML = '<div class="cand-code">' + escapeHtml(f.code) + '</div>' + rows.join('');
    candEl.hidden = false;
  }

  var timer = 0;
  var at = 0;
  function tick() {
    at = (at + 1) % frames.length;
    show(frames[at]);
    timer = setTimeout(tick, frames[at].ms);
  }
  function startDemo() {
    clearTimeout(timer);
    if (reduceMotion.matches) { at = STILL; show(frames[at]); return; }
    at = 0;
    show(frames[0]);
    timer = setTimeout(tick, frames[0].ms);
  }
  reduceMotion.addEventListener('change', startDemo);
  startDemo();
})();
