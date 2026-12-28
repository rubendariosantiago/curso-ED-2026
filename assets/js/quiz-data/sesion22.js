/* Banco de preguntas — Sesión 22: Aplicaciones físicas de Laplace */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`La función de transferencia del sistema masa-resorte-amortiguador $m\,x''+c\,x'+k\,x=F(t)$ (condiciones nulas) es:`,
    options: [
      tex`$H(s)=\dfrac{1}{ms^2+cs+k}$`,
      tex`$H(s)=ms^2+cs+k$`,
      tex`$H(s)=\dfrac{1}{ms+c+k}$`,
      tex`$H(s)=\dfrac{s}{ms^2+cs+k}$`
    ],
    correct: 0,
    explanation: tex`Al transformar, $(ms^2+cs+k)X=F(s)$, de modo que $X=H(s)F(s)$ con $H=\frac1{ms^2+cs+k}$. Sus polos son las raíces de la ecuación característica.`
  },
  {
    q: tex`En la analogía con un circuito RLC en serie, el parámetro eléctrico equivalente a la constante del resorte $k$ es:`,
    options: [
      tex`$1/C$ (inverso de la capacitancia)`,
      tex`$L$ (inductancia)`,
      tex`$R$ (resistencia)`,
      tex`$C$ (capacitancia)`
    ],
    correct: 0,
    explanation: tex`$m\leftrightarrow L$, $c\leftrightarrow R$, $k\leftrightarrow1/C$. Un resorte rígido corresponde a una capacitancia pequeña.`
  },
  {
    q: tex`Una masa $m$ recibe un impulso $J$ (golpe corto). El efecto inmediato sobre su movimiento es:`,
    options: [
      tex`Un salto en la velocidad de $J/m$, con la posición continua.`,
      tex`Un salto en la posición de $J/m$.`,
      tex`Un salto en la aceleración de $J$.`,
      tex`Ninguno: un impulso no cambia el movimiento.`
    ],
    correct: 0,
    explanation: tex`Por la segunda ley, $m\,\Delta v=J$. La posición, que es la integral de la velocidad, no cambia en un instante.`
  },
  {
    q: tex`El teorema del valor final, $\displaystyle\lim_{t\to\infty}f(t)=\lim_{s\to0}sF(s)$, es válido solo si:`,
    options: [
      tex`$sF(s)$ tiene todos sus polos en el semiplano izquierdo.`,
      tex`$F(s)$ es un polinomio.`,
      tex`$f(0)=0$.`,
      tex`El sistema tiene al menos un polo en $s=0$.`
    ],
    correct: 0,
    explanation: tex`Si hay polos con parte real positiva o imaginarios puros (oscilaciones sostenidas), $f(t)$ no tiene límite. Por ejemplo, un oscilador sin amortiguamiento no tiene valor final.`
  },
  {
    q: tex`Para $x''+2x'+5x=10$ con $x(0)=x'(0)=0$, el valor final de $x(t)$ es:`,
    options: [
      tex`$2$`,
      tex`$10$`,
      tex`$0$`,
      tex`$5$`
    ],
    correct: 0,
    explanation: tex`$sX=\frac{10}{s^2+2s+5}$ y $\lim_{s\to0}sX=\frac{10}5=2=F_0/k$, la deformación estática. Los polos $-1\pm2i$ están en el semiplano izquierdo, de modo que el teorema es aplicable.`
  },
  {
    q: tex`En un sistema subamortiguado con factor de amortiguamiento $\zeta$, el sobreimpulso máximo ante un escalón es:`,
    options: [
      tex`$e^{-\pi\zeta/\sqrt{1-\zeta^2}}$`,
      tex`$e^{-\pi\zeta}$`,
      tex`$1-\zeta$`,
      tex`$\zeta/\sqrt{1-\zeta^2}$`
    ],
    correct: 0,
    explanation: tex`El máximo ocurre en $t_p=\pi/\omega_d$. Con $\zeta\approx0.447$ da $e^{-\pi/2}\approx20.8\,\%$. A mayor amortiguamiento, menor sobreimpulso.`
  },
  {
    q: tex`En una viga en voladizo ($y(0)=y'(0)=0$), las constantes $y''(0)$ e $y'''(0)$ que deja la transformada se determinan con:`,
    options: [
      tex`Las condiciones del extremo libre: $y''(L)=0$ e $y'''(L)=0$.`,
      tex`Las condiciones iniciales $y(0)=0$ e $y'(0)=0$.`,
      tex`La carga $w_0$ únicamente.`,
      tex`No se pueden determinar.`
    ],
    correct: 0,
    explanation: tex`En una viga hay condiciones de frontera en dos puntos: las del extremo empotrado dan $y(0)=y'(0)=0$ y las del extremo libre (momento y cortante nulos) fijan $y''(0)$ e $y'''(0)$.`
  },
  {
    q: tex`La deflexión máxima de una viga en voladizo de longitud $L$ con carga uniforme $w_0$ es:`,
    options: [
      tex`$\dfrac{w_0L^4}{8\,EI}$, en el extremo libre.`,
      tex`$\dfrac{w_0L^4}{24\,EI}$, en el extremo libre.`,
      tex`$\dfrac{w_0L^2}{2\,EI}$, en el centro.`,
      tex`$\dfrac{w_0L^3}{3\,EI}$, en el extremo empotrado.`
    ],
    correct: 0,
    explanation: tex`$y(x)=\frac{w_0}{24EI}(x^4-4Lx^3+6L^2x^2)$ y $y(L)=\frac{w_0}{24EI}(1-4+6)L^4=\frac{w_0L^4}{8EI}$. El extremo empotrado no se deflecta.`
  },
  {
    q: tex`Un oscilador sin amortiguamiento ($\omega_0=2$) recibe un golpe de impulso $J$ en $t=t_0$. ¿Cuándo hay que dar un segundo golpe del mismo sentido para detenerlo por completo?`,
    options: [
      tex`Medio periodo después, en $t_0+\dfrac\pi2$.`,
      tex`Un periodo después, en $t_0+\pi$.`,
      tex`En el mismo instante $t_0$.`,
      tex`Es imposible detenerlo con impulsos.`
    ],
    correct: 0,
    explanation: tex`Después de medio periodo ($\pi/\omega_0=\pi/2$), la masa vuelve al equilibrio con velocidad opuesta y el segundo impulso la anula. A un periodo completo, las respuestas se suman y la amplitud se duplica.`
  },
  {
    q: tex`Dos masas acopladas ($m=1$, $k=1$) reciben una fuerza constante $F=1$ en la masa 1. Alrededor de qué posiciones oscilan y con qué frecuencias?`,
    options: [
      tex`Alrededor de $\left(\tfrac23,\tfrac13\right)$, con frecuencias $1$ y $\sqrt3$.`,
      tex`Alrededor de $(1,0)$, con frecuencias $1$ y $2$.`,
      tex`Alrededor de $(0,0)$, con frecuencias $1$ y $\sqrt3$.`,
      tex`Alrededor de $\left(\tfrac12,\tfrac12\right)$, con frecuencia $\sqrt2$.`
    ],
    correct: 0,
    explanation: tex`El equilibrio estático resuelve $\begin{pmatrix}2&-1\\-1&2\end{pmatrix}\mathbf x=\begin{pmatrix}1\\0\end{pmatrix}$, es decir, $\left(\tfrac23,\tfrac13\right)$. Las frecuencias son las de los modos normales, $\omega=1$ y $\omega=\sqrt3$.`
  }
];
