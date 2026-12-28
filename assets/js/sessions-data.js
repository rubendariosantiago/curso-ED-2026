/* ==========================================================
   sessions-data.js — ÚNICA fuente de verdad del índice del curso.
   Para agregar o renombrar una sesión, edita solo este archivo.
   Usado por index.html y por la navegación anterior/siguiente.
   ========================================================== */
window.COURSE = {
  title: 'Ecuaciones Diferenciales',
  subtitle: 'Curso 2026',
  units: [
    { id: 1, title: 'Unidad 1. Ecuaciones diferenciales de primer orden', desc: 'Conceptos básicos, métodos de solución y aplicaciones.' },
    { id: 2, title: 'Unidad 2. Ecuaciones diferenciales de segundo orden', desc: 'Coeficientes constantes, coeficientes indeterminados, variación de parámetros y aplicaciones.' },
    { id: 3, title: 'Unidad 3. Sistemas de ecuaciones diferenciales', desc: 'Sistemas lineales, valores y vectores propios, métodos numéricos y dinámica lagrangiana y hamiltoniana.' },
    { id: 4, title: 'Unidad 4. Transformada de Laplace', desc: 'Fundamentos, propiedades operacionales, funciones escalonadas, impulsos, convolución y aplicaciones.' }
  ],
  sessions: [
    { n: 1, unit: 1, title: 'Conceptos básicos de ED' },
    { n: 2, unit: 1, title: 'ED separables' },
    { n: 3, unit: 1, title: 'ED homogéneas' },
    { n: 4, unit: 1, title: 'ED exactas' },
    { n: 5, unit: 1, title: 'ED lineales' },
    { n: 6, unit: 1, title: 'ED de Bernoulli' },
    { n: 7, unit: 1, title: 'Aplicaciones de ED de primer orden' },
    { n: 8, unit: 2, title: 'Conceptos básicos y ED con coeficientes constantes' },
    { n: 9, unit: 2, title: 'Método de coeficientes indeterminados' },
    { n: 10, unit: 2, title: 'Método de variación de parámetros' },
    { n: 11, unit: 2, title: 'Aplicaciones de ED de segundo orden' },
    { n: 12, unit: 3, title: 'Sistemas de dos ED: conceptos básicos y sustitución sistemática para sistemas lineales' },
    { n: 13, unit: 3, title: 'Sistemas lineales de n×n y el método de valores y vectores propios' },
    { n: 14, unit: 3, title: 'Métodos numéricos (Euler, Heun, RK4) para ED' },
    { n: 15, unit: 3, title: 'Métodos numéricos (Euler, Heun, RK4) para sistemas de ED' },
    { n: 16, unit: 3, title: 'Aplicaciones en física: dinámica lagrangiana y hamiltoniana' },
    { n: 17, unit: 4, title: 'Fundamentos de la transformada de Laplace' },
    { n: 18, unit: 4, title: 'Propiedades operacionales y solución de ecuaciones diferenciales' },
    { n: 19, unit: 4, title: 'Funciones escalonadas y el segundo teorema de traslación' },
    { n: 20, unit: 4, title: 'Impulsos y convolución' },
    { n: 21, unit: 4, title: 'Funciones periódicas y sistemas de ecuaciones diferenciales' },
    { n: 22, unit: 4, title: 'Aplicaciones físicas' }
  ]
};

/* Ruta de cada sesión relativa a la raíz del sitio (se conserva el nombre actual sesionN.html) */
window.COURSE.sessionPath = function (n) { return 'sesiones/sesion' + n + '.html'; };
