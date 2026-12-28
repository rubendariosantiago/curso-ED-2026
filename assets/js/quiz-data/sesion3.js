/* Banco de preguntas — Sesión 3: ED homogéneas de primer orden */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`¿Cuál de las siguientes funciones es homogénea de grado 3?`,
    options: [
      tex`$f(x,y)=x^3\sin(y/x)$`,
      tex`$f(x,y)=x^3+y^3+1$`,
      tex`$f(x,y)=x^2y+y^2$`,
      tex`$f(x,y)=e^{x^3+y^3}$`
    ],
    correct: 0,
    explanation: tex`$f(tx,ty)=t^3x^3\sin(y/x)=t^3f(x,y)$. En $x^3+y^3+1$ la constante no se escala y en $x^2y+y^2$ los términos tienen grados 3 y 2.`
  },
  {
    q: tex`Para transformar $\dfrac{dy}{dx}=F(y/x)$ en una ecuación separable, la sustitución estándar es:`,
    options: [
      tex`$y=ux$, con $u$ función de $x$.`,
      tex`$y=u+x$.`,
      tex`$y=e^{x}u$.`,
      tex`$y=\dfrac ux$.`
    ],
    correct: 0,
    explanation: tex`Con $y=ux$ se tiene $y/x=u$, y la ecuación queda $x\,u'=F(u)-u$, separable en $u$ y $x$.`
  },
  {
    q: tex`Si $y=ux$ con $u=u(x)$, entonces $\dfrac{dy}{dx}$ es igual a:`,
    options: [
      tex`$u+x\dfrac{du}{dx}$`,
      tex`$\dfrac{du}{dx}$`,
      tex`$x\dfrac{du}{dx}$`,
      tex`$u+\dfrac{du}{dx}$`
    ],
    correct: 0,
    explanation: tex`Es la regla del producto aplicada a $ux$: $(ux)'=u'x+u$. Omitir el término $u$ es uno de los errores más frecuentes.`
  },
  {
    q: tex`¿Es homogénea la ecuación $(x-y\ln y+y\ln x)\,dx+x(\ln y-\ln x)\,dy=0$?`,
    options: [
      tex`Sí, porque $M$ y $N$ son de grado 1 al escribir $\ln y-\ln x=\ln(y/x)$.`,
      tex`No, los logaritmos impiden la homogeneidad.`,
      tex`Sí, porque es exacta.`,
      tex`No, porque $M$ y $N$ tienen grados distintos.`
    ],
    correct: 0,
    explanation: tex`$M=x-y\ln(y/x)$ y $N=x\ln(y/x)$ son homogéneas de grado 1: el argumento $y/x$ de los logaritmos no cambia al escalar.`
  },
  {
    q: tex`En una ED homogénea $y'=F(y/x)$, las isoclinas (curvas de igual pendiente) son siempre:`,
    options: [
      tex`Rectas que pasan por el origen.`,
      tex`Circunferencias concéntricas.`,
      tex`Parábolas.`,
      tex`Hipérbolas.`
    ],
    correct: 0,
    explanation: tex`La pendiente $F(y/x)=m$ equivale a $y/x=c$, es decir, $y=cx$: una recta por el origen.`
  },
  {
    q: tex`¿Cuál de las siguientes ecuaciones NO es homogénea?`,
    options: [
      tex`$y'=\dfrac{x+y+1}{x-y}$`,
      tex`$y'=\dfrac{x+y}{x-y}$`,
      tex`$(x^2-y^2)\,dx+2xy\,dy=0$`,
      tex`$xy'=y+xe^{y/x}$`
    ],
    correct: 0,
    explanation: tex`En la primera, el $+1$ del numerador hace que $f(tx,ty)\neq f(x,y)$. Las otras tres se pueden escribir como función de $y/x$.`
  },
  {
    q: tex`Para $(x^2+y^2)\,dx-xy\,dy=0$, después de sustituir $y=ux$ y simplificar, la ecuación separable resultante es:`,
    options: [
      tex`$\dfrac{dx}{x}=u\,du$`,
      tex`$\dfrac{dx}{x}=-u\,du$`,
      tex`$dx=u^2\,du$`,
      tex`$\dfrac{dx}{x}=\dfrac{du}{u}$`
    ],
    correct: 0,
    explanation: tex`Queda $(1+u^2)\,dx-u^2\,dx-ux\,du=0$, es decir $dx=ux\,du$, o bien $\dfrac{dx}{x}=u\,du$.`
  },
  {
    q: tex`¿Cuál de las siguientes es una familia de soluciones implícitas de $y'=\dfrac{x+y}{y-x}$?`,
    options: [
      tex`$x^2+2xy-y^2=C$`,
      tex`$x^2-2xy-y^2=C$`,
      tex`$x^2+y^2=C$`,
      tex`$x^2+xy+y^2=C$`
    ],
    correct: 0,
    explanation: tex`Derivando $x^2+2xy-y^2=C$ se obtiene $2x+2y+(2x-2y)y'=0$, es decir $y'=\frac{x+y}{y-x}$. La segunda opción conduce a $y'=\frac{x-y}{x+y}$ y la tercera a $y'=-x/y$.`
  },
  {
    q: tex`Si $f(x,y)=x^3+xy^2$, entonces $x\dfrac{\partial f}{\partial x}+y\dfrac{\partial f}{\partial y}$ es igual a:`,
    options: [
      tex`$3f$`,
      tex`$2f$`,
      tex`$f$`,
      tex`$3x^2+y^2$`
    ],
    correct: 0,
    explanation: tex`Aquí $f_x=3x^2+y^2$ y $f_y=2xy$, así que $xf_x+yf_y=3x^3+xy^2+2xy^2=3(x^3+xy^2)$. Es el teorema de Euler con $n=3$.`
  },
  {
    q: tex`La familia $x^2+y^2=2cx$ cumple $y'=\dfrac{y^2-x^2}{2xy}$. ¿Cuál es la pendiente de sus trayectorias ortogonales?`,
    options: [
      tex`$\dfrac{2xy}{x^2-y^2}$`,
      tex`$\dfrac{x^2-y^2}{2xy}$`,
      tex`$\dfrac{2xy}{y^2-x^2}$`,
      tex`$\dfrac{y^2-x^2}{2xy}$`
    ],
    correct: 0,
    explanation: tex`La pendiente ortogonal es el recíproco negativo: $-\dfrac{2xy}{y^2-x^2}=\dfrac{2xy}{x^2-y^2}$. La segunda opción solo cambia el signo, la tercera solo invierte, y la cuarta es la pendiente original.`
  }
];
