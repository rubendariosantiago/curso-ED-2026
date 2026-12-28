/* Banco de preguntas — Sesión 10: Variación de parámetros y circuitos RLC */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`¿Cuál es la principal ventaja del método de variación de parámetros frente al de coeficientes indeterminados?`,
    options: [
      tex`No está restringido a un tipo específico de función forzadora $R(x)$.`,
      tex`Requiere menos pasos de integración.`,
      tex`No necesita determinar la solución homogénea $y_c$.`,
      tex`Se aplica únicamente cuando los coeficientes son variables.`
    ],
    correct: 0,
    explanation: tex`El método solo exige conocer un conjunto fundamental de la ecuación homogénea y poder calcular las integrales. Por ello funciona con $\sec x$, $\tan x$ o $1/x$. De hecho, sí necesita $y_c$ y suele requerir más integración.`
  },
  {
    q: tex`Para resolver $2y'' + 8y = \tan(x)$, ¿qué función $R(x)$ debe usarse en las fórmulas de $u_1'$ y $u_2'$?`,
    options: [
      tex`$R(x) = \tfrac{1}{2}\tan(x)$`,
      tex`$R(x) = \tan(x)$`,
      tex`$R(x) = 2\tan(x)$`,
      tex`$R(x) = \sec^2(x)$`
    ],
    correct: 0,
    explanation: tex`Hay que llevar la ecuación a su forma estándar dividiendo entre 2: $y'' + 4y = \tfrac{1}{2}\tan(x)$. Entonces $R(x)=\tfrac12\tan(x)$.`
  },
  {
    q: tex`Sean $y_1 = e^{2x}$ y $y_2 = e^{-2x}$ soluciones de $y'' - 4y = 0$. ¿Cuál es el wronskiano $W(y_1,y_2)$?`,
    options: [
      tex`$W = -4$`,
      tex`$W = 4$`,
      tex`$W = 4e^{4x}$`,
      tex`$W = -4x$`
    ],
    correct: 0,
    explanation: tex`$W = y_1y_2' - y_2y_1' = e^{2x}(-2e^{-2x}) - e^{-2x}(2e^{2x}) = -2-2 = -4$. El signo depende del orden de las funciones: si se intercambian, $W=4$.`
  },
  {
    q: tex`Para $y'' + y = \csc(x)$, ¿cuál es $u_1'$ antes de integrar?`,
    options: [
      tex`$u_1' = -1$`,
      tex`$u_1' = 1$`,
      tex`$u_1' = -\cot(x)$`,
      tex`$u_1' = \cos(x)$`
    ],
    correct: 0,
    explanation: tex`Con $y_1=\cos x$, $y_2=\sin x$ y $W=1$: $u_1' = -y_2R/W = -\sin(x)\csc(x) = -1$.`
  },
  {
    q: tex`Si $y_1 = e^{3x}$ y $y_2 = xe^{3x}$, ¿cuánto vale $W(y_1,y_2)$?`,
    options: [
      tex`$e^{6x}$`,
      tex`$3e^{6x}$`,
      tex`$xe^{6x}$`,
      tex`$0$`
    ],
    correct: 0,
    explanation: tex`$W = e^{3x}(e^{3x}+3xe^{3x}) - xe^{3x}\cdot 3e^{3x} = e^{6x}$. Para una raíz doble $r$ el wronskiano siempre es $e^{2rx}$.`
  },
  {
    q: tex`En $y'' + y = \sec(x)$ se tiene $y_1=\cos x$, $y_2=\sin x$, $W=1$. ¿Cuánto vale $u_2'$?`,
    options: [
      tex`$u_2' = 1$`,
      tex`$u_2' = -1$`,
      tex`$u_2' = \tan(x)$`,
      tex`$u_2' = \sin(x)$`
    ],
    correct: 0,
    explanation: tex`$u_2' = y_1R/W = \cos(x)\sec(x) = 1$, de modo que $u_2 = x$.`
  },
  {
    q: tex`¿Con qué propósito se impone la condición auxiliar $u_1'y_1 + u_2'y_2 = 0$?`,
    options: [
      tex`Evitar que $y_p'$ contenga $u_1'$ y $u_2'$, y así no aparezcan derivadas segundas de $u_1,u_2$ al calcular $y_p''$.`,
      tex`Garantizar que $y_1$ y $y_2$ sean linealmente independientes.`,
      tex`Hacer que el wronskiano sea igual a 1.`,
      tex`Obtener directamente la solución general.`
    ],
    correct: 0,
    explanation: tex`Es una libertad de elección: como hay dos funciones incógnita y una sola ecuación, se impone una segunda condición que simplifica $y_p'$ y deja un sistema algebraico lineal en $u_1'$ y $u_2'$.`
  },
  {
    q: tex`Para resolver $y'' + 4y = \sec(2x)$, ¿qué método es indispensable?`,
    options: [
      tex`Variación de parámetros, porque $\sec(2x)$ no es polinomio, exponencial, seno ni coseno.`,
      tex`Coeficientes indeterminados con $y_p = A\sec(2x)$.`,
      tex`Coeficientes indeterminados con $y_p = A\cos(2x)+B\sin(2x)$.`,
      tex`Ninguno: la ecuación no tiene solución.`
    ],
    correct: 0,
    explanation: tex`La familia de derivadas de $\sec(2x)$ no es finita, por lo que coeficientes indeterminados falla. Variación de parámetros sí aplica.`
  },
  {
    q: tex`Para $W(e^{-x}, e^{-2x})$, ¿cuál es el valor correcto?`,
    options: [
      tex`$-e^{-3x}$`,
      tex`$e^{-3x}$`,
      tex`$-3e^{-3x}$`,
      tex`$e^{-2x}$`
    ],
    correct: 0,
    explanation: tex`$W = e^{-x}(-2e^{-2x}) - e^{-2x}(-e^{-x}) = -2e^{-3x} + e^{-3x} = -e^{-3x}$.`
  },
  {
    q: tex`Un circuito RLC cumple $q'' + 2q' + q = f(t)$. Su respuesta transitoria (homogénea) es:`,
    options: [
      tex`Críticamente amortiguada.`,
      tex`Sobreamortiguada.`,
      tex`Subamortiguada.`,
      tex`Sin amortiguamiento.`
    ],
    correct: 0,
    explanation: tex`La ecuación característica $r^2+2r+1=(r+1)^2=0$ tiene la raíz doble $r=-1$, el caso crítico: $q_h = (C_1 + C_2 t)e^{-t}$.`
  }
];
