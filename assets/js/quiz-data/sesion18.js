/* Banco de preguntas — Sesión 18: Propiedades operacionales y solución de ED con Laplace */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`La transformada de la segunda derivada es:`,
    options: [
      tex`$\mathcal L\{y''\}=s^2Y-s\,y(0)-y'(0)$`,
      tex`$\mathcal L\{y''\}=s^2Y+s\,y(0)+y'(0)$`,
      tex`$\mathcal L\{y''\}=s^2Y-y(0)-y'(0)$`,
      tex`$\mathcal L\{y''\}=s^2Y-s\,y'(0)-y(0)$`
    ],
    correct: 0,
    explanation: tex`Se obtiene aplicando dos veces $\mathcal L\{y'\}=sY-y(0)$: $s(sY-y(0))-y'(0)$. Los signos son negativos, y $y(0)$ lleva el factor $s$.`
  },
  {
    q: tex`La transformada de $e^{-3t}\cos2t$ es:`,
    options: [
      tex`$\dfrac{s+3}{(s+3)^2+4}$`,
      tex`$\dfrac{s-3}{(s-3)^2+4}$`,
      tex`$\dfrac{2}{(s+3)^2+4}$`,
      tex`$\dfrac{s}{s^2+4}\,e^{-3s}$`
    ],
    correct: 0,
    explanation: tex`Por el primer teorema de traslación, $\mathcal L\{e^{at}f\}=F(s-a)$ con $a=-3$: se reemplaza $s$ por $s+3$ en $\frac{s}{s^2+4}$. La última opción pertenece al segundo teorema (sesión 19).`
  },
  {
    q: tex`La transformada inversa de $\dfrac{1}{(s+2)^2}$ es:`,
    options: [
      tex`$te^{-2t}$`,
      tex`$te^{2t}$`,
      tex`$e^{-2t}$`,
      tex`$\dfrac{t^2}{2}e^{-2t}$`
    ],
    correct: 0,
    explanation: tex`$\frac1{s^2}\leftrightarrow t$, y reemplazar $s$ por $s+2$ multiplica por $e^{-2t}$. El término $\frac{t^2}{2}e^{-2t}$ correspondería a $\frac{1}{(s+2)^3}$.`
  },
  {
    q: tex`Usando $\mathcal L\{t\,f(t)\}=-F'(s)$, ¿cuál es $\mathcal L\{t\sin3t\}$?`,
    options: [
      tex`$\dfrac{6s}{(s^2+9)^2}$`,
      tex`$\dfrac{3}{(s^2+9)^2}$`,
      tex`$\dfrac{s^2-9}{(s^2+9)^2}$`,
      tex`$-\dfrac{6s}{(s^2+9)^2}$`
    ],
    correct: 0,
    explanation: tex`$-\frac{d}{ds}\left(\frac{3}{s^2+9}\right)=\frac{3\cdot2s}{(s^2+9)^2}=\frac{6s}{(s^2+9)^2}$. El signo menos de la fórmula compensa el de la derivada.`
  },
  {
    q: tex`¿Cuánto vale $\mathcal L\left\{\int_0^t\cos\tau\,d\tau\right\}$?`,
    options: [
      tex`$\dfrac{1}{s^2+1}$`,
      tex`$\dfrac{s}{s^2+1}$`,
      tex`$\dfrac{1}{s(s^2+1)}$`,
      tex`$\dfrac{s^2}{s^2+1}$`
    ],
    correct: 0,
    explanation: tex`$\mathcal L\left\{\int_0^tf\right\}=\frac{F(s)}{s}=\frac1s\cdot\frac{s}{s^2+1}=\frac1{s^2+1}$. De hecho, $\int_0^t\cos\tau\,d\tau=\sin t$.`
  },
  {
    q: tex`¿Cuál es el orden correcto de la estrategia de Laplace para resolver un PVI?`,
    options: [
      tex`Transformar la ED, despejar $Y(s)$ y antitransformar.`,
      tex`Despejar $y(t)$, transformar y ajustar las condiciones iniciales.`,
      tex`Antitransformar la ED, despejar $Y(s)$ y transformar.`,
      tex`Resolver la homogénea, buscar $y_p$ y transformar el resultado.`
    ],
    correct: 0,
    explanation: tex`La ED en $t$ se vuelve una ecuación algebraica en $s$ (con las condiciones iniciales incorporadas), se despeja $Y(s)$ y se regresa a $t$ con $\mathcal L^{-1}$.`
  },
  {
    q: tex`La solución de $y''+4y=0$, $y(0)=2$, $y'(0)=-1$ es:`,
    options: [
      tex`$y=2\cos2t-\tfrac12\sin2t$`,
      tex`$y=2\cos2t-\sin2t$`,
      tex`$y=2\sin2t-\tfrac12\cos2t$`,
      tex`$y=2e^{2t}-\tfrac12e^{-2t}$`
    ],
    correct: 0,
    explanation: tex`$s^2Y-2s+1+4Y=0$ da $Y=\dfrac{2s-1}{s^2+4}=2\dfrac{s}{s^2+4}-\dfrac12\cdot\dfrac{2}{s^2+4}$, es decir, $2\cos2t-\tfrac12\sin2t$.`
  },
  {
    q: tex`Para $y''+2y'+5y=0$, los polos de $Y(s)$ y el comportamiento de la solución son:`,
    options: [
      tex`$s=-1\pm2i$: oscilación con frecuencia $2$ que decae como $e^{-t}$.`,
      tex`$s=1\pm2i$: oscilación que crece como $e^{t}$.`,
      tex`$s=-1$ y $s=-5$: decaimiento sin oscilar.`,
      tex`$s=\pm2i$: oscilación de amplitud constante.`
    ],
    correct: 0,
    explanation: tex`Las raíces de $s^2+2s+5=(s+1)^2+4$ son $-1\pm2i$. La parte real negativa implica decaimiento y la imaginaria, la frecuencia de oscilación.`
  },
  {
    q: tex`Si $f(t)=\sin2t$, ¿cuánto vale $\mathcal L\left\{\dfrac{f(t)}{t}\right\}$?`,
    options: [
      tex`$\arctan\dfrac2s$`,
      tex`$\dfrac{2}{s^2+4}$`,
      tex`$\ln\dfrac{s+2}{s-2}$`,
      tex`$\arctan\dfrac s2$`
    ],
    correct: 0,
    explanation: tex`$\int_s^\infty\frac{2}{\sigma^2+4}d\sigma=\frac\pi2-\arctan\frac s2=\arctan\frac2s$. La última opción es el complemento, que no tiende a cero cuando $s\to\infty$.`
  },
  {
    q: tex`La transformada inversa de $\dfrac{s+1}{s^2+2s+5}$ es:`,
    options: [
      tex`$e^{-t}\cos2t$`,
      tex`$e^{-t}\sin2t$`,
      tex`$e^{t}\cos2t$`,
      tex`$\cos2t$`
    ],
    correct: 0,
    explanation: tex`Completando el cuadrado, $\dfrac{s+1}{(s+1)^2+4}$ es $\dfrac{s}{s^2+4}$ con $s\to s+1$, y por tanto corresponde a $e^{-t}\cos2t$.`
  }
];
