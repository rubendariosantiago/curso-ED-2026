/* Banco de preguntas — Sesión 19: Funciones escalonadas y segundo teorema de traslación */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`La transformada de Laplace del escalón $U(t-a)$, con $a\ge0$, es:`,
    options: [
      tex`$\dfrac{e^{-as}}{s}$`,
      tex`$\dfrac{e^{as}}{s}$`,
      tex`$\dfrac{1}{s-a}$`,
      tex`$e^{-as}$`
    ],
    correct: 0,
    explanation: tex`$\int_a^\infty e^{-st}dt=\dfrac{e^{-as}}{s}$. Con $a=0$ se recupera $\mathcal L\{1\}=\frac1s$. $e^{-as}$ sin dividir entre $s$ es la transformada de la delta de Dirac (sesión 20).`
  },
  {
    q: tex`El segundo teorema de traslación establece que $\mathcal L\{f(t-a)\,U(t-a)\}$ es igual a:`,
    options: [
      tex`$e^{-as}F(s)$`,
      tex`$F(s-a)$`,
      tex`$e^{as}F(s)$`,
      tex`$F(s)/s$`
    ],
    correct: 0,
    explanation: tex`Retrasar la función $a$ unidades equivale a multiplicar su transformada por $e^{-as}$. $F(s-a)$ es el resultado del primer teorema (multiplicar por $e^{at}$).`
  },
  {
    q: tex`¿Cuánto vale $\mathcal L\{t\,U(t-1)\}$?`,
    options: [
      tex`$\left(\dfrac{1}{s^2}+\dfrac1s\right)e^{-s}$`,
      tex`$\dfrac{1}{s^2}\,e^{-s}$`,
      tex`$\left(\dfrac{1}{s^2}-\dfrac1s\right)e^{-s}$`,
      tex`$\dfrac{1}{(s-1)^2}$`
    ],
    correct: 0,
    explanation: tex`Como $g(t)=t$ no está escrita en $t-1$, se usa $\mathcal L\{g(t)U(t-a)\}=e^{-as}\mathcal L\{g(t+a)\}$: $g(t+1)=t+1$ da $\frac1{s^2}+\frac1s$. La opción $\frac1{s^2}e^{-s}$ corresponde a $(t-1)U(t-1)$.`
  },
  {
    q: tex`La transformada inversa de $\dfrac{e^{-3s}}{s+2}$ es:`,
    options: [
      tex`$e^{-2(t-3)}\,U(t-3)$`,
      tex`$e^{-2t}\,U(t-3)$`,
      tex`$e^{-2(t+3)}\,U(t-3)$`,
      tex`$e^{-2(t-3)}$`
    ],
    correct: 0,
    explanation: tex`$\mathcal L^{-1}\{\frac1{s+2}\}=e^{-2t}$; con $e^{-3s}$ se sustituye $t\to t-3$ en toda la expresión y se multiplica por $U(t-3)$. Sin el escalón la función no se anularía antes de $t=3$.`
  },
  {
    q: tex`La función $f(t)=2$ para $0\le t\lt1$ y $f(t)=0$ en el resto se puede escribir como:`,
    options: [
      tex`$2\big[U(t)-U(t-1)\big]$`,
      tex`$2\,U(t-1)$`,
      tex`$2\big[U(t-1)-U(t)\big]$`,
      tex`$2\,U(t)+2\,U(t-1)$`
    ],
    correct: 0,
    explanation: tex`La ventana $U(t-a)-U(t-b)$ con $a\lt b$ vale $1$ solo en $[a,b)$. Con $a=0$, $b=1$ y amplitud $2$ se obtiene la función dada; su transformada es $\frac{2}{s}\big(1-e^{-s}\big)$.`
  },
  {
    q: tex`La transformada de $\cos(2t)\,U(t-\pi)$ es:`,
    options: [
      tex`$\dfrac{s}{s^2+4}\,e^{-\pi s}$`,
      tex`$\dfrac{s}{s^2+4}\,e^{\pi s}$`,
      tex`$\dfrac{s}{s^2+4}\cos(2\pi)$`,
      tex`$-\dfrac{s}{s^2+4}\,e^{-\pi s}$`
    ],
    correct: 0,
    explanation: tex`$\mathcal L\{\cos(2t)U(t-\pi)\}=e^{-\pi s}\mathcal L\{\cos(2t+2\pi)\}=e^{-\pi s}\frac{s}{s^2+4}$, porque el coseno tiene periodo $2\pi$.`
  },
  {
    q: tex`En $y'+2y=U(t-1)$ con $y(0)=2$, la solución para $0\le t\lt1$ es:`,
    options: [
      tex`$y=2e^{-2t}$`,
      tex`$y=2e^{-2t}+\tfrac12\big(1-e^{-2(t-1)}\big)$`,
      tex`$y=\tfrac12$`,
      tex`$y=2e^{2t}$`
    ],
    correct: 0,
    explanation: tex`Antes de $t=1$ el forzamiento vale $0$ y la solución es la de la homogénea con $y(0)=2$. El término con $U(t-1)$ solo existe para $t\ge1$.`
  },
  {
    q: tex`Para $y'+2y=U(t-1)$, ¿a qué valor tiende $y(t)$ cuando $t\to\infty$?`,
    options: [
      tex`$\tfrac12$`,
      tex`$1$`,
      tex`$0$`,
      tex`$2$`
    ],
    correct: 0,
    explanation: tex`Para $t\gt1$ el forzamiento es $1$, y el equilibrio cumple $2y=1$, es decir, $y=\tfrac12$. Los términos exponenciales decaen.`
  },
  {
    q: tex`En una ecuación $y''+by'+cy=f(t)$ con $f$ discontinua en $t=a$, ¿cuáles funciones son continuas en $t=a$?`,
    options: [
      tex`$y$ y $y'$ (solo $y''$ presenta el salto).`,
      tex`Solo $y$.`,
      tex`$y$, $y'$ e $y''$.`,
      tex`Ninguna de ellas.`
    ],
    correct: 0,
    explanation: tex`Como $y''=f-by'-cy$, $y''$ salta como $f$; integrar una función con salto da una función continua ($y'$), y volver a integrar otra de clase $C^1$ ($y$). Por eso las condiciones iniciales después del salto son los valores anteriores.`
  },
  {
    q: tex`La transformada de $e^{-t}\,U(t-3)$ es:`,
    options: [
      tex`$\dfrac{e^{-3}}{s+1}\,e^{-3s}$`,
      tex`$\dfrac{e^{-3s}}{s+1}$`,
      tex`$\dfrac{e^{3}}{s+1}\,e^{-3s}$`,
      tex`$\dfrac{1}{s+4}$`
    ],
    correct: 0,
    explanation: tex`$\mathcal L\{g(t)U(t-3)\}=e^{-3s}\mathcal L\{g(t+3)\}$ con $g(t+3)=e^{-t-3}=e^{-3}e^{-t}$. La opción $\frac{e^{-3s}}{s+1}$ olvida el factor $e^{-3}$.`
  }
];
