/* Banco de preguntas — Sesión 8: ED de segundo orden con coeficientes constantes */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`En $ay''+by'+cy=0$, si el discriminante es $b^2-4ac=0$, la solución general tiene la forma:`,
    options: [
      tex`$y=C_1e^{rx}+C_2xe^{rx}$`,
      tex`$y=e^{\alpha x}\big(C_1\cos\beta x+C_2\sin\beta x\big)$`,
      tex`$y=C_1e^{r_1x}+C_2e^{r_2x}$ con $r_1\neq r_2$`,
      tex`$y=C_1e^{rx}+C_2e^{rx}$`
    ],
    correct: 0,
    explanation: tex`Con raíz doble $r$, la segunda solución independiente es $xe^{rx}$, ya que $W(e^{rx},xe^{rx})=e^{2rx}\neq0$. La última opción es una sola función con constante $C_1+C_2$.`
  },
  {
    q: tex`En un sistema masa-resorte $mx''+cx'+kx=0$, raíces imaginarias puras $r=\pm\beta i$ representan:`,
    options: [
      tex`Oscilación perpetua de amplitud constante, sin disipación de energía.`,
      tex`Retorno lento al equilibrio sin oscilar.`,
      tex`Una fricción tan severa que frena el movimiento.`,
      tex`Una oscilación cuya amplitud crece exponencialmente.`
    ],
    correct: 0,
    explanation: tex`Con $\alpha=0$ no hay factor exponencial: la solución es $C_1\cos\beta x+C_2\sin\beta x$ y corresponde a $c=0$ (movimiento armónico simple).`
  },
  {
    q: tex`¿Cuáles son las raíces de la ecuación característica de $y''-16y=0$?`,
    options: [
      tex`$r=4$ y $r=-4$`,
      tex`$r=\pm4i$`,
      tex`$r=16$ y $r=0$`,
      tex`$r=\pm16$`
    ],
    correct: 0,
    explanation: tex`$r^2-16=0$ da $r=\pm4$. La opción $\pm4i$ sería la de $y''+16y=0$.`
  },
  {
    q: tex`La solución general de $y''+4y'+5y=0$ es:`,
    options: [
      tex`$y=e^{-2x}\big(C_1\cos x+C_2\sin x\big)$`,
      tex`$y=e^{2x}\big(C_1\cos x+C_2\sin x\big)$`,
      tex`$y=C_1e^{-2x}+C_2e^{-5x}$`,
      tex`$y=e^{-x}\big(C_1\cos2x+C_2\sin2x\big)$`
    ],
    correct: 0,
    explanation: tex`$r^2+4r+5=0$ da $r=\dfrac{-4\pm\sqrt{16-20}}{2}=-2\pm i$, es decir $\alpha=-2$ y $\beta=1$.`
  },
  {
    q: tex`Un sistema cumple $x''+6x'+9x=0$. ¿A qué régimen de amortiguamiento corresponde?`,
    options: [
      tex`Críticamente amortiguado.`,
      tex`Subamortiguado.`,
      tex`Sobreamortiguado.`,
      tex`No amortiguado.`
    ],
    correct: 0,
    explanation: tex`$r^2+6r+9=(r+3)^2=0$ tiene la raíz doble $r=-3$, que es el caso crítico: $x=(C_1+C_2t)e^{-3t}$.`
  },
  {
    q: tex`El wronskiano de $y_1=e^{2x}$ y $y_2=e^{3x}$ es:`,
    options: [
      tex`$e^{5x}$`,
      tex`$-e^{5x}$`,
      tex`$6e^{5x}$`,
      tex`$0$`
    ],
    correct: 0,
    explanation: tex`$W=y_1y_2'-y_2y_1'=e^{2x}\cdot3e^{3x}-e^{3x}\cdot2e^{2x}=e^{5x}$. Como no se anula, las funciones son linealmente independientes.`
  },
  {
    q: tex`La solución del PVI $y''-y=0$, $y(0)=1$, $y'(0)=-1$ es:`,
    options: [
      tex`$y=e^{-x}$`,
      tex`$y=e^{x}$`,
      tex`$y=\cosh x-2\sinh x$`,
      tex`$y=\cos x-\sin x$`
    ],
    correct: 0,
    explanation: tex`Con $y=C_1e^x+C_2e^{-x}$, las condiciones dan $C_1+C_2=1$ y $C_1-C_2=-1$, es decir $C_1=0$ y $C_2=1$.`
  },
  {
    q: tex`Para $m=0.5$ kg, $k=8$ N/m y $c=5$ N·s/m, el sistema $mx''+cx'+kx=0$ es:`,
    options: [
      tex`Sobreamortiguado.`,
      tex`Críticamente amortiguado.`,
      tex`Subamortiguado.`,
      tex`No amortiguado.`
    ],
    correct: 0,
    explanation: tex`$c^2-4mk=25-16=9\gt0$: las raíces son reales y distintas ($-2$ y $-8$). El caso crítico exige $c=4$.`
  },
  {
    q: tex`El problema de frontera $y''+4y=0$, $y(0)=0$, $y(\pi/2)=1$ tiene:`,
    options: [
      tex`Ninguna solución.`,
      tex`Exactamente una solución.`,
      tex`Infinitas soluciones.`,
      tex`Una solución solo si $y'(0)=0$.`
    ],
    correct: 0,
    explanation: tex`De $y(0)=0$ se obtiene $y=C_2\sin2x$, y entonces $y(\pi/2)=C_2\sin\pi=0\neq1$ para cualquier $C_2$. Con $y(\pi/2)=0$ habría infinitas soluciones.`
  },
  {
    q: tex`Para $y''+2y'+10y=0$, ¿cuáles son la envolvente y la frecuencia angular de la oscilación?`,
    options: [
      tex`Envolvente $e^{-x}$ y frecuencia $3$.`,
      tex`Envolvente $e^{-2x}$ y frecuencia $\sqrt{10}$.`,
      tex`Envolvente $e^{x}$ y frecuencia $3$.`,
      tex`Envolvente $e^{-x}$ y frecuencia $9$.`
    ],
    correct: 0,
    explanation: tex`$r=\dfrac{-2\pm\sqrt{4-40}}{2}=-1\pm3i$, de modo que $\alpha=-1$ (envolvente $e^{-x}$) y $\beta=3$.`
  }
];
