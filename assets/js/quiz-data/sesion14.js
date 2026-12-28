/* Banco de preguntas — Sesión 14: Métodos numéricos para ED */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`¿Cuál es la fórmula del método de Euler para $y'=f(t,y)$?`,
    options: [
      tex`$y_{n+1}=y_n+h\,f(t_n,y_n)$`,
      tex`$y_{n+1}=y_n+h\,f(t_{n+1},y_{n+1})$ evaluando en el punto final.`,
      tex`$y_{n+1}=y_n+\dfrac h2\big(f(t_n,y_n)+f(t_{n+1},y_n)\big)$`,
      tex`$y_{n+1}=y_{n-1}+2h\,f(t_n,y_n)$`
    ],
    correct: 0,
    explanation: tex`Euler avanza siguiendo la recta tangente en $(t_n,y_n)$. La segunda opción es Euler implícito (hacia atrás) y la tercera es una mala versión de Heun.`
  },
  {
    q: tex`¿Cuál es el orden del error global del método de Euler?`,
    options: [
      tex`$O(h)$`,
      tex`$O(h^2)$`,
      tex`$O(h^4)$`,
      tex`$O(1)$`
    ],
    correct: 0,
    explanation: tex`Cada paso comete un error local $O(h^2)$, y al acumularse en $N\sim1/h$ pasos el error global es $O(h)$: al dividir $h$ entre $2$, el error se reduce a la mitad.`
  },
  {
    q: tex`El método de Heun (Euler mejorado) consiste en:`,
    options: [
      tex`Predecir con Euler y corregir promediando las pendientes en los extremos del intervalo.`,
      tex`Usar dos pasos de Euler con la mitad del tamaño.`,
      tex`Evaluar la pendiente solo en el punto medio del intervalo.`,
      tex`Calcular cuatro pendientes con pesos $1,2,2,1$.`
    ],
    correct: 0,
    explanation: tex`Heun: $k_1=f(t_n,y_n)$, $k_2=f(t_n+h,y_n+hk_1)$ y $y_{n+1}=y_n+\frac h2(k_1+k_2)$. La última opción describe RK4.`
  },
  {
    q: tex`Si se divide $h$ entre $2$, el error global de RK4 se divide aproximadamente entre:`,
    options: [
      tex`$16$`,
      tex`$4$`,
      tex`$2$`,
      tex`$8$`
    ],
    correct: 0,
    explanation: tex`RK4 es de orden $4$, así que $E\approx Ch^4$ y $E(h/2)\approx E(h)/2^4=E(h)/16$.`
  },
  {
    q: tex`Para $y'=t+y$, $y(0)=1$ y $h=0.1$, el primer paso de Euler da $y_1=$`,
    options: [
      tex`$1.1$`,
      tex`$1.11$`,
      tex`$1.2$`,
      tex`$1.0$`
    ],
    correct: 0,
    explanation: tex`$y_1=1+0.1\,(0+1)=1.1$. El valor $1.11$ es el resultado de Heun.`
  },
  {
    q: tex`Para $y'=-50y$, ¿qué condición sobre $h$ garantiza que Euler sea estable?`,
    options: [
      tex`$h\lt0.04$`,
      tex`$h\lt0.5$`,
      tex`$h\lt2$`,
      tex`Cualquier $h\gt0$.`
    ],
    correct: 0,
    explanation: tex`Euler da $y_{n+1}=(1-50h)y_n$; es estable si $|1-50h|\lt1$, es decir, $0\lt h\lt\frac{2}{50}=0.04$.`
  },
  {
    q: tex`¿Cuál es el orden del error local de truncamiento del método de Euler?`,
    options: [
      tex`$O(h^2)$`,
      tex`$O(h)$`,
      tex`$O(h^3)$`,
      tex`$O(h^5)$`
    ],
    correct: 0,
    explanation: tex`Al truncar el desarrollo de Taylor tras el término lineal, el término omitido es $\frac{h^2}{2}y''(\xi)$.`
  },
  {
    q: tex`En RK4, la segunda pendiente $k_2$ se calcula como:`,
    options: [
      tex`$f\!\left(t_n+\tfrac h2,\;y_n+\tfrac h2\,k_1\right)$`,
      tex`$f\!\left(t_n+h,\;y_n+h\,k_1\right)$`,
      tex`$f\!\left(t_n,\;y_n+\tfrac h2\,k_1\right)$`,
      tex`$f\!\left(t_n+\tfrac h2,\;y_n\right)$`
    ],
    correct: 0,
    explanation: tex`$k_2$ se evalúa en el punto medio del intervalo, con la pendiente $k_1$. Olvidar avanzar el tiempo ($t_n+h/2$) es un error común en ecuaciones no autónomas.`
  },
  {
    q: tex`¿Cuántas evaluaciones de $f$ requiere cada paso de RK4?`,
    options: [
      tex`$4$`,
      tex`$1$`,
      tex`$2$`,
      tex`$5$`
    ],
    correct: 0,
    explanation: tex`Una por cada pendiente $k_1,\dots,k_4$. Aun así, RK4 suele ser más eficiente que Euler: con menos pasos logra mucha más precisión.`
  },
  {
    q: tex`Para $y'=\lambda y$, el factor de amplificación del método de Heun es:`,
    options: [
      tex`$1+h\lambda+\dfrac{(h\lambda)^2}{2}$`,
      tex`$1+h\lambda$`,
      tex`$1+h\lambda+\dfrac{(h\lambda)^2}{2}+\dfrac{(h\lambda)^3}{6}$`,
      tex`$\dfrac{1}{1-h\lambda}$`
    ],
    correct: 0,
    explanation: tex`Con $k_1=\lambda y_n$ y $k_2=\lambda(1+h\lambda)y_n$ se tiene $y_{n+1}=y_n\left[1+\frac h2(\lambda+\lambda+h\lambda^2)\right]=y_n\left[1+h\lambda+\frac{(h\lambda)^2}{2}\right]$. La segunda opción es Euler y la última, Euler implícito.`
  }
];
