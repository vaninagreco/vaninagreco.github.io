// Sizes embedded prototypes to their content. Each prototype posts { protoHeight } to its parent.
(function () {
  var frames = document.querySelectorAll('iframe[data-autoheight]');
  if (!frames.length) return;
  window.addEventListener('message', function (e) {
    if (e.origin !== window.location.origin || !e.data || typeof e.data.protoHeight !== 'number') return;
    for (var i = 0; i < frames.length; i++) {
      if (frames[i].contentWindow === e.source) {
        frames[i].style.height = Math.ceil(e.data.protoHeight) + 'px';
      }
    }
  });
})();
