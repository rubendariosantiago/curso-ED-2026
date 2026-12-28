/* Banco de preguntas — Sesión 12: Sistemas de dos ED y sustitución sistemática */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`¿Cuántas constantes arbitrarias tiene la solución general de un sistema lineal de dos ecuaciones de primer orden?`,
    options: [
      tex`Dos.`,
      tex`Una.`,
      tex`Cuatro.`,
      tex`Ninguna: la solución es única.`
    ],
    correct: 0,
    explanation: tex`Cada ecuación de primer orden aporta una constante, y el determinante del operador $D^2-TD+\Delta$ tiene grado 2. Cuatro constantes aparecerían solo por integrar ambas ecuaciones por separado (error).`
  },
  {
    q: tex`Al eliminar $y$ del sistema $x'=ax+by$, $y'=cx+dy$ se obtiene para $x$ la ecuación:`,
    options: [
      tex`$x''-(a+d)x'+(ad-bc)x=0$`,
      tex`$x''+(a+d)x'+(ad-bc)x=0$`,
      tex`$x''-(a+d)x'+(ad+bc)x=0$`,
      tex`$x'-(a+d)x=0$`
    ],
    correct: 0,
    explanation: tex`Derivando $x'=ax+by$ y sustituyendo $y'$ y $by=x'-ax$ se llega a $x''-(a+d)x'+(ad-bc)x=0$: traza con signo negativo y determinante positivo.`
  },
  {
    q: tex`Para $x'=x+2y$, $y'=2x+y$, la ecuación característica de $x$ es:`,
    options: [
      tex`$\lambda^2-2\lambda-3=0$`,
      tex`$\lambda^2-2\lambda+3=0$`,
      tex`$\lambda^2+2\lambda-3=0$`,
      tex`$\lambda^2-3=0$`
    ],
    correct: 0,
    explanation: tex`$T=1+1=2$ y $\Delta=1\cdot1-2\cdot2=-3$, así que $\lambda^2-2\lambda-3=(\lambda-3)(\lambda+1)=0$.`
  },
  {
    q: tex`Después de hallar $x(t)$, ¿cómo debe obtenerse $y(t)$ en el método de eliminación?`,
    options: [
      tex`Algebraicamente, despejando $y$ de la primera ecuación en términos de $x$ y $x'$.`,
      tex`Integrando la segunda ecuación de forma independiente.`,
      tex`Resolviendo otra ecuación de segundo orden con constantes nuevas.`,
      tex`Suponiendo $y=x$.`
    ],
    correct: 0,
    explanation: tex`Integrar por separado introduce constantes espurias ($4$ en vez de $2$). La relación algebraica $y=(x'-ax)/b$ liga las constantes de $y$ con las de $x$.`
  },
  {
    q: tex`¿Cuáles son las condiciones iniciales correctas para un sistema $2\times2$ de primer orden?`,
    options: [
      tex`$x(t_0)=x_0$ y $y(t_0)=y_0$.`,
      tex`$x(t_0)=x_0$ y $x'(t_0)=x_1$ únicamente.`,
      tex`$y'(t_0)=y_1$ y $x'(t_0)=x_1$ únicamente.`,
      tex`Una sola condición en $t_0$.`
    ],
    correct: 0,
    explanation: tex`Las derivadas en $t_0$ ya quedan determinadas por las ecuaciones del sistema: imponerlas es redundante o incompatible.`
  },
  {
    q: tex`Para $x'=3x-2y$, $y'=4x-y$ (con $T=2$, $\Delta=5$), la solución para $x$ tiene la forma:`,
    options: [
      tex`$x=e^{t}\big(C_1\cos2t+C_2\sin2t\big)$`,
      tex`$x=C_1e^{t}+C_2e^{5t}$`,
      tex`$x=e^{-t}\big(C_1\cos2t+C_2\sin2t\big)$`,
      tex`$x=(C_1+C_2t)\,e^{t}$`
    ],
    correct: 0,
    explanation: tex`$\lambda^2-2\lambda+5=0$ da $\lambda=1\pm2i$: parte real $1$ (crecimiento) y frecuencia $2$. La opción con $e^{-t}$ sería la de $T=-2$.`
  },
  {
    q: tex`La ecuación $y''+3y'+2y=0$ equivale al sistema:`,
    options: [
      tex`$x_1'=x_2,\quad x_2'=-2x_1-3x_2$`,
      tex`$x_1'=x_2,\quad x_2'=2x_1+3x_2$`,
      tex`$x_1'=-3x_1,\quad x_2'=-2x_2$`,
      tex`$x_1'=-2x_2,\quad x_2'=-3x_1$`
    ],
    correct: 0,
    explanation: tex`Con $x_1=y$ y $x_2=y'$: $x_1'=x_2$ y $x_2'=y''=-3y'-2y=-3x_2-2x_1$.`
  },
  {
    q: tex`En el sistema de dos tanques con alimentación de $0.1$ kg/L ($x'=-3x+2y+20$, $y'=x-2y$, con $V_A=100$ L y $V_B=50$ L), ¿a qué valores tienden $x$ e $y$?`,
    options: [
      tex`$x\to10$ kg e $y\to5$ kg.`,
      tex`$x\to0$ e $y\to0$.`,
      tex`$x\to20$ kg e $y\to20$ kg.`,
      tex`Crecen sin límite.`
    ],
    correct: 0,
    explanation: tex`En equilibrio $x=2y$ y $-3x+2y+20=0$, de donde $y=5$ y $x=10$. Corresponden a concentraciones de $0.1$ kg/L en ambos tanques.`
  },
  {
    q: tex`Para $x'=2x+y$, $y'=-x+4y$, la ecuación característica es $(\lambda-3)^2=0$. Por tanto, $x(t)$ contiene:`,
    options: [
      tex`$(C_1+C_2t)\,e^{3t}$`,
      tex`$C_1e^{3t}+C_2e^{-3t}$`,
      tex`$e^{3t}\big(C_1\cos t+C_2\sin t\big)$`,
      tex`Solo $C_1e^{3t}$.`
    ],
    correct: 0,
    explanation: tex`Con raíz doble $\lambda=3$ la solución de la ecuación de segundo orden es $(C_1+C_2t)e^{3t}$, y la misma estructura aparece en $y$.`
  },
  {
    q: tex`En el sistema triangular $x'=-x$, $y'=x-2y$, ¿qué estrategia es la más directa?`,
    options: [
      tex`Resolver primero $x'=-x$ y sustituir $x(t)$ en la segunda, que es lineal de primer orden en $y$.`,
      tex`Es imposible resolverlo sin matrices.`,
      tex`Derivar dos veces la segunda ecuación y no usar la primera.`,
      tex`Suponer $x=y$.`
    ],
    correct: 0,
    explanation: tex`La primera ecuación solo contiene a $x$: $x=Ce^{-t}$. Luego $y'+2y=Ce^{-t}$ se resuelve con factor integrante (sesión 5).`
  }
];
