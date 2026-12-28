/* Banco de preguntas — Sesión 9: Coeficientes indeterminados */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`¿Qué establece el principio de superposición para $ay''+by'+cy=f(x)$?`,
    options: [
      tex`La solución general es $y=y_c+y_p$, y si $f=f_1+f_2$ entonces $y_p=y_{p1}+y_{p2}$.`,
      tex`Basta resolver $f(x)$ e ignorar las condiciones iniciales.`,
      tex`El producto de $y_c$ y $y_p$ es la solución general.`,
      tex`Solo se puede aplicar si $f$ es constante.`
    ],
    correct: 0,
    explanation: tex`Por linealidad, la diferencia de dos soluciones de la ecuación completa resuelve la homogénea, y las soluciones particulares de forzamientos distintos se suman.`
  },
  {
    q: tex`En un oscilador sin fricción, ¿qué representa el factor $x$ (o $t$) que multiplica a $y_p$ cuando hay solapamiento con $y_c$?`,
    options: [
      tex`Resonancia pura: la amplitud crece sin límite.`,
      tex`Un amortiguamiento severo que detiene el sistema.`,
      tex`Una convención sin significado físico.`,
      tex`El cambio de la frecuencia natural.`
    ],
    correct: 0,
    explanation: tex`Cuando la frecuencia del forzamiento coincide con la natural, la fuerza inyecta energía en fase con el movimiento y la amplitud crece linealmente, como en $y_p=-x\cos x$.`
  },
  {
    q: tex`Para $y''+3y'+2y=4e^{-x}$ (raíces homogéneas $-1$ y $-2$), la propuesta correcta de $y_p$ es:`,
    options: [
      tex`$y_p=Axe^{-x}$`,
      tex`$y_p=Ae^{-x}$`,
      tex`$y_p=Ax^2e^{-x}$`,
      tex`$y_p=Ae^{-2x}$`
    ],
    correct: 0,
    explanation: tex`El exponente $-1$ es raíz simple de la ecuación característica, de modo que $s=1$: se multiplica por $x$. Con $Ae^{-x}$ el lado izquierdo se anularía.`
  },
  {
    q: tex`Para $y''+9y=\sin3x$, la forma correcta de $y_p$ es:`,
    options: [
      tex`$y_p=x\big(A\cos3x+B\sin3x\big)$`,
      tex`$y_p=A\cos3x+B\sin3x$`,
      tex`$y_p=Ax\sin3x$`,
      tex`$y_p=A\sin3x$`
    ],
    correct: 0,
    explanation: tex`Las raíces $\pm3i$ coinciden con la frecuencia del forzamiento, por lo que se multiplica por $x$. Además, deben incluirse el seno <em>y</em> el coseno.`
  },
  {
    q: tex`El coeficiente $A$ de la solución particular $y_p=Ae^{3x}$ de $y''-4y=5e^{3x}$ es:`,
    options: [
      tex`$A=1$`,
      tex`$A=5$`,
      tex`$A=-1$`,
      tex`$A=\tfrac15$`
    ],
    correct: 0,
    explanation: tex`$y_p''-4y_p=9Ae^{3x}-4Ae^{3x}=5Ae^{3x}$, y al igualarlo con $5e^{3x}$ se obtiene $A=1$.`
  },
  {
    q: tex`Para $y''-6y'+9y=5e^{3x}$, una solución particular es:`,
    options: [
      tex`$y_p=\tfrac52x^2e^{3x}$`,
      tex`$y_p=\tfrac52xe^{3x}$`,
      tex`$y_p=5e^{3x}$`,
      tex`$y_p=\tfrac52e^{3x}$`
    ],
    correct: 0,
    explanation: tex`La raíz $r=3$ es doble, luego $s=2$ y $y_p=Ax^2e^{3x}$. Se obtiene $y_p''-6y_p'+9y_p=2Ae^{3x}$, y por eso $A=\tfrac52$.`
  },
  {
    q: tex`Para $y''+y'=x$, la propuesta correcta de $y_p$ es:`,
    options: [
      tex`$y_p=x\,(Ax+B)$`,
      tex`$y_p=Ax+B$`,
      tex`$y_p=Ax^2$`,
      tex`$y_p=Ax$`
    ],
    correct: 0,
    explanation: tex`Las raíces son $0$ y $-1$. Como $r=0$ es raíz simple y el forzamiento es un polinomio, se multiplica por $x$ el polinomio completo de grado 1: $x(Ax+B)$.`
  },
  {
    q: tex`Para $y''-3y'+2y=xe^{2x}$, la propuesta correcta de $y_p$ es:`,
    options: [
      tex`$y_p=x\,(Ax+B)\,e^{2x}$`,
      tex`$y_p=(Ax+B)\,e^{2x}$`,
      tex`$y_p=x^2(Ax+B)\,e^{2x}$`,
      tex`$y_p=Axe^{2x}$`
    ],
    correct: 0,
    explanation: tex`Las raíces son $1$ y $2$. El exponente $2$ es raíz simple, así que se multiplica por $x$ la propuesta $(Ax+B)e^{2x}$.`
  },
  {
    q: tex`Para $x''+2x'+5x=10\cos t$, la amplitud de la respuesta estacionaria $x_p=2\cos t+\sin t$ es:`,
    options: [
      tex`$\sqrt5$`,
      tex`$3$`,
      tex`$2$`,
      tex`$10$`
    ],
    correct: 0,
    explanation: tex`La amplitud de $A\cos t+B\sin t$ es $\sqrt{A^2+B^2}=\sqrt{4+1}=\sqrt5$, no la suma de los coeficientes.`
  },
  {
    q: tex`¿En cuál de las siguientes ecuaciones aparece resonancia pura (amplitud con crecimiento lineal)?`,
    options: [
      tex`$x''+4x=\cos2t$`,
      tex`$x''+4x=\cos3t$`,
      tex`$x''+4x'+5x=\cos2t$`,
      tex`$x''+x=e^{-t}$`
    ],
    correct: 0,
    explanation: tex`La resonancia pura requiere ausencia de amortiguamiento y coincidencia entre la frecuencia del forzamiento ($2$) y la natural ($\sqrt4=2$). En la tercera hay amortiguamiento y en las otras no hay coincidencia.`
  }
];
