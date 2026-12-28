/* Banco de preguntas — Sesión 11: Aplicaciones de ED de segundo orden */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`Un sistema masa-resorte tiene $m=1$ kg, $k=9$ N/m y $c=6$ N·s/m. ¿Cuál es su régimen de amortiguamiento?`,
    options: [
      tex`Críticamente amortiguado.`,
      tex`Subamortiguado.`,
      tex`Sobreamortiguado.`,
      tex`No amortiguado.`
    ],
    correct: 0,
    explanation: tex`$c^2-4mk=36-36=0$. La raíz doble es $r=-3$, que corresponde al caso crítico.`
  },
  {
    q: tex`En la analogía entre un sistema mecánico y un circuito RLC en serie, ¿qué elemento eléctrico equivale a la constante del resorte $k$?`,
    options: [
      tex`El recíproco de la capacitancia, $1/C$.`,
      tex`La inductancia $L$.`,
      tex`La resistencia $R$.`,
      tex`El voltaje $E(t)$.`
    ],
    correct: 0,
    explanation: tex`En $Lq''+Rq'+\frac1Cq=E$: $L\leftrightarrow m$, $R\leftrightarrow c$, $1/C\leftrightarrow k$ y $E\leftrightarrow F$.`
  },
  {
    q: tex`¿Bajo qué condiciones se produce resonancia pura en $mx''+cx'+kx=F_0\cos\gamma t$?`,
    options: [
      tex`Con $c=0$ y $\gamma=\sqrt{k/m}$.`,
      tex`Cuando $c\to\infty$.`,
      tex`Cuando $m=0$.`,
      tex`Cuando $F$ es constante en el tiempo.`
    ],
    correct: 0,
    explanation: tex`Sin amortiguamiento y con la frecuencia externa igual a la natural, la solución particular contiene un factor $t$, y la amplitud crece sin cota.`
  },
  {
    q: tex`Un objeto pesa $16$ lb en el sistema inglés. ¿Qué masa debe usarse en la ecuación diferencial?`,
    options: [
      tex`$0.5$ slug`,
      tex`$16$ slugs`,
      tex`$2$ slugs`,
      tex`$32$ slugs`
    ],
    correct: 0,
    explanation: tex`$m=W/g=16/32=0.5$ slug. Usar el peso como masa es un error muy común.`
  },
  {
    q: tex`En un circuito RLC con $R\gt0$ alimentado por una fuente sinusoidal, ¿qué ocurre con $q_c(t)$ cuando $t\to\infty$?`,
    options: [
      tex`Tiende a cero exponencialmente (término transitorio).`,
      tex`Crece sin límite.`,
      tex`Se convierte en la respuesta estacionaria.`,
      tex`Permanece constante.`
    ],
    correct: 0,
    explanation: tex`Con $R\gt0$ las raíces características tienen parte real negativa, así que $q_c\to0$. Lo que perdura es $q_p$, la respuesta estacionaria.`
  },
  {
    q: tex`Un péndulo simple de longitud $L=9.8$ m oscila con ángulos pequeños ($g=9.8$ m/s²). Su periodo es:`,
    options: [
      tex`$T=2\pi$ s`,
      tex`$T=\pi$ s`,
      tex`$T=2\pi\cdot9.8$ s`,
      tex`$T=1$ s`
    ],
    correct: 0,
    explanation: tex`La ecuación linealizada $\theta''+\frac gL\theta=0$ da $\omega_0=\sqrt{g/L}=1$ rad/s y $T=2\pi/\omega_0=2\pi$ s.`
  },
  {
    q: tex`Para $x''+2x'+5x=10\cos\omega t$, ¿para qué frecuencia es máxima la amplitud estacionaria?`,
    options: [
      tex`$\omega=\sqrt3$`,
      tex`$\omega=\sqrt5$`,
      tex`$\omega=2$`,
      tex`$\omega=1$`
    ],
    correct: 0,
    explanation: tex`$\omega_r=\sqrt{\omega_0^2-2\delta^2}=\sqrt{5-2}=\sqrt3$. La frecuencia natural $\sqrt5$ no coincide con la de máxima respuesta cuando hay amortiguamiento.`
  },
  {
    q: tex`En el sistema anterior, ¿cuál es el valor máximo de la amplitud estacionaria?`,
    options: [
      tex`$2.5$ m`,
      tex`$2$ m`,
      tex`$\sqrt5$ m`,
      tex`$10$ m`
    ],
    correct: 0,
    explanation: tex`En $\omega=\sqrt3$: $A=\dfrac{10}{\sqrt{(5-3)^2+4\cdot3}}=\dfrac{10}{4}=2.5$ m. La deformación estática es $F_0/k=2$ m.`
  },
  {
    q: tex`En un resorte vertical, ¿por qué el peso $mg$ no aparece en $mx''+cx'+kx=F(t)$?`,
    options: [
      tex`Porque $x$ se mide desde la posición de equilibrio, donde $mg=ks$ y la gravedad se cancela.`,
      tex`Porque el peso es despreciable frente a la fuerza del resorte.`,
      tex`Porque la gravedad no actúa sobre cuerpos unidos a resortes.`,
      tex`Porque el amortiguador compensa el peso.`
    ],
    correct: 0,
    explanation: tex`Si $s$ es el alargamiento estático, la fuerza neta sobre la masa es $mg-k(s+x)=-kx$, porque $mg=ks$. Por eso la gravedad desaparece de la ecuación.`
  },
  {
    q: tex`Para $x''+2x'+5x=0$, ¿cuál es la frecuencia angular $\omega_d$ de la oscilación amortiguada?`,
    options: [
      tex`$2$ rad/s`,
      tex`$\sqrt5$ rad/s`,
      tex`$1$ rad/s`,
      tex`$5$ rad/s`
    ],
    correct: 0,
    explanation: tex`Las raíces son $-1\pm2i$, de modo que $\omega_d=2$. También $\omega_d=\sqrt{\omega_0^2-\delta^2}=\sqrt{5-1}=2$.`
  }
];
