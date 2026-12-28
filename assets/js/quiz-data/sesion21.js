/* Banco de preguntas — Sesión 21: Funciones periódicas y sistemas con Laplace */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`Si $f$ es periódica de periodo $P$, su transformada de Laplace es:`,
    options: [
      tex`$\dfrac{\int_0^Pf(t)e^{-st}dt}{1-e^{-sP}}$`,
      tex`$\dfrac{\int_0^Pf(t)e^{-st}dt}{1-e^{sP}}$`,
      tex`$\dfrac{\int_0^Pf(t)e^{-st}dt}{1+e^{-sP}}$`,
      tex`$\int_0^Pf(t)e^{-st}dt$`
    ],
    correct: 0,
    explanation: tex`Cada periodo aporta el mismo factor $e^{-nsP}$, y la suma geométrica $\sum_{n\ge0}e^{-nsP}=\frac1{1-e^{-sP}}$ converge para $s\gt0$. Con $e^{sP}$ la serie divergería.`
  },
  {
    q: tex`La transformada del diente de sierra $f(t)=t$ en $[0,1)$ con periodo $1$ es:`,
    options: [
      tex`$\dfrac{1}{s^2}-\dfrac{1}{s\,(e^{s}-1)}$`,
      tex`$\dfrac{1}{s^2}+\dfrac{1}{s\,(e^{s}-1)}$`,
      tex`$\dfrac{1}{s^2}$`,
      tex`$\dfrac{1}{s^2\,(1-e^{-s})}$`
    ],
    correct: 0,
    explanation: tex`$\int_0^1te^{-st}dt=\frac1{s^2}-e^{-s}\left(\frac1s+\frac1{s^2}\right)$; al dividir entre $1-e^{-s}$ se obtiene $\frac1{s^2}-\frac{e^{-s}}{s(1-e^{-s})}=\frac1{s^2}-\frac1{s(e^s-1)}$.`
  },
  {
    q: tex`La matriz exponencial $e^{\mathbf At}$ es la transformada inversa de:`,
    options: [
      tex`$(s\mathbf I-\mathbf A)^{-1}$`,
      tex`$(s\mathbf I+\mathbf A)^{-1}$`,
      tex`$s\mathbf I-\mathbf A$`,
      tex`$\mathbf A\,(s\mathbf I)^{-1}$`
    ],
    correct: 0,
    explanation: tex`De $\mathbf X'=\mathbf A\mathbf X$ se obtiene $(s\mathbf I-\mathbf A)\mathbf X=\mathbf X(0)$ y, como $\mathbf X=e^{\mathbf At}\mathbf X(0)$, resulta $e^{\mathbf At}=\mathcal L^{-1}\{(s\mathbf I-\mathbf A)^{-1}\}$. Es la versión matricial de $\mathcal L\{e^{at}\}=\frac1{s-a}$.`
  },
  {
    q: tex`Para la onda cuadrada que vale $2$ en $[0,1)$ y $0$ en $[1,2)$ (periodo $2$), $F(s)$ es:`,
    options: [
      tex`$\dfrac{2}{s}\cdot\dfrac{1}{1+e^{-s}}$`,
      tex`$\dfrac{2}{s}\cdot\dfrac{1}{1-e^{-s}}$`,
      tex`$\dfrac{2}{s}\big(1-e^{-s}\big)$`,
      tex`$\dfrac{2}{s}\cdot\dfrac{1}{1-e^{-2s}}$`
    ],
    correct: 0,
    explanation: tex`$F=\dfrac{\frac2s(1-e^{-s})}{1-e^{-2s}}$ y $1-e^{-2s}=(1-e^{-s})(1+e^{-s})$, de modo que $F=\frac2s\cdot\frac1{1+e^{-s}}$. La última opción olvida el factor $(1-e^{-s})$ del numerador.`
  },
  {
    q: tex`En $y'+y=f(t)$ con $f$ la onda cuadrada de valor medio $1$, la respuesta estacionaria oscila alrededor de:`,
    options: [
      tex`$1$, el valor medio de la entrada.`,
      tex`$2$, el valor máximo de la entrada.`,
      tex`$0$.`,
      tex`$\tfrac12$.`
    ],
    correct: 0,
    explanation: tex`El sistema $y'+y=f$ tiene ganancia estática $1$, por lo que la salida promedio es el promedio de la entrada, $1$. En el ejercicio, oscila entre $\frac{2}{e+1}\approx0.54$ y $\frac{2e}{e+1}\approx1.46$.`
  },
  {
    q: tex`En la solución $y=\sum(-1)^n\big(2-2e^{-(t-n)}\big)U(t-n)$ de la onda cuadrada, ¿desde qué valor de $n$ comienza la suma?`,
    options: [
      tex`$n=0$`,
      tex`$n=1$`,
      tex`$n=2$`,
      tex`Depende del valor de $t$.`
    ],
    correct: 0,
    explanation: tex`El término $n=0$ representa el primer periodo (alimentación encendida en $[0,1)$). Sin él, la solución sería nula en $0\lt t\lt1$, lo cual viola la ecuación $y'+y=2$.`
  },
  {
    q: tex`Al transformar $\mathbf X'=\mathbf A\mathbf X+\mathbf F(t)$ se obtiene:`,
    options: [
      tex`$(s\mathbf I-\mathbf A)\,\mathbf X(s)=\mathbf X(0)+\mathbf F(s)$`,
      tex`$(\mathbf A-s\mathbf I)\,\mathbf X(s)=\mathbf X(0)-\mathbf F(s)$`,
      tex`$s\,\mathbf X(s)=\mathbf A+\mathbf F(s)$`,
      tex`$(s\mathbf I+\mathbf A)\,\mathbf X(s)=\mathbf F(s)$`
    ],
    correct: 0,
    explanation: tex`Con $\mathcal L\{\mathbf X'\}=s\mathbf X-\mathbf X(0)$, queda $s\mathbf X-\mathbf X(0)=\mathbf A\mathbf X+\mathbf F$. Las condiciones iniciales aparecen automáticamente.`
  },
  {
    q: tex`El denominador $\det(s\mathbf I-\mathbf A)$ de la solución de un sistema $\mathbf X'=\mathbf A\mathbf X$ es:`,
    options: [
      tex`El polinomio característico de $\mathbf A$: sus raíces (valores propios) son los polos de $\mathbf X(s)$.`,
      tex`El determinante de $\mathbf A$, $\det\mathbf A$.`,
      tex`Siempre igual a $s^2$.`,
      tex`La traza de $\mathbf A$.`
    ],
    correct: 0,
    explanation: tex`$\det(s\mathbf I-\mathbf A)=s^2-Ts+D$ para $2\times2$. Los polos controlan el comportamiento: modos $e^{\lambda t}$ para cada valor propio $\lambda$ (sesión 13).`
  },
  {
    q: tex`Con $x'=x+2y$, $y'=2x+y$, $x(0)=1$, $y(0)=3$, se obtiene $X(s)=\dfrac{s+5}{(s-3)(s+1)}$. Entonces $x(t)$ es:`,
    options: [
      tex`$2e^{3t}-e^{-t}$`,
      tex`$e^{3t}+2e^{-t}$`,
      tex`$2e^{3t}+e^{-t}$`,
      tex`$e^{3t}-e^{-t}$`
    ],
    correct: 0,
    explanation: tex`Cubriendo: $A=\dfrac{3+5}{3+1}=2$ para $s=3$ y $B=\dfrac{-1+5}{-1-3}=-1$ para $s=-1$. La condición $x(0)=2-1=1$ se cumple. La opción con $+e^{-t}$ es la de $y(t)$.`
  },
  {
    q: tex`En $y''+y=|\sin t|$ la solución permanece acotada (no hay resonancia) porque:`,
    options: [
      tex`$|\sin t|$ solo tiene las frecuencias $0,2,4,\dots$ y ninguna coincide con la natural $1$.`,
      tex`$|\sin t|$ es siempre menor o igual que $1$.`,
      tex`El sistema tiene amortiguamiento.`,
      tex`Las condiciones iniciales son nulas.`
    ],
    correct: 0,
    explanation: tex`La resonancia exige un componente del forzamiento con la frecuencia natural. La señal rectificada tiene periodo $\pi$, y sus armónicos son $2k$ (más una componente constante), sin incluir $1$. Dentro de cada arco la solución crece, pero el arco siguiente compensa.`
  }
];
