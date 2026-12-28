#!/usr/bin/env node
/* exportar_preguntas.js — genera el banco único de preguntas del curso.
   Fuente de verdad: assets/js/quiz-data/sesionN.js (los mismos que usa el sitio).
   Salidas en banco-preguntas/: banco_preguntas.json, .csv (UTF-8 con BOM), .gift (Moodle).
   Uso (raíz del repo):  node tools/exportar_preguntas.js     (Node >= 16, sin dependencias) */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.resolve(__dirname, '..');
const leer = (r) => fs.readFileSync(path.join(raiz, r), 'utf8');
const salida = path.join(raiz, 'banco-preguntas');
fs.mkdirSync(salida, { recursive: true });

const ctxCurso = { window: {} };
vm.runInNewContext(leer('assets/js/sessions-data.js'), ctxCurso);
const CURSO = ctxCurso.window.COURSE;

const preguntas = [];
for (const ses of CURSO.sessions) {
  const archivo = `assets/js/quiz-data/sesion${ses.n}.js`;
  if (!fs.existsSync(path.join(raiz, archivo))) { console.error(`AVISO: falta ${archivo}`); continue; }
  const ctx = { window: {} };
  vm.runInNewContext(leer(archivo), ctx);
  const pool = ctx.window.questionsPool;
  if (!Array.isArray(pool)) throw new Error(`${archivo}: no define window.questionsPool`);
  pool.forEach((q, i) => {
    if (!Array.isArray(q.options) || !(q.correct >= 0 && q.correct < q.options.length))
      throw new Error(`${archivo}, pregunta ${i + 1}: "correct" inválido`);
    preguntas.push({
      id: `S${String(ses.n).padStart(2, '0')}-P${String(i + 1).padStart(2, '0')}`,
      sesion: ses.n, unidad: ses.unit, sesion_titulo: ses.title,
      enunciado: q.q, opciones: q.options, indice_correcta: q.correct, explicacion: q.explanation,
    });
  });
}

const meta = {
  titulo: 'Banco de preguntas — Ecuaciones Diferenciales',
  descripcion: 'Opción múltiple (4 opciones, una correcta) con explicación. Fórmulas en LaTeX: $...$ en línea y $$...$$ en bloque.',
  total_preguntas: preguntas.length,
  licencia: 'CC-BY-4.0',
  generado_por: 'tools/exportar_preguntas.js',
};
fs.writeFileSync(path.join(salida, 'banco_preguntas.json'),
  JSON.stringify({ metadatos: meta, preguntas }, null, 2) + '\n', 'utf8');

const celda = (v) => `"${String(v).replace(/"/g, '""')}"`;
const filas = [['id', 'sesion', 'unidad', 'titulo_sesion', 'enunciado', 'opcion_correcta',
  'distractor_1', 'distractor_2', 'distractor_3', 'explicacion']];
for (const p of preguntas) {
  const otras = p.opciones.filter((_, i) => i !== p.indice_correcta);
  filas.push([p.id, p.sesion, p.unidad, p.sesion_titulo, p.enunciado,
    p.opciones[p.indice_correcta], otras[0], otras[1], otras[2], p.explicacion]);
}
fs.writeFileSync(path.join(salida, 'banco_preguntas.csv'),
  '\ufeff' + filas.map((f) => f.map(celda).join(',')).join('\r\n') + '\r\n', 'utf8');

// GIFT: MathJax de Moodle usa \( \) y \[ \]; en GIFT se escapan \ { } = # ~ :
const mathMoodle = (t) => t
  .replace(/\$\$([\s\S]+?)\$\$/g, '\\[$1\\]')
  .replace(/\$([^$]+?)\$/g, '\\($1\\)');
const esc = (t) => t.replace(/\\/g, '\\\\').replace(/([{}=#~:])/g, '\\$1').replace(/\n/g, ' ');
const unesc = (t) => t.replace(/\\([{}=#~:\\])/g, '$1');
const gift = ['// Banco de preguntas — Ecuaciones Diferenciales (GIFT / Moodle).',
  '// Generado con tools/exportar_preguntas.js. No editar a mano: regenerar.\n'];
let sesionActual = null;
for (const p of preguntas) {
  if (p.sesion !== sesionActual) {
    sesionActual = p.sesion;
    gift.push(`$CATEGORY: Ecuaciones Diferenciales/Unidad ${p.unidad}/Sesión ${String(p.sesion).padStart(2, '0')}\n`);
  }
  gift.push(`::${p.id}:: [html]${esc(mathMoodle(p.enunciado))}{`);
  p.opciones.forEach((o, i) => gift.push(`${i === p.indice_correcta ? '=' : '~'}${esc(mathMoodle(o))}`));
  gift.push(`####${esc(mathMoodle(p.explicacion))}`);
  gift.push('}\n');
}
fs.writeFileSync(path.join(salida, 'banco_preguntas.gift'), gift.join('\n'), 'utf8');

// autocomprobación ida y vuelta
const L = fs.readFileSync(path.join(salida, 'banco_preguntas.gift'), 'utf8').split('\n');
let leidas = 0, errores = 0;
for (let i = 0; i < L.length; i++) {
  const m = L[i].match(/^::(S\d\d-P\d\d):: \[html\](.*)\{$/);
  if (!m) continue;
  const p = preguntas.find((x) => x.id === m[1]);
  const flat = (s) => mathMoodle(s).replace(/\n/g, ' ');
  if (unesc(m[2]) !== flat(p.enunciado)) { errores++; console.error('enunciado distinto', p.id); }
  let k = i + 1, ok = 0;
  for (const o of p.opciones) {
    const l = L[k++];
    if (l[0] === '=') ok++;
    if (unesc(l.slice(1)) !== flat(o)) { errores++; console.error('opción distinta', p.id); }
  }
  if (ok !== 1) { errores++; console.error('correctas != 1', p.id); }
  if (unesc(L[k].slice(4)) !== flat(p.explicacion)) { errores++; console.error('explicación distinta', p.id); }
  if (L[k + 1] !== '}') { errores++; console.error('cierre faltante', p.id); }
  leidas++;
}
const por = {};
preguntas.forEach((p) => { por[p.sesion] = (por[p.sesion] || 0) + 1; });
console.log(`Preguntas exportadas: ${preguntas.length} en ${Object.keys(por).length} sesiones`);
console.log(`Comprobación GIFT: ${leidas} leídas, ${errores} errores`);
if (errores || leidas !== preguntas.length) process.exit(1);
