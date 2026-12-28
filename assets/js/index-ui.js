/* index-ui.js — construye el índice del curso en index.html */
(function () {
  'use strict';
  var C = window.COURSE;
  var root = document.getElementById('units');
  if (!C || !root) return;

  C.units.forEach(function (u) {
    var sec = document.createElement('section');
    sec.className = 'unit';
    var items = C.sessions.filter(function (s) { return s.unit === u.id; })
      .map(function (s) {
        return '<li><a href="' + C.sessionPath(s.n) + '">' +
               '<span class="s-num">Sesión ' + s.n + '</span>' +
               '<span class="s-title">' + s.title + '</span></a></li>';
      }).join('');
    sec.innerHTML = '<h2>' + u.title + '</h2><p class="unit-desc">' + u.desc + '</p>' +
                    '<ul class="session-grid">' + items + '</ul>';
    root.appendChild(sec);
  });
})();
