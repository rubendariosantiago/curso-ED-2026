/* ==========================================================
   quiz-engine.js — motor de autoevaluación (compartido)
   Lee window.questionsPool (definido en quiz-data/sesionN.js).
   Formato de cada pregunta:
     { q: 'enunciado con $LaTeX$',
       options: ['correcta o no', 'b', 'c', 'd'],
       correct: 0,                // índice de la opción correcta en "options"
       explanation: 'explicación pedagógica' }
   ========================================================== */
(function () {
  'use strict';

  var QUESTIONS_PER_EXAM = 5;
  var LETTERS = ['A', 'B', 'C', 'D', 'E'];
  var exam = [];

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function typeset(el) {
    /* Si MathJax aún no carga, él mismo compone toda la página al terminar de cargar. */
    if (window.MathJax && MathJax.startup && MathJax.startup.promise) {
      MathJax.startup.promise
        .then(function () { return MathJax.typesetPromise([el]); })
        .catch(function (e) { console.error('MathJax:', e); });
    }
  }

  function validatePool(pool) {
    if (!Array.isArray(pool) || pool.length === 0) { console.error('questionsPool vacío o no definido.'); return false; }
    if (pool.length < 10) console.warn('questionsPool tiene ' + pool.length + ' preguntas; el mínimo recomendado es 10.');
    pool.forEach(function (q, i) {
      if (!q.options || q.correct < 0 || q.correct >= q.options.length) console.error('Pregunta ' + (i + 1) + ': índice "correct" inválido.');
    });
    return true;
  }

  function renderQuiz() {
    var pool = window.questionsPool;
    var box = document.getElementById('quiz-questions');
    if (!box || !validatePool(pool)) return;

    exam = shuffle(pool).slice(0, Math.min(QUESTIONS_PER_EXAM, pool.length)).map(function (q) {
      var opts = q.options.map(function (text, i) { return { text: text, isCorrect: i === q.correct }; });
      return { q: q.q, explanation: q.explanation, opts: shuffle(opts) };
    });

    box.innerHTML = exam.map(function (item, qi) {
      var opts = item.opts.map(function (o, oi) {
        return '<label><input type="radio" name="q' + qi + '" value="' + oi + '">' +
               '<span class="opt-letter">' + LETTERS[oi] + ')</span><span>' + o.text + '</span></label>';
      }).join('');
      return '<div class="question" id="question-' + qi + '"><fieldset>' +
             '<legend>' + (qi + 1) + '. ' + item.q + '</legend>' +
             '<div class="options">' + opts + '</div>' +
             '<div class="feedback" id="feedback-' + qi + '" role="status"></div>' +
             '</fieldset></div>';
    }).join('');

    var score = document.getElementById('quiz-score');
    score.style.display = 'none';
    score.textContent = '';
    document.getElementById('btn-evaluate').disabled = false;
    typeset(box);
  }

  function evaluateQuiz() {
    var correctCount = 0;

    exam.forEach(function (item, qi) {
      var card = document.getElementById('question-' + qi);
      var labels = card.querySelectorAll('.options label');
      var checked = card.querySelector('input[type="radio"]:checked');
      var picked = checked ? parseInt(checked.value, 10) : -1;
      var correctIdx = item.opts.findIndex(function (o) { return o.isCorrect; });
      var fb = document.getElementById('feedback-' + qi);

      labels.forEach(function (l, i) {
        if (i === correctIdx) l.classList.add('is-correct');
        else if (i === picked) l.classList.add('is-wrong');
        l.querySelector('input').disabled = true;
      });
      card.classList.add('locked');

      if (picked === correctIdx) {
        correctCount++;
        fb.className = 'feedback correct';
        fb.innerHTML = '<strong>Correcto.</strong> ' + item.explanation;
      } else {
        fb.className = 'feedback incorrect';
        fb.innerHTML = '<strong>' + (picked === -1 ? 'Sin responder.' : 'Incorrecto.') + '</strong> La opción correcta es la ' +
                       LETTERS[correctIdx] + '). ' + item.explanation;
      }
    });

    var score = document.getElementById('quiz-score');
    score.style.display = 'block';
    score.textContent = 'Puntuación: ' + correctCount + ' de ' + exam.length + ' (' + Math.round(100 * correctCount / exam.length) + ' %)';
    document.getElementById('btn-evaluate').disabled = true;
    score.scrollIntoView({ behavior: 'smooth', block: 'center' });
    typeset(document.getElementById('quiz-questions'));
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderQuiz();
    document.getElementById('btn-evaluate').addEventListener('click', evaluateQuiz);
    document.getElementById('btn-reload').addEventListener('click', function () {
      renderQuiz();
      document.getElementById('quiz').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  window.renderQuiz = renderQuiz; /* disponible por si se necesita desde la consola */
})();
