/* ==========================================================
   session-ui.js — comportamiento común de todas las sesiones
   - Navegación superior/inferior (inicio, anterior, siguiente)
   - Botón "Copiar" en los bloques de código
   Requiere: <body data-session="N"> y sessions-data.js cargado antes.
   ========================================================== */
(function () {
  'use strict';

  function buildNav(cls) {
    var C = window.COURSE;
    var n = parseInt(document.body.dataset.session, 10);
    if (!C || !n) return null;
    var prev = C.sessions.find(function (s) { return s.n === n - 1; });
    var next = C.sessions.find(function (s) { return s.n === n + 1; });
    var nav = document.createElement('nav');
    nav.className = 'session-nav ' + (cls || '');
    nav.setAttribute('aria-label', 'Navegación entre sesiones');
    var html = '';
    html += prev ? '<a href="sesion' + prev.n + '.html" rel="prev">← Sesión ' + prev.n + '</a>' : '<span class="spacer"></span>';
    html += '<a href="../index.html">Índice del curso</a>';
    html += next ? '<a href="sesion' + next.n + '.html" rel="next">Sesión ' + next.n + ' →</a>' : '<span class="spacer"></span>';
    nav.innerHTML = html;
    return nav;
  }

  function addNavigation() {
    var container = document.querySelector('.container');
    if (!container) return;
    var top = buildNav('top');
    var bottom = buildNav('bottom');
    if (top) container.insertBefore(top, container.firstChild);
    if (bottom) container.appendChild(bottom);
  }

  function addCopyButtons() {
    document.querySelectorAll('pre').forEach(function (pre) {
      if (pre.parentElement.classList.contains('code-block')) return;
      var wrap = document.createElement('div');
      wrap.className = 'code-block';
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(pre);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-copy';
      btn.textContent = 'Copiar';
      btn.addEventListener('click', function () {
        var text = pre.innerText;
        var done = function () { btn.textContent = 'Copiado'; setTimeout(function () { btn.textContent = 'Copiar'; }, 1800); };
        if (navigator.clipboard) { navigator.clipboard.writeText(text).then(done); }
        else {
          var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta);
          ta.select(); document.execCommand('copy'); document.body.removeChild(ta); done();
        }
      });
      wrap.appendChild(btn);
    });
  }

  document.addEventListener('DOMContentLoaded', function () { addNavigation(); addCopyButtons(); });
})();
