/* quiz-data/sesionN.js — banco de preguntas (MÍNIMO 10).
   Copia este archivo como sesionN.js. Usa String.raw para escribir LaTeX
   con una sola barra invertida (\frac, \int, ...). No uses ${...} dentro. */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`Enunciado con $y'' + y = 0$.`,
    options: [tex`Opción correcta`, tex`Distractor 1`, tex`Distractor 2`, tex`Distractor 3`],
    correct: 0,
    explanation: tex`Explicación pedagógica breve: por qué es correcta y qué error produce cada distractor.`
  }
  /* ... hasta completar mínimo 10 preguntas ... */
];
