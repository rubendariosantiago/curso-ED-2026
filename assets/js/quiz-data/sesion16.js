/* Banco de preguntas — Sesión 16: Lagrange y Hamilton */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`La ecuación de Euler-Lagrange para una coordenada generalizada $q$, sin fuerzas no conservativas, es:`,
    options: [
      tex`$\dfrac{d}{dt}\!\left(\dfrac{\partial L}{\partial\dot q}\right)-\dfrac{\partial L}{\partial q}=0$`,
      tex`$\dfrac{\partial L}{\partial\dot q}+\dfrac{\partial L}{\partial q}=0$`,
      tex`$\dfrac{d}{dt}\!\left(\dfrac{\partial L}{\partial q}\right)-\dfrac{\partial L}{\partial\dot q}=0$`,
      tex`$\dot q=\dfrac{\partial L}{\partial p}$`
    ],
    correct: 0,
    explanation: tex`Surge de exigir que la acción $\int L\,dt$ sea estacionaria. Las derivadas se aplican en este orden: $\partial L/\partial\dot q$ primero y luego $d/dt$. La tercera opción intercambia los papeles de $q$ y $\dot q$.`
  },
  {
    q: tex`El hamiltoniano se obtiene del Lagrangiano mediante:`,
    options: [
      tex`$H=\sum_ip_i\dot q_i-L$, con $\dot q_i$ expresado en función de $p_i$.`,
      tex`$H=T-V$.`,
      tex`$H=L-\sum_ip_i\dot q_i$.`,
      tex`$H=\partial L/\partial t$.`
    ],
    correct: 0,
    explanation: tex`Es la transformada de Legendre. Si $\dot q_i$ no se reemplaza por su expresión en términos de $p_i$, $H$ queda en función de las velocidades, que es un error frecuente.`
  },
  {
    q: tex`Las ecuaciones canónicas de Hamilton son:`,
    options: [
      tex`$\dot q_i=\dfrac{\partial H}{\partial p_i}$, $\quad\dot p_i=-\dfrac{\partial H}{\partial q_i}$`,
      tex`$\dot q_i=\dfrac{\partial H}{\partial q_i}$, $\quad\dot p_i=\dfrac{\partial H}{\partial p_i}$`,
      tex`$\dot q_i=-\dfrac{\partial H}{\partial p_i}$, $\quad\dot p_i=\dfrac{\partial H}{\partial q_i}$`,
      tex`$\ddot q_i=-\dfrac{\partial H}{\partial q_i}$`
    ],
    correct: 0,
    explanation: tex`Hay un solo signo negativo, en la ecuación del momento. Para $H=\frac{p^2}{2m}+V(q)$ resulta $\dot q=p/m$ y $\dot p=-V'(q)$, es decir, la ley de Newton.`
  },
  {
    q: tex`Para el péndulo doble linealizado (masas $m$, longitudes $l$), la ecuación para $\lambda=\omega^2/\omega_0^2$ es $\lambda^2-4\lambda+2=0$. Las frecuencias normales son:`,
    options: [
      tex`$\omega=\sqrt{2\mp\sqrt2}\;\sqrt{g/l}$`,
      tex`$\omega=(2\mp\sqrt2)\sqrt{g/l}$`,
      tex`$\omega=\sqrt{g/l}$ y $\omega=\sqrt{2g/l}$`,
      tex`$\omega=\sqrt{4\mp2}\;\sqrt{g/l}$`
    ],
    correct: 0,
    explanation: tex`Las raíces son $\lambda=2\mp\sqrt2$ y $\omega=\sqrt\lambda\,\omega_0$, o sea $0.765\,\omega_0$ y $1.848\,\omega_0$. La segunda opción olvida la raíz cuadrada.`
  },
  {
    q: tex`En una partícula con potencial central, $L$ no depende de $\theta$. ¿Qué implica?`,
    options: [
      tex`$p_\theta=mr^2\dot\theta$ se conserva (momento angular).`,
      tex`$p_r$ se conserva.`,
      tex`La energía no se conserva.`,
      tex`La órbita es siempre circular.`
    ],
    correct: 0,
    explanation: tex`Si $L$ no contiene a $q_k$, entonces $\dot p_k=\partial L/\partial q_k=0$. Para $\theta$ cíclica, el momento conjugado es el momento angular.`
  },
  {
    q: tex`Para el péndulo simple con $H=\dfrac{p^2}{2ml^2}-mgl\cos\theta$, la ecuación para el momento es:`,
    options: [
      tex`$\dot p=-mgl\sin\theta$`,
      tex`$\dot p=mgl\sin\theta$`,
      tex`$\dot p=\dfrac{p}{ml^2}$`,
      tex`$\dot p=-mgl\cos\theta$`
    ],
    correct: 0,
    explanation: tex`$\dot p=-\partial H/\partial\theta=-mgl\sin\theta$. La tercera opción es $\dot\theta$.`
  },
  {
    q: tex`Linealizando el péndulo simple cerca de la posición vertical invertida ($\theta=\pi$), los valores propios son:`,
    options: [
      tex`$\pm\sqrt{g/l}$ (reales): punto silla, equilibrio inestable.`,
      tex`$\pm i\sqrt{g/l}$: centro.`,
      tex`$-\sqrt{g/l}$ doble: nodo estable.`,
      tex`$0$ doble.`
    ],
    correct: 0,
    explanation: tex`Con $\theta=\pi+\varepsilon$ se tiene $\ddot\varepsilon\approx+\frac gl\varepsilon$, que tiene soluciones $e^{\pm\sqrt{g/l}\,t}$: un modo crece y otro decae. En $\theta=0$ resulta $\ddot\theta=-\frac gl\theta$ y un centro.`
  },
  {
    q: tex`Una cuenta en un aro de radio $R$ que gira con velocidad $\Omega$ obedece $\ddot\theta=\sin\theta\,(\Omega^2\cos\theta-g/R)$. Si $\Omega^2\gt g/R$, ¿qué ocurre con el equilibrio inferior $\theta=0$?`,
    options: [
      tex`Se vuelve inestable y aparecen dos equilibrios estables en $\cos\theta^*=\dfrac{g}{R\Omega^2}$.`,
      tex`Sigue siendo estable y no aparecen otros equilibrios.`,
      tex`Desaparece, y la cuenta cae al punto superior.`,
      tex`Se convierte en un centro para cualquier $\Omega$.`
    ],
    correct: 0,
    explanation: tex`$f'(0)=\Omega^2-g/R\gt0$ indica inestabilidad (un valor propio real positivo). El equilibrio se bifurca (horquilla) en los dos puntos simétricos $\pm\theta^*$, donde $f'(\theta^*)=-\Omega^2\sin^2\theta^*\lt0$.`
  },
  {
    q: tex`En la cuenta del aro giratorio, ¿por qué $H\neq T+V$ aunque $H$ se conserva?`,
    options: [
      tex`Porque la ligadura depende del tiempo, y $T$ contiene un término ($\tfrac12mR^2\Omega^2\sin^2\theta$) que no es cuadrático en $\dot\theta$.`,
      tex`Porque el aro tiene fricción y disipa la energía.`,
      tex`Porque $H$ siempre difiere de $T+V$.`,
      tex`Porque el momento conjugado no está definido.`
    ],
    correct: 0,
    explanation: tex`$H=T+V$ solo si $T$ es cuadrática homogénea en las velocidades y las ligaduras no dependen del tiempo. Aquí $H$ se conserva (porque $L$ no depende explícitamente de $t$), pero la energía total $T+V$ no.`
  },
  {
    q: tex`Para el oscilador $H=\tfrac12(p^2+q^2)$ con paso $h$, Euler explícito multiplica la energía en cada paso por:`,
    options: [
      tex`$1+h^2$: crece sin límite.`,
      tex`$1$: la conserva exactamente.`,
      tex`$1-h^2$: la disipa.`,
      tex`$1+h$.`
    ],
    correct: 0,
    explanation: tex`$(q+hp)^2+(p-hq)^2=(1+h^2)(q^2+p^2)$. El método simpléctico, en cambio, conserva exactamente la forma $\tfrac12(p^2+q^2-hqp)$, y la energía real solo oscila.`
  }
];
