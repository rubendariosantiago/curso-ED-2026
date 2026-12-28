/* Banco de preguntas — Sesión 5: ED lineales y mezclas */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`¿Cuál de las siguientes ecuaciones es lineal de primer orden?`,
    options: [
      tex`$x^2\dfrac{dy}{dx}-e^{x}y=\sin x$`,
      tex`$\dfrac{dy}{dx}+xy^2=x$`,
      tex`$y\dfrac{dy}{dx}+3x=0$`,
      tex`$\dfrac{dy}{dx}=\sin y+x$`
    ],
    correct: 0,
    explanation: tex`Una ED es lineal si $y$ y $y'$ aparecen a la primera potencia y sin productos entre ellas; los coeficientes pueden ser funciones de $x$ arbitrarias (como $e^x$). Las otras tienen $y^2$, $yy'$ o $\sin y$.`
  },
  {
    q: tex`¿Cuál es el factor integrante de $x\dfrac{dy}{dx}-3y=x^4$ (con $x\gt0$)?`,
    options: [
      tex`$\mu=x^{-3}$`,
      tex`$\mu=x^{3}$`,
      tex`$\mu=e^{-3x}$`,
      tex`$\mu=e^{x^4}$`
    ],
    correct: 0,
    explanation: tex`Hay que dividir primero entre $x$: $y'-\frac3x y=x^3$, de modo que $P=-\frac3x$ y $\mu=e^{-3\ln x}=x^{-3}$. Usar $P=-3$ conduce al error $e^{-3x}$.`
  },
  {
    q: tex`En un problema de mezclas entran $5$ L/min y salen $3$ L/min. Si el volumen inicial es $V_0$, el volumen en el tiempo $t$ es:`,
    options: [
      tex`$V(t)=V_0+2t$`,
      tex`$V(t)=V_0$, porque la mezcla está agitada.`,
      tex`$V(t)=V_0+8t$`,
      tex`$V(t)=V_0\,e^{2t}$`
    ],
    correct: 0,
    explanation: tex`El volumen cambia con la diferencia de flujos: $V'=5-3=2$ L/min, y se integra a una función lineal del tiempo. Ese $V(t)$ es el que debe usarse en la concentración de salida $A/V(t)$.`
  },
  {
    q: tex`En el tanque de $100$ L con entrada de $0.2$ kg/L a $5$ L/min y salida a $5$ L/min, ¿qué ocurre con la sal cuando $t\to\infty$?`,
    options: [
      tex`Tiende a $20$ kg.`,
      tex`Tiende a $0$ kg.`,
      tex`Crece sin límite.`,
      tex`Oscila alrededor de $20$ kg.`
    ],
    correct: 0,
    explanation: tex`$A(t)=20(1-e^{-t/20})\to20$. El estado estacionario es la concentración de entrada por el volumen: $0.2\times100=20$ kg.`
  },
  {
    q: tex`Al multiplicar $y'+P(x)y=Q(x)$ por $\mu(x)=e^{\int P\,dx}$, el lado izquierdo se convierte en:`,
    options: [
      tex`$\dfrac{d}{dx}\big[\mu(x)\,y\big]$`,
      tex`$\dfrac{d}{dx}\big[P(x)\,y\big]$`,
      tex`$\mu(x)\,Q(x)\,y$`,
      tex`$\mu'(x)\,y$`
    ],
    correct: 0,
    explanation: tex`Como $\mu'=P\mu$, se tiene $(\mu y)'=\mu y'+\mu'y=\mu y'+\mu Py$, que es exactamente el lado izquierdo multiplicado por $\mu$.`
  },
  {
    q: tex`La solución general de $y'+2y=e^{-2x}$ es:`,
    options: [
      tex`$y=(x+C)\,e^{-2x}$`,
      tex`$y=\left(\dfrac{x}{2}+C\right)e^{-2x}$`,
      tex`$y=e^{-2x}+Ce^{2x}$`,
      tex`$y=x\,e^{-2x}+C$`
    ],
    correct: 0,
    explanation: tex`Con $\mu=e^{2x}$, $I=\int e^{2x}e^{-2x}dx=x$ y $y=\dfrac{x+C}{e^{2x}}$. Es un caso de resonancia: el término forzante coincide con la solución homogénea y por eso aparece el factor $x$.`
  },
  {
    q: tex`En la solución de $y'+y=\sin x$, $y(0)=1$, que es $y=\tfrac12(\sin x-\cos x)+\tfrac32e^{-x}$, ¿cuál es la respuesta transitoria?`,
    options: [
      tex`$\tfrac32e^{-x}$`,
      tex`$\tfrac12(\sin x-\cos x)$`,
      tex`$\tfrac12\sin x$`,
      tex`La solución completa.`
    ],
    correct: 0,
    explanation: tex`El transitorio es el término que desaparece cuando $x\to\infty$: $\frac32e^{-x}\to0$. Lo que queda, $\frac12(\sin x-\cos x)$, es la respuesta estacionaria.`
  },
  {
    q: tex`¿Cuál es el factor integrante de $y'+\dfrac{3x}{x^2+1}\,y=\dfrac{6x}{x^2+1}$?`,
    options: [
      tex`$\mu=(x^2+1)^{3/2}$`,
      tex`$\mu=(x^2+1)^{3}$`,
      tex`$\mu=\dfrac{3}{2}\ln(x^2+1)$`,
      tex`$\mu=e^{3x}$`
    ],
    correct: 0,
    explanation: tex`$\int\frac{3x}{x^2+1}dx=\frac32\ln(x^2+1)$, y al exponenciar $\mu=(x^2+1)^{3/2}$. La tercera opción es el exponente, no el factor.`
  },
  {
    q: tex`En el problema de un tanque con $V(t)=200+t$, entrada de $3$ kg/min y salida de $2$ L/min, ¿cuál es la ED para $A(t)$?`,
    options: [
      tex`$A'+\dfrac{2}{200+t}A=3$`,
      tex`$A'+\dfrac{2}{200}A=3$`,
      tex`$A'+\dfrac{3}{200+t}A=2$`,
      tex`$A'+\dfrac{2}{200-t}A=3$`
    ],
    correct: 0,
    explanation: tex`La sal sale a razón $\frac{A}{V(t)}\cdot2$ y entra a $3$ kg/min. La segunda opción usa el volumen inicial; la tercera intercambia los flujos; la cuarta usa un volumen que decrece.`
  },
  {
    q: tex`Si $P(x)$ y $Q(x)$ son continuas en $(a,b)$, el PVI $y'+P(x)y=Q(x)$, $y(x_0)=y_0$, con $x_0\in(a,b)$, tiene:`,
    options: [
      tex`Una única solución, definida en todo $(a,b)$.`,
      tex`Una única solución, pero solo en un intervalo pequeño alrededor de $x_0$.`,
      tex`Infinitas soluciones.`,
      tex`Solución solo si $Q\equiv0$.`
    ],
    correct: 0,
    explanation: tex`La fórmula $y=(I+C)/\mu$ está definida en todo el intervalo donde $P$ y $Q$ son continuas. Esta es una diferencia fuerte con las ecuaciones no lineales, cuyas soluciones pueden dejar de existir en tiempo finito.`
  }
];
