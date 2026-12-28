/* Banco de preguntas — Sesión 1: Conceptos básicos y y'=f(x), y'=f(y) */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`¿Cuál es la característica principal de una ecuación diferencial autónoma?`,
    options: [
      tex`La variable independiente no aparece explícitamente en la ecuación.`,
      tex`Todas las variables están separadas por signos de suma.`,
      tex`Contiene siempre derivadas de segundo orden.`,
      tex`La función desconocida aparece solo a la primera potencia.`
    ],
    correct: 0,
    explanation: tex`Una ED autónoma tiene la forma $y'=f(y)$: el lado derecho depende solo de $y$. La última opción describe a una ED lineal, que es otro concepto.`
  },
  {
    q: tex`En la ecuación autónoma $y'=y(y-5)$, ¿cuáles son las soluciones de equilibrio (constantes)?`,
    options: [
      tex`$y=0$ y $y=5$`,
      tex`$y=1$ y $y=-5$`,
      tex`$y=0$ y $y=-5$`,
      tex`No tiene soluciones constantes.`
    ],
    correct: 0,
    explanation: tex`Las soluciones constantes anulan el lado derecho: $y(y-5)=0$ implica $y=0$ o $y=5$.`
  },
  {
    q: tex`¿Cuál es el orden y la linealidad de la ecuación $y'''+xy'=e^{x}$?`,
    options: [
      tex`Tercer orden, lineal.`,
      tex`Primer orden, lineal.`,
      tex`Tercer orden, no lineal.`,
      tex`Primer orden, no lineal.`
    ],
    correct: 0,
    explanation: tex`El orden lo da la derivada más alta, $y'''$. Es lineal porque $y'$ e $y'''$ aparecen a la primera potencia; el coeficiente $x$ de $y'$ puede depender de la variable independiente.`
  },
  {
    q: tex`Al resolver $\int x^2e^{5x}\,dx$ con el método tabular, el resultado es:`,
    options: [
      tex`$e^{5x}\left(\dfrac{x^2}{5}-\dfrac{2x}{25}+\dfrac{2}{125}\right)+C$`,
      tex`$e^{5x}\left(\dfrac{x^2}{5}+\dfrac{2x}{25}+\dfrac{2}{125}\right)+C$`,
      tex`$e^{5x}\left(\dfrac{x^2}{5}-\dfrac{2x}{5}+\dfrac{2}{5}\right)+C$`,
      tex`$e^{5x}\left(5x^2-10x+2\right)+C$`
    ],
    correct: 0,
    explanation: tex`Los signos alternan $+,-,+$ y cada integración de $e^{5x}$ agrega un factor $\tfrac15$: $\tfrac{x^2}{5}-\tfrac{2x}{25}+\tfrac{2}{125}$. Derivando se recupera $x^2e^{5x}$.`
  },
  {
    q: tex`¿Cuál es la descomposición en fracciones parciales de $\dfrac{1}{25-y^2}$, necesaria para resolver $y'=25-y^2$?`,
    options: [
      tex`$\dfrac{1/10}{5-y}+\dfrac{1/10}{5+y}$`,
      tex`$\dfrac{A}{5-y}+\dfrac{B}{(5-y)^2}$`,
      tex`$\dfrac{Ay+B}{25-y^2}$`,
      tex`$\dfrac{1/5}{5-y}-\dfrac{1/5}{5+y}$`
    ],
    correct: 0,
    explanation: tex`Los factores lineales $5-y$ y $5+y$ son distintos, así que $1=A(5+y)+B(5-y)$; con $y=5$ y $y=-5$ resulta $A=B=\tfrac1{10}$. La segunda opción corresponde a un factor repetido y la tercera no descompone nada.`
  },
  {
    q: tex`Al resolver $y'=2y$ separando variables, la solución general es:`,
    options: [
      tex`$y=Ce^{2x}$`,
      tex`$y=e^{x^2}+C$`,
      tex`$y=2x+C$`,
      tex`$y=C\,e^{x/2}$`
    ],
    correct: 0,
    explanation: tex`$\dfrac{dy}{y}=2\,dx$ implica $\ln|y|=2x+C_0$ y, al exponenciar, $y=Ce^{2x}$ (con $C=0$ se incluye la solución constante $y=0$).`
  },
  {
    q: tex`El PVI $y'=\sqrt{y}$, $y(0)=0$ tiene más de una solución ($y=0$ y $y=x^2/4$ para $x\ge0$). ¿Por qué no contradice el teorema de existencia y unicidad?`,
    options: [
      tex`Porque $\partial f/\partial y=\frac{1}{2\sqrt y}$ no es continua en $y=0$, así que no se cumplen las hipótesis.`,
      tex`Porque $f(x,y)=\sqrt y$ no es continua en $y=0$.`,
      tex`Porque el teorema solo vale para ecuaciones lineales.`,
      tex`Porque el teorema garantiza existencia, pero nunca unicidad.`
    ],
    correct: 0,
    explanation: tex`La función $f=\sqrt y$ sí es continua en $y=0$ (por eso hay solución), pero su derivada parcial respecto a $y$ no lo es, y sin esa hipótesis puede fallar la unicidad.`
  },
  {
    q: tex`La solución de $y'=y^2-4$ con $y(0)=0$ es:`,
    options: [
      tex`$y=-2\tanh(2x)$`,
      tex`$y=2\tanh(2x)$`,
      tex`$y=-2\tan(2x)$`,
      tex`$y=\dfrac{2-2e^{4x}}{1-e^{4x}}$`
    ],
    correct: 0,
    explanation: tex`Con $y(0)=0$ la familia $y=\frac{2+2Ke^{4x}}{1-Ke^{4x}}$ da $K=-1$, es decir $y=\frac{2-2e^{4x}}{1+e^{4x}}=-2\tanh(2x)$. Comprobación: $y'=-4\,\mathrm{sech}^2(2x)=y^2-4$. La última opción tiene un signo mal en el denominador.`
  },
  {
    q: tex`Un café a $90\,^\circ$C en una habitación a $20\,^\circ$C llega a $70\,^\circ$C en 10 min (ley de Newton). ¿En cuántos minutos, aproximadamente, llega a $45\,^\circ$C?`,
    options: [
      tex`$30.6$ min`,
      tex`$20.0$ min`,
      tex`$45.0$ min`,
      tex`$15.3$ min`
    ],
    correct: 0,
    explanation: tex`Con $T=20+70e^{-kt}$ y $k=\frac1{10}\ln\frac75$, la condición $T=45$ da $e^{-kt}=\frac5{14}$ y $t=10\,\dfrac{\ln(14/5)}{\ln(7/5)}\approx30.6$ min. Una respuesta de 20 min supondría un enfriamiento lineal.`
  },
  {
    q: tex`En $y'=y^3-9y$ la familia $y=\pm\dfrac{3}{\sqrt{1-C_2e^{18x}}}$ se obtiene al separar variables. ¿Qué solución constante NO pertenece a esa familia?`,
    options: [
      tex`$y=0$`,
      tex`$y=3$`,
      tex`$y=-3$`,
      tex`Ninguna: la familia las contiene todas.`
    ],
    correct: 0,
    explanation: tex`Con $C_2=0$ se obtienen $y=\pm3$, pero ningún valor de $C_2$ produce $y=0$. Esta solución se «perdió» al dividir entre $y(y^2-9)$.`
  }
];
