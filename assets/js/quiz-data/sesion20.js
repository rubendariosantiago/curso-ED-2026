/* Banco de preguntas — Sesión 20: Impulsos y convolución */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`La transformada de Laplace de la delta de Dirac $\delta(t-a)$, con $a\ge0$, es:`,
    options: [
      tex`$e^{-as}$`,
      tex`$\dfrac{e^{-as}}{s}$`,
      tex`$1$`,
      tex`$\dfrac1s$`
    ],
    correct: 0,
    explanation: tex`Por la propiedad de muestreo, $\int_0^\infty\delta(t-a)e^{-st}dt=e^{-as}$. $\frac{e^{-as}}{s}$ es la transformada del escalón $U(t-a)$, y $\delta=U'$.`
  },
  {
    q: tex`Por la propiedad de muestreo, ¿cuánto vale $\displaystyle\int_0^\infty\cos t\;\delta(t-\pi)\,dt$?`,
    options: [
      tex`$-1$`,
      tex`$1$`,
      tex`$0$`,
      tex`$\pi$`
    ],
    correct: 0,
    explanation: tex`La integral evalúa la función continua en el punto del impulso: $\cos\pi=-1$.`
  },
  {
    q: tex`En $y''+4y=\delta(t-1)$ con condiciones iniciales nulas, ¿qué ocurre en $t=1$?`,
    options: [
      tex`$y$ es continua y $y'$ salta en $1$.`,
      tex`$y$ salta en $1$ y $y'$ es continua.`,
      tex`Ambas son continuas.`,
      tex`Ambas saltan en $1$.`
    ],
    correct: 0,
    explanation: tex`Integrando la ecuación alrededor de $t=1$, $y'$ cambia en el área de la delta (dividida entre el coeficiente de $y''$), mientras que $y$, la integral de $y'$, es continua.`
  },
  {
    q: tex`La convolución de $f$ y $g$ se define como:`,
    options: [
      tex`$(f*g)(t)=\displaystyle\int_0^tf(\tau)\,g(t-\tau)\,d\tau$`,
      tex`$(f*g)(t)=f(t)\,g(t)$`,
      tex`$(f*g)(t)=\displaystyle\int_0^tf(\tau)\,g(\tau)\,d\tau$`,
      tex`$(f*g)(t)=\displaystyle\int_0^\infty f(\tau)\,g(t-\tau)\,d\tau$`
    ],
    correct: 0,
    explanation: tex`El límite superior es $t$ y el segundo factor lleva el argumento desplazado $t-\tau$. No es el producto de las funciones ni el producto punto a punto.`
  },
  {
    q: tex`La transformada de $t*e^{t}$ es:`,
    options: [
      tex`$\dfrac{1}{s^2(s-1)}$`,
      tex`$\dfrac{1}{s^2(s+1)}$`,
      tex`$\dfrac{1}{s^2}+\dfrac{1}{s-1}$`,
      tex`$\dfrac{1}{s^2}\,e^{-s}$`
    ],
    correct: 0,
    explanation: tex`$\mathcal L\{t*e^t\}=\mathcal L\{t\}\mathcal L\{e^t\}=\dfrac1{s^2}\cdot\dfrac1{s-1}$. Usar $\frac1{s+1}$ (un error frecuente) corresponde a $e^{-t}$. Se puede comprobar con $t*e^t=e^t-t-1$.`
  },
  {
    q: tex`¿Cuál es el elemento neutro de la convolución, es decir, la función $e$ tal que $f*e=f$?`,
    options: [
      tex`La delta de Dirac $\delta(t)$.`,
      tex`La función constante $1$.`,
      tex`El escalón $U(t)$.`,
      tex`La función $e^{t}$.`
    ],
    correct: 0,
    explanation: tex`Por la propiedad de muestreo, $f*\delta=\int_0^tf(\tau)\delta(t-\tau)d\tau=f(t)$. En cambio, $f*1=\int_0^tf(\tau)d\tau$ es la integral de $f$.`
  },
  {
    q: tex`La transformada inversa de $\dfrac{1}{s(s^2+1)}$, usando $\dfrac1s\cdot\dfrac1{s^2+1}$ y convolución, es:`,
    options: [
      tex`$1-\cos t$`,
      tex`$1+\cos t$`,
      tex`$\sin t$`,
      tex`$t-\sin t$`
    ],
    correct: 0,
    explanation: tex`$1*\sin t=\int_0^t\sin\tau\,d\tau=1-\cos t$. También sale por fracciones parciales: $\frac1s-\frac{s}{s^2+1}$. La opción $t-\sin t$ corresponde a $\frac{1}{s^2(s^2+1)}$.`
  },
  {
    q: tex`La respuesta al impulso (función de Green) de $y''+4y=f(t)$ con condiciones nulas es:`,
    options: [
      tex`$g(t)=\tfrac12\sin2t$`,
      tex`$g(t)=\cos2t$`,
      tex`$g(t)=\sin2t$`,
      tex`$g(t)=\tfrac14\sin2t$`
    ],
    correct: 0,
    explanation: tex`$g=\mathcal L^{-1}\{1/(s^2+4)\}=\tfrac12\sin2t$: la solución con $y(0)=0$, $y'(0^+)=1$. La solución para un forzamiento $f$ es $y=g*f$.`
  },
  {
    q: tex`La solución de la ecuación $y(t)=1+\displaystyle\int_0^ty(\tau)\,d\tau$ es:`,
    options: [
      tex`$y=e^{t}$`,
      tex`$y=1+t$`,
      tex`$y=e^{-t}$`,
      tex`$y=\cos t$`
    ],
    correct: 0,
    explanation: tex`La integral es $1*y$, de modo que $Y=\frac1s+\frac Ys$ y $Y=\frac1{s-1}$. De forma equivalente, al derivar se obtiene $y'=y$ con $y(0)=1$.`
  },
  {
    q: tex`¿Cuál de estas afirmaciones es CORRECTA?`,
    options: [
      tex`$\mathcal L\{f*g\}=F(s)\,G(s)$.`,
      tex`$\mathcal L\{f\,g\}=F(s)\,G(s)$.`,
      tex`$f*g\neq g*f$ en general.`,
      tex`$\delta(t-a)$ vale $1$ en $t=a$.`
    ],
    correct: 0,
    explanation: tex`La convolución se convierte en producto de transformadas. La convolución es conmutativa, la transformada del producto $fg$ no es $FG$, y $\delta$ no tiene valor numérico en $t=a$ (es una distribución de área $1$).`
  }
];
