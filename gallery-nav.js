/* Zenergy — galleries page helpers (loads after script.js)
   1. Makes links like galleries.html#night land exactly on that gallery.
      script.js shuffles each gallery and folds it down to a few photos AFTER the browser
      has already jumped to the anchor, so the page used to shift and miss the target
      (worst on phones). We jump again once the layout has settled.
   2. Jumps instantly between galleries, instead of a long smooth scroll down a very tall page.
   3. Adds a "Back to index" link to each gallery's footer. */
(function () {
  var root = document.documentElement;

  function jumpTo(id, smooth) {
    var el = id && document.getElementById(id);
    if (!el) return false;
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = smooth ? 'smooth' : 'auto';
    el.scrollIntoView({ block: 'start' });
    root.style.scrollBehavior = prev;
    return true;
  }
  function hashId() {
    try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return ''; }
  }

  // 1. Land properly when arriving with #something — unless the visitor starts scrolling themselves.
  var userMoved = false;
  ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach(function (ev) {
    window.addEventListener(ev, function () { userMoved = true; }, { passive: true, once: true });
  });
  function settle() { if (!userMoved && hashId()) jumpTo(hashId(), false); }
  if (hashId()) {
    settle();
    window.addEventListener('load', settle);
    setTimeout(settle, 300);
    setTimeout(settle, 900);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
  }

  // 2. In-page links (the jump index) move instantly and update the address bar.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (!id || !document.getElementById(id)) return;
    e.preventDefault();
    userMoved = true;
    jumpTo(id, false);
    try { history.pushState(null, '', '#' + id); } catch (err) { location.hash = id; }
  });
  window.addEventListener('hashchange', function () { jumpTo(hashId(), false); });

  // 3. "Index" link in every gallery footer.
  document.querySelectorAll('.gallery-footer').forEach(function (f) {
    var a = document.createElement('a');
    a.href = '#gallery-index';
    a.className = 'gallery-index-link focus-ring';
    a.textContent = '↑ All galleries';
    f.appendChild(a);
  });
})();
