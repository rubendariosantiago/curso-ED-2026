/* Banco de preguntas — Sesión 6: Ecuaciones diferenciales de Bernoulli */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`Para la ecuación de Bernoulli $y'-\dfrac3x\,y=x^2y^4$, ¿qué cambio de variable la linealiza?`,
    options: [
      tex`$z=y^{-3}$`,
      tex`$z=y^{4}$`,
      tex`$z=y^{3}$`,
      tex`$z=y^{-4}$`
    ],
    correct: 0,
    explanation: tex`Con $n=4$ la sustitución es $z=y^{1-n}=y^{-3}$. Un error frecuente es usar el exponente $n$ en lugar de $1-n$.`
  },
  {
    q: tex`¿Por qué el caso $n=1$ no requiere la sustitución $z=y^{1-n}$?`,
    options: [
      tex`Porque la ecuación $y'+(p-q)\,y=0$ ya es lineal y separable.`,
      tex`Porque $y^{0}=1$ elimina la variable $y$ y no queda ecuación.`,
      tex`Porque la ecuación no tiene solución real.`,
      tex`Porque se convierte en una ecuación de segundo orden.`
    ],
    correct: 0,
    explanation: tex`Si $n=1$ ambos términos contienen $y$ a la primera potencia, y se agrupan en $(p-q)\,y$. Además, $z=y^0=1$ sería una constante inútil.`
  },
  {
    q: tex`Tras el cambio $z=y^{1-n}$ en $y'+p(x)y=q(x)y^n$, la ecuación lineal $z'+P(x)z=Q(x)$ tiene $P(x)$ igual a:`,
    options: [
      tex`$(1-n)\,p(x)$`,
      tex`$n\,p(x)$`,
      tex`$\dfrac{p(x)}{1-n}$`,
      tex`$-n\,p(x)$`
    ],
    correct: 0,
    explanation: tex`Como $y^{-n}y'=\frac{z'}{1-n}$, al multiplicar por $(1-n)$ resulta $z'+(1-n)p\,z=(1-n)q$. El mismo factor multiplica a $q$.`
  },
  {
    q: tex`La solución de $xy'+y=x^2y^2$ con $y(1)=1$ es $y=\dfrac{1}{x(2-x)}$. ¿Cómo se llama el fenómeno que ocurre en $x=2$?`,
    options: [
      tex`Explosión (escape) en tiempo finito.`,
      tex`Oscilación armónica.`,
      tex`Decaimiento exponencial estable.`,
      tex`Resonancia lineal.`
    ],
    correct: 0,
    explanation: tex`La solución crece sin cota al acercarse a $x=2$ (y a $x=0$). El intervalo máximo de existencia es $(0,2)$. Es un comportamiento típico de ecuaciones no lineales.`
  },
  {
    q: tex`Al resolver $P'=rP(1-P/K)$ con $z=1/P$ se obtiene $z'+rz=r/K$. Cuando $t\to\infty$, $z$ tiende a:`,
    options: [
      tex`$\dfrac1K$`,
      tex`$K$`,
      tex`$0$`,
      tex`$\infty$`
    ],
    correct: 0,
    explanation: tex`La solución es $z=\frac1K+Ce^{-rt}\to\frac1K$, y por tanto $P=1/z\to K$, la capacidad de carga.`
  },
  {
    q: tex`¿Cuál de las siguientes ecuaciones es de Bernoulli?`,
    options: [
      tex`$y'+2y=x\,y^3$`,
      tex`$y'+y^2=x$`,
      tex`$y'+y=\sin y$`,
      tex`$y''+y=y^2$`
    ],
    correct: 0,
    explanation: tex`Una ecuación de Bernoulli tiene la forma $y'+py=qy^n$. La segunda es de tipo Riccati, la tercera tiene $\sin y$ y la cuarta es de segundo orden.`
  },
  {
    q: tex`La solución general de $y'+y=y^2$ (aparte de $y=0$) es:`,
    options: [
      tex`$y=\dfrac{1}{1+Ce^{x}}$`,
      tex`$y=\dfrac{1}{1+Ce^{-x}}$`,
      tex`$y=\dfrac{1}{Ce^{x}-1}$`,
      tex`$y=\dfrac{e^{x}}{1+C}$`
    ],
    correct: 0,
    explanation: tex`Con $n=2$, $z=1/y$ cumple $z'-z=-1$; con $\mu=e^{-x}$, $I=e^{-x}$ y $z=1+Ce^{x}$. La segunda opción resuelve $y'-y=-y^2$, es decir, con el signo contrario.`
  },
  {
    q: tex`Para una ecuación de Bernoulli con $n=\tfrac12$, ¿qué sustitución se usa?`,
    options: [
      tex`$z=y^{1/2}$`,
      tex`$z=y^{-1/2}$`,
      tex`$z=y^{3/2}$`,
      tex`$z=y^{2}$`
    ],
    correct: 0,
    explanation: tex`$z=y^{1-n}=y^{1-1/2}=y^{1/2}$. Al regresar, $y=z^2$, con la restricción $z\ge0$.`
  },
  {
    q: tex`Al resolver una ecuación de Bernoulli con $n=3$ dividiendo entre $y^3$, ¿qué solución se pierde?`,
    options: [
      tex`$y\equiv0$`,
      tex`$y\equiv1$`,
      tex`$y=x$`,
      tex`Ninguna.`
    ],
    correct: 0,
    explanation: tex`Para $n\gt0$ la función $y\equiv0$ satisface $y'+py=qy^n$ y se elimina al dividir entre $y^n$. Debe agregarse como solución aparte.`
  },
  {
    q: tex`En el circuito $\dfrac{di}{dt}+\dfrac{R_0}{L}\,i=-\dfrac kL\,i^2$ con $R_0,k\gt0$ e $i(0)=i_0\gt0$, ¿qué ocurre con $i(t)$ cuando $t\to\infty$?`,
    options: [
      tex`Tiende a $0$.`,
      tex`Crece sin límite.`,
      tex`Tiende a $-R_0/k$.`,
      tex`Oscila alrededor de $i_0$.`
    ],
    correct: 0,
    explanation: tex`La solución es $i=\dfrac{1}{-\frac k{R_0}+\left(\frac1{i_0}+\frac k{R_0}\right)e^{R_0t/L}}$. El coeficiente de la exponencial es positivo, así que el denominador tiende a infinito.`
  }
];
