/* Zenergy — new photos go first. Must load BEFORE script.js.
   A frame written as <div class="frame" data-added="2026-11-24"> is treated as a "pick"
   (pinned to the front of its gallery, so it is in the preview) and gets a NEW badge
   for NEW_DAYS days. After that it quietly joins the random mix. */
(function () {
  var NEW_DAYS = 45;
  var now = Date.now();
  document.querySelectorAll('.frame[data-added]').forEach(function (f) {
    var t = Date.parse(f.getAttribute('data-added'));
    if (isNaN(t)) return;
    var age = (now - t) / 86400000;
    if (age >= 0 && age <= NEW_DAYS) f.classList.add('pick', 'is-new');
  });
})();
