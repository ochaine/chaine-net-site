(function () {
  var root = document.documentElement;
  function set(l) {
    if (l === 'en') { root.setAttribute('data-lang', 'en'); root.lang = 'en'; }
    else { root.removeAttribute('data-lang'); root.lang = 'fr'; }
    try { localStorage.setItem('chaine-lang', l); } catch (e) {}
  }
  var q = new URLSearchParams(location.search).get('lang');
  var saved = null;
  try { saved = localStorage.getItem('chaine-lang'); } catch (e) {}
  set(q || saved || 'fr');
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-set]');
    if (b) set(b.getAttribute('data-set'));
  });
  document.addEventListener('DOMContentLoaded', function () {
    var y = document.getElementById('yr');
    if (y) y.textContent = new Date().getFullYear();
  });
})();
