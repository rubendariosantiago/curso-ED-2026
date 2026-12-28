/* Banco de preguntas — Sesión 2: ED separables y dinámica poblacional */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`¿Cuál de las siguientes ecuaciones NO es de variables separables?`,
    options: [
      tex`$y'=x+y$`,
      tex`$y'=e^{x+y}$`,
      tex`$y'=x^2y+y$`,
      tex`$y'=\dfrac{x}{y}$`
    ],
    correct: 0,
    explanation: tex`$e^{x+y}=e^xe^y$ y $x^2y+y=y(x^2+1)$ se factorizan como $g(x)h(y)$, y $x/y$ también. En cambio $x+y$ no se puede escribir como producto.`
  },
  {
    q: tex`En el modelo logístico $P'=kP(1-P/N)$, ¿qué ocurre a largo plazo si $P_0\gt0$?`,
    options: [
      tex`La población tiende a la capacidad de carga $N$.`,
      tex`Crece indefinidamente.`,
      tex`Se extingue.`,
      tex`Oscila periódicamente alrededor de $N$.`
    ],
    correct: 0,
    explanation: tex`Para $P\gt0$ el equilibrio $P=N$ es estable: si $P\lt N$ entonces $P'\gt0$ y si $P\gt N$ entonces $P'\lt0$. Una ED autónoma de primer orden nunca produce oscilaciones.`
  },
  {
    q: tex`En el modelo con efecto Allee $P'=kP(N-P)(P-a)$, ¿qué representa el parámetro $a$?`,
    options: [
      tex`El umbral de supervivencia: por debajo de $a$ la población se extingue.`,
      tex`La tasa máxima de crecimiento.`,
      tex`La población inicial.`,
      tex`La capacidad de carga del ambiente.`
    ],
    correct: 0,
    explanation: tex`$P=a$ es un equilibrio inestable. Si $0\lt P\lt a$ entonces $P'\lt0$ y la población decrece a 0; si $a\lt P\lt N$ crece hacia $N$.`
  },
  {
    q: tex`Al resolver $y'=y^2e^{-x}$ por separación de variables, ¿qué solución se pierde al dividir entre $y^2$?`,
    options: [
      tex`$y=0$`,
      tex`$y=1$`,
      tex`$y=e^{-x}$`,
      tex`Ninguna.`
    ],
    correct: 0,
    explanation: tex`La solución constante $y=0$ anula $h(y)=y^2$, y por eso se pierde al dividir. No pertenece a la familia $y=1/(e^{-x}-C)$ para ningún valor finito de $C$.`
  },
  {
    q: tex`La solución del PVI $y\,y'=-x$, $y(0)=2$ es:`,
    options: [
      tex`$y=\sqrt{4-x^2}$`,
      tex`$y=\sqrt{4+x^2}$`,
      tex`$y=2e^{-x^2/2}$`,
      tex`$y=2-\dfrac{x^2}{2}$`
    ],
    correct: 0,
    explanation: tex`Separando, $y\,dy=-x\,dx$, luego $\frac{y^2}2=-\frac{x^2}2+C$ y con $y(0)=2$ se tiene $x^2+y^2=4$. Se toma la raíz positiva porque $y(0)=2\gt0$.`
  },
  {
    q: tex`Una población que sigue el modelo de Malthus se duplica en 5 años. ¿En cuántos años se triplica?`,
    options: [
      tex`$\dfrac{5\ln3}{\ln2}\approx7.92$`,
      tex`$10$`,
      tex`$7.5$`,
      tex`$\dfrac{5\ln2}{\ln3}\approx3.15$`
    ],
    correct: 0,
    explanation: tex`Con $P=P_0e^{kt}$, la duplicación da $k=\frac{\ln2}{5}$. Para triplicar $e^{kt}=3$, así que $t=\frac{\ln3}{k}=\frac{5\ln3}{\ln2}$. La respuesta $7.5$ supondría crecimiento lineal.`
  },
  {
    q: tex`En el modelo logístico, ¿para qué valor de $P$ es máxima la tasa de crecimiento $dP/dt$?`,
    options: [
      tex`$P=\dfrac N2$`,
      tex`$P=N$`,
      tex`$P=\dfrac N4$`,
      tex`$P=P_0$`
    ],
    correct: 0,
    explanation: tex`La tasa $F(P)=kP(1-P/N)$ es una parábola cuyo máximo está a mitad de camino entre sus raíces $0$ y $N$. Allí la curva sigmoidea tiene su punto de inflexión.`
  },
  {
    q: tex`En el modelo con efecto Allee, ¿cuál de los equilibrios es inestable?`,
    options: [
      tex`$P=a$`,
      tex`$P=0$`,
      tex`$P=N$`,
      tex`Los tres son estables.`
    ],
    correct: 0,
    explanation: tex`Alrededor de $P=0$ y de $P=N$ las soluciones se acercan al equilibrio. Alrededor de $P=a$ se alejan: hacia $0$ por debajo y hacia $N$ por encima.`
  },
  {
    q: tex`¿Cuál es la descomposición en fracciones parciales de $\dfrac{1}{P(N-P)}$?`,
    options: [
      tex`$\dfrac1N\left(\dfrac1P+\dfrac1{N-P}\right)$`,
      tex`$\dfrac1N\left(\dfrac1P-\dfrac1{N-P}\right)$`,
      tex`$\dfrac{1}{P}+\dfrac1{N-P}$`,
      tex`$N\left(\dfrac1P+\dfrac1{N-P}\right)$`
    ],
    correct: 0,
    explanation: tex`Si $\frac1P+\frac1{N-P}=\frac{N}{P(N-P)}$, entonces hay que dividir entre $N$. Con $1=A(N-P)+BP$, los valores $P=0$ y $P=N$ dan $A=B=\frac1N$.`
  },
  {
    q: tex`El PVI $y'=y^2$, $y(0)=1$ tiene solución $y=\dfrac{1}{1-x}$. ¿Cuál es su intervalo máximo de existencia que contiene a $x=0$?`,
    options: [
      tex`$(-\infty,1)$`,
      tex`$(-\infty,\infty)$`,
      tex`$(0,\infty)$`,
      tex`$(-1,1)$`
    ],
    correct: 0,
    explanation: tex`La solución crece sin límite al acercarse a $x=1$ (explosión en tiempo finito). La ED es suave en todo el plano, pero el teorema de existencia solo garantiza la solución localmente.`
  }
];
