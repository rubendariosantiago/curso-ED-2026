/* Banco de preguntas — Sesión 4: Ecuaciones diferenciales exactas */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`¿Cuál es la condición necesaria y suficiente (en un rectángulo, con $M$, $N$, $M_y$, $N_x$ continuas) para que $M\,dx+N\,dy=0$ sea exacta?`,
    options: [
      tex`$\dfrac{\partial M}{\partial y}=\dfrac{\partial N}{\partial x}$`,
      tex`$\dfrac{\partial M}{\partial x}=\dfrac{\partial N}{\partial y}$`,
      tex`$M=N$`,
      tex`$\dfrac{\partial M}{\partial y}=-\dfrac{\partial N}{\partial x}$`
    ],
    correct: 0,
    explanation: tex`Si $F_x=M$ y $F_y=N$, entonces $M_y=F_{xy}=F_{yx}=N_x$ por la igualdad de las derivadas mixtas. Las otras opciones no corresponden a ningún criterio.`
  },
  {
    q: tex`¿Cuál de las siguientes ecuaciones es exacta?`,
    options: [
      tex`$(y^2+2x)\,dx+(2xy-1)\,dy=0$`,
      tex`$y\,dx-x\,dy=0$`,
      tex`$xy\,dx+x^2\,dy=0$`,
      tex`$y^2\,dx+x^2\,dy=0$`
    ],
    correct: 0,
    explanation: tex`En la primera, $M_y=2y=N_x$. En las otras: $M_y=1\neq-1=N_x$; $M_y=x\neq2x=N_x$; $M_y=2y\neq2x=N_x$.`
  },
  {
    q: tex`¿Para qué valor de $k$ es exacta $(kxy+y^2)\,dx+(x^2+2xy)\,dy=0$?`,
    options: [
      tex`$k=2$`,
      tex`$k=1$`,
      tex`$k=4$`,
      tex`$k=0$`
    ],
    correct: 0,
    explanation: tex`$M_y=kx+2y$ y $N_x=2x+2y$. La igualdad exige $kx=2x$ para todo $x$, es decir $k=2$.`
  },
  {
    q: tex`Una función potencial de $(2xy+3)\,dx+(x^2-1)\,dy=0$ es:`,
    options: [
      tex`$F=x^2y+3x-y$`,
      tex`$F=x^2y+3x+y$`,
      tex`$F=x^2y+3x$`,
      tex`$F=xy^2+3x-y$`
    ],
    correct: 0,
    explanation: tex`Integrando $M$ respecto a $x$ se obtiene $x^2y+3x+g(y)$, y como $F_y=x^2+g'(y)$ debe valer $x^2-1$, resulta $g=-y$. Sin $g(y)$ la derivada $F_y=x^2$ no coincide con $N$.`
  },
  {
    q: tex`Al integrar $M$ respecto a $x$ para construir el potencial $F$, ¿qué «constante» de integración debe agregarse?`,
    options: [
      tex`Una función $g(y)$, que se determina con la condición $F_y=N$.`,
      tex`Una constante numérica $C$, que se ajusta con la condición inicial.`,
      tex`Una función $h(x)$, que se determina con $F_x=M$.`,
      tex`Ninguna: la integral indefinida ya es el potencial.`
    ],
    correct: 0,
    explanation: tex`Al integrar respecto a $x$ solo, cualquier función de $y$ es «constante». Esa función $g(y)$ se fija exigiendo $F_y=N$; la constante $C$ aparece después, en $F(x,y)=C$.`
  },
  {
    q: tex`Para $(x^2+y^2+x)\,dx+xy\,dy=0$, ¿cuál es un factor integrante?`,
    options: [
      tex`$\mu=x$`,
      tex`$\mu=\dfrac1x$`,
      tex`$\mu=e^{x}$`,
      tex`$\mu=x^2$`
    ],
    correct: 0,
    explanation: tex`$\dfrac{M_y-N_x}{N}=\dfrac{2y-y}{xy}=\dfrac1x$, así que $\mu=\exp\int\frac{dx}{x}=x$. Si se usara $1/x$ el signo del exponente sería el contrario.`
  },
  {
    q: tex`Para $y\,dx+(2xy-e^{-2y})\,dy=0$, un factor integrante que depende solo de $y$ es:`,
    options: [
      tex`$\mu=\dfrac{e^{2y}}{y}$`,
      tex`$\mu=\dfrac{e^{-2y}}{y}$`,
      tex`$\mu=e^{2y}$`,
      tex`$\mu=\dfrac1y$`
    ],
    correct: 0,
    explanation: tex`$\dfrac{N_x-M_y}{M}=\dfrac{2y-1}{y}=2-\dfrac1y$, y $\mu=\exp\int\big(2-\tfrac1y\big)dy=\dfrac{e^{2y}}{y}$. Con la combinación contraria $(M_y-N_x)/M$ se obtendría el factor recíproco.`
  },
  {
    q: tex`¿Qué factor integrante hace exacta la forma $C_v\,dT+\dfrac{RT}{V}\,dV$ (calor reversible de un gas ideal)?`,
    options: [
      tex`$\mu=\dfrac1T$`,
      tex`$\mu=T$`,
      tex`$\mu=\dfrac1V$`,
      tex`$\mu=V$`
    ],
    correct: 0,
    explanation: tex`Con $M=C_v$ y $N=RT/V$, $\dfrac{M_V-N_T}{N}=-\dfrac1T$, luego $\mu=\dfrac1T$. El resultado es $dS=\dfrac{C_v}{T}dT+\dfrac RV dV$, la diferencial de la entropía.`
  },
  {
    q: tex`La solución general de $(2x+y)\,dx+(x+2y)\,dy=0$ es:`,
    options: [
      tex`$x^2+xy+y^2=C$`,
      tex`$x^2+2xy+y^2=C$`,
      tex`$x^2+y^2=C$`,
      tex`$xy=C$`
    ],
    correct: 0,
    explanation: tex`$M_y=1=N_x$, así que es exacta. $F=x^2+xy+g(y)$ y $F_y=x+g'(y)=x+2y$ da $g=y^2$. La segunda opción tiene diferencial $(2x+2y)(dx+dy)$.`
  },
  {
    q: tex`Para $M=\dfrac{-y}{x^2+y^2}$ y $N=\dfrac{x}{x^2+y^2}$ se cumple $M_y=N_x$ en $\mathbb{R}^2\setminus\{(0,0)\}$. ¿Por qué eso no garantiza que exista un potencial en ese dominio?`,
    options: [
      tex`Porque el dominio no es simplemente conexo: la integral de línea sobre una circunferencia alrededor del origen vale $2\pi$, no $0$.`,
      tex`Porque $M$ y $N$ no son continuas fuera del origen.`,
      tex`Porque en realidad $M_y\neq N_x$.`,
      tex`Porque la ecuación no es homogénea.`
    ],
    correct: 0,
    explanation: tex`El criterio $M_y=N_x$ equivale a exactitud solo en dominios simplemente conexos. Aquí el candidato a potencial es el ángulo polar, que no es univaluado alrededor del origen.`
  }
];
