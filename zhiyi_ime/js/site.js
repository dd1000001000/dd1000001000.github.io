// Zhiyi IME website: language switch, one screen per scroll, typing demo, feature bubbles.
// Plain script, no build step. The Chinese text is the page itself; English is below.
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- language ---------- */

  var EN = {
    navAdv: 'Advanced',
    advEyebrow: 'New in 1.9.3 · Playground',
    advTitle: 'Pinyin, English and numbers in one line; Tab makes it a sentence',
    advSub: 'The advanced model is a 0.5B language model that runs on your computer, so what you type stays there. ' +
      'Off by default: download it on the Playground page in Settings (about 710 MB); it runs on the CPU or a ' +
      'discrete GPU. Then switch to “Mixed” with the language key. Windows only for now.',
    adv1: 'Chinese with English and numbers', adv2: 'Formulas and code too', adv3: 'A long run of pinyin, in one go',
    advFine: 'Real output of the 1.9.4 advanced model on the CPU (<a href="https://huggingface.co/zhiyi-ime/zhiyi-zhen-uni-0.5B-lora-tuned">weights</a>). It also does these, each with its own switch:',
    advF1: 'Correct text', advD1: 'Select text and press <kbd>Ctrl+Alt+G</kbd>: every change is marked, Enter replaces.',
    advF2: 'Advanced word choice', advD2: 'Orders candidates with the built-in model, by the text around the caret.',
    advF3: 'Advanced next words', advD3: 'Suggestions after a word also read the text after the caret.',
    advF4: 'Memory', advD4: 'Write down names, your work and the like for the functions above to use.',
    advMore: 'Also in 1.9.3: aux codes on any character of a sentence · Tab locks what is already right · ' +
      'Traditional Quick ranked by context · let an AI app change settings (MCP, off by default). ' +
      '<a href="https://github.com/dd1000001000/zhiyi_ime/releases/tag/v1.9.3">Release notes →</a>',
    skip: 'Skip to downloads',
    brand: 'Zhiyi IME',
    navLabel: 'Sections', dotsLabel: 'Pages',
    navHome: 'Home', navContext: 'Context', navLearn: 'Learning mode', navFeatures: 'Features',
    navModels: 'Models', navDownload: 'Download', navThanks: 'Thanks',
    navSkins: 'Skins',
    heroPill: 'New in 1.9.3 · Mixed typing · Advanced model',
    heroTitle: 'Typing that<br>reads context',
    heroLead: 'A small model on your computer reads the text before the caret and puts the word you mean first. ' +
      'It works offline: what you type never leaves your computer.',
    heroWin: 'Download for Windows', heroMac: 'Download for macOS',
    heroFine: 'Windows 1.9.4 · macOS 1.9.2 (updates paused until Jan 1) · Free and open source · <a href="https://github.com/dd1000001000/zhiyi_ime">GitHub</a>' +
      ' · GitHub blocked? <a href="#download">Use the mirror</a>',
    demoLabel: 'Typing demo: pinyin goes in, the candidate window updates, Space commits',
    demoCaption: 'Candidates are the real output of the 1.9.4 model',
    demoKey: 'Key',
    ctxEyebrow: 'Reads context',
    ctxTitle: 'Type quanli three times, get three different words',
    ctxSub: 'Real results from the model that ships with 1.9.4. The star marks the model’s pick; it comes first, ' +
      'so Space commits it.',
    ctxGloss1: '“Every citizen should defend their lawful …” → rights',
    ctxGloss2: '“For his dream, he gave it …” → all his strength',
    ctxGloss3: '“This department’s …” → power',
    ctxFine: 'Model zhen-feather-1222 · runs on the CPU · offline',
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
    featHint: 'Hover over a card (tap on a phone) to see it at work',
    newTag: 'New in 1.9',
    f0t: 'Traditional Chinese',
    f0d: 'A native Traditional dictionary; type it with pinyin, Zhuyin, Jyutping, Cangjie, Quick or Array. Tap Shift: Chinese → English → Traditional.',
    f1t: 'Pinyin · Shuangpin · Shape codes',
    f1d: 'Six shuangpin layouts; Wubi, or import tables such as Huma and Xiaohe Yinxing; Ctrl+Space switches.',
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
    f9t: 'Profile page',
    f9d: 'A year of typing as a heat map, and how often each model got your word right. Only daily counts, kept on your computer.',
    f8t: 'Offline, nothing uploaded',
    f8d: 'Models run on your computer; the experience program is off by default and stays on your computer.',
    modEyebrow: 'Models',
    modTitle: 'Our own models, open weights',
    modSub: 'Word choice, next words and offline translation are trained by Zhiyi; the weights are on Hugging Face ' +
      'under Apache-2.0.',
    modInUse: 'In the IME', modShips: 'Ships with Windows 1.9.4',
    modFeatDesc: 'Chinese–English word choice, next words and sentence composition. It ranks candidates by the ' +
      'text before the caret, on the CPU, offline.',
    modView: 'View on Hugging Face',
    mMini: 'A smaller Chinese–English model', mFlash: 'Multilingual word choice',
    mPumpkin: 'Multilingual word choice, the larger size', mTrans: 'Offline translation for learning mode',
    mUni: 'The 0.5B model of the advanced model, fine-tuned from Qwen2.5-0.5B',
    modAll: 'All models →',
    skEyebrow: 'Skins',
    skTitle: 'A Christmas skin and two milestones',
    skSub: 'Download the zip, then in Settings › Skins choose Import… and Use.',
    sk3t: 'Snowy Christmas', sk3v: 'Christmas', sk3Alt: 'The candidate window in the Snowy Christmas skin',
    sk3d: 'A snow-capped green board with snowflakes, a gold-edged red ribbon for the highlight, and a lit Christmas tree beside it.',
    sk3Meta: 'zip · 94 KB · needs 1.8.0 or later',
    sk1t: 'Prism', sk1Alt: 'The candidate window in the Prism skin',
    sk1d: 'Dark glass with an iridescent rim and a blue-to-violet highlight; beside the box, a prism splits white light into a rainbow.',
    sk2t: 'Ink and Glass', sk2Alt: 'The candidate window in the Ink and Glass skin',
    sk2d: 'Rice paper and a kai typeface, a cinnabar brush stroke for the highlight, an ink wash behind the box and a red seal beside it.',
    skDownload: 'Download skin',
    sk1Meta: 'zip · 36 KB · needs 1.8.0 or later', sk2Meta: 'zip · 57 KB · needs 1.8.0 or later',
    aiEyebrow: 'Skins · fan series',
    aiTitle: 'Fourteen AI-girl skins',
    aiSub: 'Pick a face, download the zip and use “Import…” in Settings › Skins. Unofficial fan art, not affiliated with these companies.',
    aiPick: 'Choose a skin', navAi: 'AI-girl skins', skAi: 'AI-girl series ↓',
    aiFine: 'Art drawn with GPT; the first ten after <a href="https://github.com/lokicorvus/crosspet">CrossPet</a> (lokicorvus) art, while Yuanbao, Wenxin, Llama and Mistral are original characters. Released under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>; credits are in each zip.',
    skAll: 'All skins →', skMake: 'Make your own skin →',
    dlTitle: 'Try it now',
    dlSub: 'The buttons download the installer directly. If GitHub is slow or blocked, the ModelScope mirror has ' +
      'the same files.',
    dlWinMeta: '1.9.4 · Windows 10 / 11 · 64-bit · about 196 MB',
    dlMacMeta: '1.9.2 · macOS 14 or later · Apple silicon · about 262 MB',
    macPause: 'Mac updates paused until Jan 1, 2027: GitHub build machine issues.',
    dlGithub: 'Download from GitHub', dlMirror: 'Mirror (ModelScope)',
    dlReleases: 'All releases and notes', dlOffline: 'Offline packages (ModelScope)',
    qqLabel: 'QQ group (in Chinese): ', qqCopy: 'Copy number', qqHint: 'Scan with QQ, or search for the number',
    qqOpen: 'Open the QQ group link',
    footLicense: 'Zhiyi IME · code GPL-3.0 · model weights Apache-2.0',
    footThanks: 'Built on <a href="https://github.com/deanxyuan/cxx-ime">CxxIME</a>',
    thEyebrow: 'Thanks',
    thTitle: 'Standing on the shoulders of these projects and friends',
    thSub: 'Zhiyi started from CxxIME, and its dictionaries, models and training text all come from the open-source ' +
      'projects below. Full license notices are in the repository’s ' +
      '<a href="https://github.com/dd1000001000/zhiyi_ime/blob/main/NOTICE">NOTICE</a> and ' +
      '<a href="https://github.com/dd1000001000/zhiyi_ime/blob/main/THIRD_PARTY_NOTICES.txt">THIRD_PARTY_NOTICES</a>.',
    thA: 'The IME itself',
    thA1: 'IME framework, pinyin engine, candidate window and settings', thA2: 'Pinyin dictionary and English word list',
    thA3: 'Base and tools for the word n-gram', thA4: 'Strokes, parts and readings for U mode',
    thA5: 'English word frequencies',
    thB: 'Models and runtimes',
    thB1: 'Architecture, encoder and teacher of the context model',
    thB3: 'Teacher of the word-choice models; base of the advanced model', thB4: 'Base of the offline translator',
    thB5: 'The first translator and the distillation teacher', thB6: 'Runtimes for the models and offline translation',
    thB8: 'Voice input',
    thC: 'Training text',
    thCNote: 'What each dataset is used for, and its license, is in the README’s acknowledgements.',
    thLast: 'And thanks to everyone who filed an issue, sent feedback or helped test.',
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
    closePop();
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
  // ---------- copy the group number ----------
  function copyOldWay(text) {  // for browsers inside other apps, which often block navigator.clipboard
    var box = document.createElement('textarea');
    box.value = text;
    box.readOnly = true;
    box.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(box);
    box.select();
    var ok = document.execCommand('copy');
    box.remove();
    if (!ok) throw new Error('copy failed');
  }
  function copyText(text) {
    var first = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
    return first.catch(function () { copyOldWay(text); });
  }

  document.querySelectorAll('.copy').forEach(function (b) {
    var timer;
    function say(zh, en) {
      var isEn = document.documentElement.lang === 'en';
      b.textContent = isEn ? en : zh;
      clearTimeout(timer);
      timer = setTimeout(function () {
        b.innerHTML = document.documentElement.lang === 'en' ? EN.qqCopy : ZH.qqCopy;
      }, 1800);
    }
    b.addEventListener('click', function () {
      copyText(b.dataset.copy).then(
        function () { say('已复制', 'Copied'); },
        function () { say('没复制成，请手动选中', 'Copy failed, select it'); });
    });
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
  // Every step is the real first page of laya_smoke --keys (as the IME pages it) on 1.9.4 with its model (zhen-feather-1222), context "。" / the first sentence, top 4.

  var PHRASES = [
    { punct: '，', steps: [["j",["就","级","集","家"]],["ji",["既","级","集","几"]],["jin",["今","进","金","紧"]],["jint",["今天","津贴","尽头","紧贴"]],["jinti",["今天","浸提","近体","津贴"]],["jintia",["今天","金条","禁条","今天是"]],["jintian",["今天","今天是","今天在","今天晚上"]],["jintiant",["今天天","今天听","进天堂","今天天气"]],["jintianti",["今天天气好","今天听","今天天气","今天体检"]],["jintiantia",["今天天气","今天提啊","今天天气好","今天"]],["jintiantian",["今天天","今天提案","进天天","金天天"]],["jintiantianq",["今天天气","今天天气好","今天天气不好","今天天桥"]],["jintiantianqi",["今天天气","今天天气好","今天天气不好","今天天气不错"]],["jintiantianqiz",["今天天气真","今天天气在","今天天气","今天"]],["jintiantianqizh",["今天天气真","今天天气这","今天天气","今天"]],["jintiantianqizhe",["今天天气这","今天天气","今天","浸提"]],["jintiantianqizhen",["今天天气真","今天天气阵","今天天气","今天"]],["jintiantianqizhenb",["今天天气真棒","今天天气真","今天天气","今天"]],["jintiantianqizhenbu",["今天天气真不","今天天气针布","今天天气","今天"]],["jintiantianqizhenbuc",["今天天气真不错","今天天气真不","今天天气","今天"]],["jintiantianqizhenbucu",["今天天气真不错","今天天气真不粗","今天天气","今天"]],["jintiantianqizhenbucuo",["今天天气真不错","今天天气","今天","浸提"]]] },
    { punct: '！', steps: [["w",["我","为","无","问"]],["wo",["我","握","窝","卧"]],["wom",["我们","我没","我吗","我买"]],["wome",["我们","我么","我没","我盟"]],["women",["我们","women","我盟","我们将"]],["womenq",["我们去","我们却","我们请","我们寝室"]],["womenqu",["我们去","我们却","我们确信","我们去吗"]],["womenquc",["我们去吃","我们取出","我们去","我们"]],["womenquch",["我们去吃","我们取出","我们去","我们"]],["womenquchi",["我们去吃","我们龋齿","我们去","我们"]],["womenquchif",["我们去吃饭","我们去吃","我们去","我们"]],["womenquchifa",["我们去吃饭","我们去吃法","我们去","我们"]],["womenquchifan",["我们去吃饭","我们去","我们","我"]],["womenquchifanb",["我们去吃饭吧","我们去吃饭","我们去","我们"]],["womenquchifanba",["我们去吃饭吧","我们去","我们","我"]]] }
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

  /* ---------- feature bubbles ---------- */
  // Hovering a feature card (tapping it on a phone, or focusing it) opens a bubble showing the feature at work.
  // The candidates are real laya_smoke output, rechecked on the 1.9.4 engine and model (2026-12-26); the date is today's, in the IME's formats.

  function win(code, words, o) {
    o = o || {};
    var rows = words.map(function (w, i) {
      var cls = i === 0 ? (o.star ? ' rec' : ' sel') : '';
      return '<div class="cand-row' + cls + '"><span class="n">' + (o.letters ? 'abcdefg'[i] : i + 1) + '.</span>' +
        escapeHtml(w) + (i === 0 && o.star ? STAR : '') + '</div>';
    });
    return '<div class="cand' + (o.skin ? ' skin-' + o.skin : '') + '" data-code="' + escapeHtml(code) + '">' +
      '<div class="cand-code"></div>' + rows.join('') + '</div>';
  }
  function col(label, inner) { return '<div class="pop-col"><p class="pop-label">' + label + '</p>' + inner + '</div>'; }
  function cap(html) { return '<p class="pop-cap">' + html + '</p>'; }
  function note(html) { return '<p class="pop-note">' + html + '</p>'; }
  function today() {
    var d = new Date(), y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
    var mm = (m < 10 ? '0' : '') + m, dd = (day < 10 ? '0' : '') + day;
    return [y + '年' + m + '月' + day + '日', y + '-' + mm + '-' + dd, y + '/' + mm + '/' + dd];
  }

  // One per feature card, in page order; en says which language to write in.
  var DEMOS = [
    function (en) {  // Traditional Chinese (laya_smoke --hant on 1.9.4's data)
      var langs = en ? ['Chinese', 'English', 'Traditional'] : ['中', '英', '繁'];
      return '<div class="mini-chips cycle">' + langs.map(function (l, i) {
          return '<span' + (i === 2 ? ' class="on"' : '') + '>' + l + '</span>';
        }).join('<i aria-hidden="true">→</i>') + '</div>' +
        cap(en ? 'Tap Shift to cycle through the languages you ticked. Two of the Traditional input methods:'
               : '轻按 Shift 在勾选的语言之间轮换。繁體的两种打法：') +
        '<div class="pop-row">' +
        col(en ? 'Zhuyin: initials only' : '注音：只打声母', win('ㄐㄊ', ['今天', '集團', '家庭', '交通'], { star: true })) +
        col(en ? 'Jyutping: no tones' : '粵拼：不打声调', win('gamjat', ['今日', '金日', '錦一', '今日份'], { star: true })) +
        '</div>' +
        note(en ? 'Also Cangjie, Quick, Array 30 and Wubi 86 (Traditional). Glyphs follow Taiwan, Hong Kong or a common standard.'
                : '还有倉頡、速成、行列 30、五笔 86（繁體）。字形可选台灣、香港、通用。');
    },
    function (en) {  // shuangpin
      return cap(en ? 'Xiaohe shuangpin: <b>jb tm tm qi</b> is jin tian tian qi, two keys per syllable.'
                    : '小鹤双拼：<b>jb tm tm qi</b> 就是 jin tian tian qi，一个字两个键。') +
        win('jbtmtmqi', ['今天天气', '今天天气好', '今天天气不好', '今天天气不错'], { star: true }) +
        note(en ? 'Every layout shares one dictionary and learning history.' : '各种方案共用一份词库和学习记录。');
    },
    function (en) {  // fuzzy pinyin by region
      var regions = en ? ['Sichuan', 'Hunan–Hubei', 'Jiangnan', 'Fujian–Taiwan', 'Guangdong']
                       : ['川渝', '两湖', '江浙沪', '闽台', '广东'];
      return '<div class="mini-chips">' + regions.map(function (r, i) {
          return '<span' + (i === 0 ? ' class="on"' : '') + '>' + r + '</span>';
        }).join('') + '</div>' +
        cap(en ? 'In a Sichuan accent n and l sound alike, so <b>liunai</b> still gives 牛奶 (milk).'
               : '川渝口音 n、l 不分：打 <b>liunai</b> 也能出「牛奶」。') +
        '<div class="pop-row">' +
        col(en ? 'Fuzzy pinyin off' : '不开模糊音', win('liunai', ['刘奈', '流奶', '流奈'], { star: true })) +
        col(en ? 'Sichuan preset' : '选了「川渝」', win('liunai', ['牛奶', '流来', '牛奶杯'], { star: true })) +
        '</div>';
    },
    function (en) {  // Chinese and English mixed
      return cap(en ? 'Still in Chinese mode, type <b>beautiful</b>: no switching to English.'
                    : '不用切英文，中文模式下直接打 <b>beautiful</b>。') +
        '<div class="pop-row">' +
        col(en ? 'An English word' : '英文单词', win('beautiful', ['beautiful'])) +
        col(en ? 'Reads both ways? You get both' : '拼音英文都说得通，两个都给', win('fuji', ['腹肌', 'Fuji', '福建'], { star: true })) +
        '</div>';
    },
    function (en) {  // skins
      var w = ['今天', '今天是', '今天在'];
      return cap(en ? 'Light and dark come built in. Make your own: colors, spacing, a background picture.'
                    : '自带浅色、深色两套；也能自己做：颜色、间距、背景图都能换。') +
        '<div class="pop-row">' +
        col(en ? 'Light' : '浅色', win('jintian', w, { star: true })) +
        col(en ? 'Dark' : '深色', win('jintian', w, { star: true, skin: 'dark' })) +
        col(en ? 'Your own (sample)' : '自己做的（示意）', win('jintian', w, { star: true, skin: 'own' })) +
        '</div>';
    },
    function (en) {  // quick phrases
      return cap(en ? 'Type <b>riqi</b> (date) for today’s date; <b>shijian</b> (time) gives the time.'
                    : '打 <b>riqi</b> 出今天的日期，打 <b>shijian</b> 出现在的时间。') +
        win('riqi', ['日期'].concat(today()), { star: true }) +
        note(en ? 'Your own phrases work the same way, e.g. <b>dh</b> → your phone number (added in Settings).'
                : '自己加的短语也一样，比如 <b>dh</b> → 你的手机号（在设置里添加）。');
    },
    function (en) {  // U mode, V mode
      return cap(en ? 'Start with <b>v</b> to turn numbers into Chinese; start with <b>u</b> to type a character by its strokes.'
                    : '<b>v</b> 开头把数字变成中文，<b>u</b> 开头按笔画打不认识的字。') +
        '<div class="pop-row">' +
        col(en ? 'V mode: pick with a b c' : 'V 模式：用 a b c 选', win('v123', ['一百二十三', '壹佰贰拾叁', '一二三', '壹贰叁'], { letters: true })) +
        col(en ? 'U mode: strokes' : 'U 模式：笔画', win('uspnp', ['少', '省', '雀', '劣'])) +
        '</div>' +
        note(en ? 'Strokes: h horizontal · s vertical · p left-falling · n dot · z turning'
                : '笔画：h 横 · s 竖 · p 撇 · n 点 · z 折');
    },
    function (en) {  // learning
      return cap(en ? 'Words you pick move up. Press Backspace right after committing to undo that lesson.'
                    : '你常选的词会排到前面。刚上屏就按退格，可以撤销这次学习。') +
        '<div class="pop-row">' +
        col(en ? 'At first' : '一开始', win('shiyan', ['实验', '试验', '饰演'])) +
        col(en ? 'After picking 试验 twice' : '选过两次「试验」', win('shiyan', ['试验', '实验', '饰演'], { star: true })) +
        '</div>';
    },
    function (en) {  // profile page: a sketch, not anyone's data
      var cells = '';
      for (var i = 0; i < 26 * 7; i++) {
        var v = (Math.sin(i * 12.9898) * 43758.5453) % 1;
        v = v < 0 ? -v : v;
        var level = i % 7 === 0 ? 0 : (v < 0.2 ? 0 : v < 0.45 ? 1 : v < 0.7 ? 2 : v < 0.9 ? 3 : 4);
        cells += '<span class="l' + level + '"></span>';
      }
      var tiles = en ? [['Characters typed', 'per day, week, all time'], ['Model helped', 'it put your word first'],
                        ['Longest streak', 'days in a row']]
                     : [['打字数', '每天、每周、累计'], ['模型帮到', '它把你要的词提到第一'], ['最长连续', '连着打字的天数']];
      return cap(en ? 'Settings › Profile: a heat map of your typing, and a card for every model you use.'
                    : '设置里的“个人主页”：打字热力图，每个用过的模型一张卡片。') +
        '<div class="heat" aria-hidden="true">' + cells + '</div>' +
        '<div class="stat-tiles">' + tiles.map(function (t) {
          return '<div><b>' + t[0] + '</b><span>' + t[1] + '</span></div>';
        }).join('') + '</div>' +
        note(en ? 'Sketch, not real data. Only daily counts are kept, on your computer: never what you typed, never uploaded.'
                : '示意图，不是真实数据。只按天记数字，存在本机；不记打了什么字，不上传。');
    },
    function (en) {  // offline
      var items = en ? ['Word choice, next words and translation run on your computer',
                        'Your learning history is stored only on your computer',
                        'The experience program is off by default; its records stay on your computer']
                     : ['选词、联想、翻译都在本机计算', '学习记录只存在你的电脑上', '体验改进计划默认关闭，记录只在本机'];
      return cap(en ? 'What you type stays on your computer.' : '你打的字不离开你的电脑。') +
        '<ul class="pop-list">' + items.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>';
    }
  ];

  var cards = Array.prototype.slice.call(document.querySelectorAll('.feat'));
  var pop = document.createElement('div');
  pop.className = 'pop';
  pop.id = 'feat-pop';
  pop.setAttribute('role', 'tooltip');
  pop.innerHTML = '<div class="pop-body"></div><span class="pop-tail" aria-hidden="true"></span>';
  document.body.appendChild(pop);
  var popBody = pop.firstChild;
  var openCard = null;
  var showTimer = 0, hideTimer = 0, typeTimer = 0;
  var lastPointer = 'mouse';

  function place(card) {
    var r = card.getBoundingClientRect();
    var bar = document.querySelector('.topbar').getBoundingClientRect();
    var w = pop.offsetWidth, h = pop.offsetHeight, gap = 14;
    var above = r.top - bar.bottom - 8, below = window.innerHeight - r.bottom - 8;
    var down = above < h + gap && below > above;
    var left = Math.max(12, Math.min(window.innerWidth - w - 12, r.left + r.width / 2 - w / 2));
    var tail = Math.max(24, Math.min(w - 24, r.left + r.width / 2 - left));
    pop.classList.toggle('below', down);
    pop.style.left = left + 'px';
    // When neither side has room, keep the whole bubble in the window (it may then overlap the card's edge).
    var top = down ? r.bottom + gap : r.top - gap - h;
    top = Math.max(bar.bottom + 8, Math.min(window.innerHeight - h - 8, top));
    pop.style.top = top + 'px';
    pop.style.setProperty('--tail-x', tail + 'px');
  }

  // Types each window's code a letter at a time, then shows its candidates; one window after another.
  function play() {
    var wins = Array.prototype.slice.call(popBody.querySelectorAll('.cand[data-code]'));
    if (reduceMotion.matches) {
      wins.forEach(function (w) { w.firstChild.textContent = w.dataset.code; w.classList.add('done'); });
      return;
    }
    var wi = 0, ci = 0;
    function step() {
      var w = wins[wi];
      if (!w) return;
      var code = w.dataset.code;
      w.classList.add('typing');
      ci += 1;
      w.firstChild.textContent = code.slice(0, ci);
      if (ci < code.length) { typeTimer = setTimeout(step, 75); return; }
      w.classList.remove('typing');
      w.classList.add('done');
      wi += 1; ci = 0;
      typeTimer = setTimeout(step, 380);
    }
    typeTimer = setTimeout(step, 160);
  }

  function open(card) {
    clearTimeout(hideTimer);
    if (openCard === card) return;
    closePop();
    openCard = card;
    popBody.innerHTML = DEMOS[cards.indexOf(card)](document.documentElement.lang === 'en');
    place(card);
    card.classList.add('popped');
    card.setAttribute('aria-describedby', 'feat-pop');
    pop.classList.add('on');
    play();
  }
  function closePop() {
    if (!pop) return;  // setLanguage runs before the bubble exists
    clearTimeout(showTimer);
    clearTimeout(typeTimer);
    pop.classList.remove('on');
    if (openCard) {
      openCard.classList.remove('popped');
      openCard.removeAttribute('aria-describedby');
    }
    openCard = null;
  }

  cards.forEach(function (card) {
    card.tabIndex = 0;
    card.addEventListener('pointerdown', function (e) { lastPointer = e.pointerType; });
    card.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(hideTimer);
      clearTimeout(showTimer);
      showTimer = setTimeout(function () { open(card); }, openCard ? 0 : 120);
    });
    card.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(showTimer);
      hideTimer = setTimeout(closePop, 140);
    });
    card.addEventListener('click', function () {  // a tap on a phone or tablet
      if (lastPointer === 'mouse') return;
      if (openCard === card) closePop(); else open(card);
    });
    // Keyboard focus only: a tap also focuses the card, and its click toggles the bubble.
    card.addEventListener('focus', function () { if (card.matches(':focus-visible')) open(card); });
    card.addEventListener('blur', function () { if (openCard === card && !card.matches(':hover')) closePop(); });
  });
  document.addEventListener('pointerdown', function (e) {
    if (openCard && !openCard.contains(e.target)) closePop();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePop(); });
  window.addEventListener('scroll', closePop, { passive: true });
  window.addEventListener('resize', closePop);

  // ---------- the AI-girl skin gallery ----------
  // key: Chinese name, English name, credit, zip size in KB, English and Chinese button labels
  var AI = {
    claude: ['Claude 娘', 'Claude-chan', 'c', 188, 'Claude', 'Claude'],
    deepseek: ['大肥鱼（DeepSeek 娘）', 'DeepSeek-chan', 'd', 175, 'DeepSeek', '大肥鱼'],
    gpt: ['GPT 娘', 'GPT-chan', 'z', 204, 'GPT', 'GPT'],
    gemini: ['Gemini 娘', 'Gemini-chan', 'c', 184, 'Gemini', 'Gemini'],
    grok: ['Grok 娘', 'Grok-chan', 'z', 217, 'Grok', 'Grok'],
    kimi: ['Kimi 娘', 'Kimi-chan', 'z', 176, 'Kimi', 'Kimi'],
    qwen: ['千问娘', 'Qwen-chan', 'z', 201, 'Qwen', '千问'],
    glm: ['GLM 娘', 'GLM-chan', 'z', 187, 'GLM', 'GLM'],
    doubao: ['豆包娘', 'Doubao-chan', 'z', 174, 'Doubao', '豆包'],
    minimax: ['MiniMax 娘', 'MiniMax-chan', 'm', 146, 'MiniMax', 'MiniMax'],
    yuanbao: ['元宝娘', 'Yuanbao-chan', 'o', 163, 'Yuanbao', '元宝'],
    wenxin: ['文心娘', 'Wenxin-chan', 'o', 161, 'Wenxin', '文心'],
    llama: ['Llama 娘', 'Llama-chan', 'o', 155, 'Llama', 'Llama'],
    mistral: ['Mistral 娘', 'Mistral-chan', 'o', 155, 'Mistral', 'Mistral'],
  };
  var AI_CREDIT = {
    c: ['社区流行设定 · 参照 CrossPet 立绘重画', 'Community design · redrawn from CrossPet art'],
    d: ['原型「溟月」上善无形 · 大肥鱼 ZipZipPipe · 参照 CrossPet 立绘重画', 'Original “Mingyue” by 上善无形, maid whale by ZipZipPipe · redrawn from CrossPet art'],
    z: ['角色设定 ZipZipPipe · 参照 CrossPet 立绘重画', 'Design by ZipZipPipe · redrawn from CrossPet art'],
    m: ['设定稿 ZipZipPipe，Q 版造型 CrossPet · 参照重画', 'Design sheet by ZipZipPipe, chibi form by CrossPet · redrawn'],
    o: ['原创角色 · GPT 绘制', 'Original character · drawn with GPT']
  };
  var aiPicked = 'claude';
  function showSkin() {
    var en = document.documentElement.lang === 'en', s = AI[aiPicked], name = s[en ? 1 : 0];
    var img = document.getElementById('aiImg');
    img.src = 'img/skins/ai/' + aiPicked + '.webp';
    img.alt = name;
    document.getElementById('aiName').textContent = name;
    document.getElementById('aiCredit').textContent = AI_CREDIT[s[2]][en ? 1 : 0];
    document.getElementById('aiSize').textContent = 'zip · ' + s[3] + ' KB';
    document.getElementById('aiGet').href = 'https://github.com/dd1000001000/dd1000001000.github.io/releases/download/skins/zhiyi-ai-' + aiPicked + '.zip';
    document.querySelectorAll('.ai-pick button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.skin === aiPicked));
      b.lastElementChild.textContent = AI[b.dataset.skin][en ? 4 : 5];
    });
  }
  document.querySelectorAll('.ai-pick button').forEach(function (b) {
    b.addEventListener('click', function () { aiPicked = b.dataset.skin; showSkin(); });
  });
  showSkin();
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', showSkin);
  });
})();
