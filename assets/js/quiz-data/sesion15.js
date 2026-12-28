/* Banco de preguntas — Sesión 15: Métodos numéricos para sistemas de ED */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`Para el sistema $\mathbf{u}'=\mathbf{f}(t,\mathbf{u})$, el método de Euler es:`,
    options: [
      tex`$\mathbf{u}_{n+1}=\mathbf{u}_n+h\,\mathbf{f}(t_n,\mathbf{u}_n)$, con todas las componentes actualizadas a la vez.`,
      tex`Se avanza primero $x$ y el valor nuevo se usa para avanzar $y$.`,
      tex`Se resuelve cada ecuación por separado, ignorando el acoplamiento.`,
      tex`Se aplica solo a la primera componente.`
    ],
    correct: 0,
    explanation: tex`Euler vectorial usa el mismo estado $\mathbf{u}_n$ para evaluar todas las pendientes. Actualizar secuencialmente cambia el método.`
  },
  {
    q: tex`La ecuación $y''+4y'+13y=0$ equivale al sistema:`,
    options: [
      tex`$u_1'=u_2,\quad u_2'=-13u_1-4u_2$`,
      tex`$u_1'=u_2,\quad u_2'=13u_1+4u_2$`,
      tex`$u_1'=-4u_1,\quad u_2'=-13u_2$`,
      tex`$u_1'=-13u_2,\quad u_2'=-4u_1$`
    ],
    correct: 0,
    explanation: tex`Con $u_1=y$ y $u_2=y'$, $u_1'=u_2$ y $u_2'=y''=-4y'-13y=-4u_2-13u_1$.`
  },
  {
    q: tex`Al aplicar Euler a $x'=-y$, $y'=x$, ¿cómo cambia el radio $\sqrt{x^2+y^2}$ en cada paso?`,
    options: [
      tex`Se multiplica por $\sqrt{1+h^2}$: la órbita se abre en espiral.`,
      tex`Se mantiene constante.`,
      tex`Se multiplica por $\sqrt{1-h^2}$: la órbita se cierra.`,
      tex`Se multiplica por $1+h$.`
    ],
    correct: 0,
    explanation: tex`Como $(x-hy)^2+(y+hx)^2=(1+h^2)(x^2+y^2)$, el radio crece por $\sqrt{1+h^2}$ en cada paso, por pequeño que sea $h$.`
  },
  {
    q: tex`Para $x'=-y$, $y'=x$ con $(x_0,y_0)=(1,0)$ y $h=0.1$, un paso de Euler da:`,
    options: [
      tex`$(1,\;0.1)$`,
      tex`$(0.995,\;0.1)$`,
      tex`$(1.1,\;0)$`,
      tex`$(0.9,\;0.1)$`
    ],
    correct: 0,
    explanation: tex`La pendiente en $(1,0)$ es $(-y,\,x)=(0,1)$, y entonces $\mathbf{u}_1=(1,0)+0.1(0,1)=(1,0.1)$. El valor $(0.995,0.1)$ es el resultado de Heun.`
  },
  {
    q: tex`¿Cómo cambia el orden de convergencia de RK4 al pasar de una ecuación a un sistema?`,
    options: [
      tex`No cambia: sigue siendo de orden $4$.`,
      tex`Baja a orden $2$.`,
      tex`Se duplica al ser vectorial.`,
      tex`Depende del número de ecuaciones.`
    ],
    correct: 0,
    explanation: tex`Los desarrollos de Taylor que justifican los órdenes valen componente a componente, de modo que el orden se conserva (para $\mathbf{f}$ suficientemente suave).`
  },
  {
    q: tex`Un sistema se llama rígido (stiff) cuando:`,
    options: [
      tex`Tiene valores propios con magnitudes muy distintas: el modo rápido limita el paso aunque ya no se vea en la solución.`,
      tex`Su solución oscila muy rápido sin amortiguamiento.`,
      tex`No tiene solución única.`,
      tex`Tiene más de $10$ ecuaciones.`
    ],
    correct: 0,
    explanation: tex`La rigidez se debe a la coexistencia de escalas de tiempo muy distintas, como los valores propios $-1$ y $-100$. Los métodos explícitos deben usar $h$ pequeño para el modo rápido.`
  },
  {
    q: tex`Para $\mathbf{u}'=\mathbf{A}\mathbf{u}$ con valores propios $-1$ y $-100$, Euler es estable solo si:`,
    options: [
      tex`$h\lt0.02$`,
      tex`$h\lt2$`,
      tex`$h\lt1$`,
      tex`$h\lt0.2$`
    ],
    correct: 0,
    explanation: tex`Debe cumplirse $|1+h\lambda|\lt1$ para <em>ambos</em> valores propios. El más restrictivo es $\lambda=-100$, que exige $h\lt2/100=0.02$.`
  },
  {
    q: tex`En Lotka-Volterra, $H(x,y)=x-\ln x+y-\ln y$ es constante sobre cada órbita. Con Euler, $H$ aumenta en el tiempo. Esto indica que:`,
    options: [
      tex`La órbita numérica se abre en espiral: es un error numérico, no un efecto del modelo.`,
      tex`Las poblaciones reales crecen indefinidamente.`,
      tex`El modelo es inestable.`,
      tex`El método es exacto para este sistema.`
    ],
    correct: 0,
    explanation: tex`Una cantidad conservada que no se conserva en el cálculo señala un error del método. RK4 con el mismo paso la conserva con una variación de orden $10^{-7}$.`
  },
  {
    q: tex`El péndulo $\theta''=-\sin\theta$ se reduce a un sistema de primer orden con:`,
    options: [
      tex`$\theta'=\omega,\quad\omega'=-\sin\theta$`,
      tex`$\theta'=-\sin\theta,\quad\omega'=\theta$`,
      tex`$\theta'=\omega,\quad\omega'=-\theta$`,
      tex`$\theta'=\sin\omega,\quad\omega'=-\theta$`
    ],
    correct: 0,
    explanation: tex`Con $\omega=\theta'$, $\omega'=\theta''=-\sin\theta$. La tercera opción es el péndulo linealizado.`
  },
  {
    q: tex`Para un sistema de $m$ ecuaciones, ¿cuántas evaluaciones del campo vectorial $\mathbf{f}$ requiere cada paso de RK4?`,
    options: [
      tex`$4$ (cada una devuelve un vector de $m$ componentes).`,
      tex`$4m$ evaluaciones del campo, una por componente y por etapa.`,
      tex`$m$.`,
      tex`$1$.`
    ],
    correct: 0,
    explanation: tex`Cada etapa $\mathbf{k}_i$ requiere una evaluación de $\mathbf{f}$, que calcula las $m$ componentes de una vez; en total, $4$ evaluaciones vectoriales por paso.`
  }
];
