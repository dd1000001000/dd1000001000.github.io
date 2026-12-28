// Light or dark. The page follows the system until the button is used; then the choice is remembered.
// Loaded in <head>, so a page never shows the wrong colors first.
(function () {
  var root = document.documentElement;
  var system = window.matchMedia('(prefers-color-scheme: dark)');
  var saved = null;
  try { saved = localStorage.getItem('zhiyi-theme'); } catch (e) { /* private mode */ }

  function apply() {
    var dark = saved ? saved === 'dark' : system.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    var button = document.querySelector('.theme');
    if (button) button.setAttribute('aria-pressed', String(dark));
  }

  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', function () {
    apply();
    document.querySelector('.theme').addEventListener('click', function () {
      saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('zhiyi-theme', saved); } catch (e) { /* private mode */ }
      apply();
    });
  });
})();
