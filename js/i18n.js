(function () {
  function applyLang(lang) {
    var root = document.documentElement;
    if (lang === 'vi') {
      root.classList.add('lang-vi');
      root.setAttribute('lang', 'vi');
    } else {
      root.classList.remove('lang-vi');
      root.setAttribute('lang', 'en');
    }
    var buttons = document.querySelectorAll('[data-set-lang]');
    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === lang ? 'true' : 'false');
    });
    try {
      window.localStorage.setItem('chanthe_lang', lang);
    } catch (_) {}
  }

  var saved = null;
  try {
    saved = window.localStorage.getItem('chanthe_lang');
  } catch (_) {}
  if (saved === 'vi') {
    applyLang('vi');
  } else if (saved === 'en') {
    applyLang('en');
  }

  document.addEventListener('click', function (e) {
    var target = e.target.closest && e.target.closest('[data-set-lang]');
    if (!target) return;
    applyLang(target.getAttribute('data-set-lang') === 'vi' ? 'vi' : 'en');
  });
})();
