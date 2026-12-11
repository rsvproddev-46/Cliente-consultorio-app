/* Capa de publicación: NO es parte del artefacto original.
   La añade herramientas/publicar.py en cada iteración.
   1) Muestra en el menú lateral la versión y la fecha/hora de publicación.
   2) Registra el service worker para instalar la app (PWA) y usarla sin conexión. */
(function () {
  var P = window.__PUB || {};
  var css = document.createElement('style');
  css.textContent =
    '.pub-ver{font-size:11.5px;line-height:1.35;color:var(--a300,#A0BED9);padding:6px 8px 2px;letter-spacing:.02em}' +
    '.pub-ver b{color:#fff;font-weight:600}' +
    '.pub-ver .pv-c{display:none}' +
    '.app.mini .pub-ver .pv-l{display:none}.app.mini .pub-ver .pv-c{display:block;text-align:center}' +
    '@media (max-width:900px){.app.mini .pub-ver .pv-l{display:block}.app.mini .pub-ver .pv-c{display:none}}';
  document.head.appendChild(css);

  function label() {
    var foot = document.querySelector('aside.side .foot');
    if (!foot || foot.querySelector('.pub-ver')) return;
    var d = document.createElement('div');
    d.className = 'pub-ver';
    d.title = 'Versión ' + P.version + ' del prototipo · publicada ' + P.fecha + ' (hora Colombia)';
    d.innerHTML = '<div class="pv-l"><b>Versión ' + P.version + '</b><br>Publicada ' + P.fecha + '</div>' +
                  '<div class="pv-c"><b>v' + P.version + '</b></div>';
    foot.appendChild(d);
  }
  if (P.version) {
    new MutationObserver(label).observe(document.documentElement, { childList: true, subtree: true });
    document.addEventListener('DOMContentLoaded', label);
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
