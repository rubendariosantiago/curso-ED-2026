/* Banco de preguntas — Sesión 7: Aplicaciones de ED de primer orden */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`Un fósil conserva el $25\,\%$ de su carbono-14 inicial. Si $t_{1/2}=5730$ años, su edad es:`,
    options: [
      tex`$11\,460$ años`,
      tex`$5\,730$ años`,
      tex`$17\,190$ años`,
      tex`$22\,920$ años`
    ],
    correct: 0,
    explanation: tex`$25\,\%=\left(\tfrac12\right)^2$, es decir, han transcurrido dos vidas medias: $2\times5730=11\,460$ años.`
  },
  {
    q: tex`En la cadena $A\to B\to C$ con $y(t)=\dfrac{\lambda_1N_0}{\lambda_2-\lambda_1}\left(e^{-\lambda_1t}-e^{-\lambda_2t}\right)$, ¿en qué instante alcanza $B$ su máximo?`,
    options: [
      tex`$t_{\max}=\dfrac{\ln(\lambda_2/\lambda_1)}{\lambda_2-\lambda_1}$`,
      tex`$t_{\max}=\dfrac{\lambda_1+\lambda_2}{2}$`,
      tex`$t_{\max}=\dfrac{\ln(\lambda_1\lambda_2)}{\lambda_1}$`,
      tex`$t_{\max}=\dfrac{1}{\lambda_1-\lambda_2}$`
    ],
    correct: 0,
    explanation: tex`Derivando e igualando a cero, $\lambda_1e^{-\lambda_1t}=\lambda_2e^{-\lambda_2t}$, de donde $e^{(\lambda_2-\lambda_1)t}=\lambda_2/\lambda_1$. Con $\lambda_1=0.4$ y $\lambda_2=0.1$ da $4.62$ h.`
  },
  {
    q: tex`Si el enfriamiento por radiación se modela con $\dfrac{dT}{dt}=-k(T-T_a)^3$ y se quiere tratar como ecuación de Bernoulli en $u=T-T_a$, ¿qué sustitución la linealiza?`,
    options: [
      tex`$v=u^{-2}$`,
      tex`$v=u^{-1}$`,
      tex`$v=u^{2}$`,
      tex`$v=\ln u$`
    ],
    correct: 0,
    explanation: tex`Con $n=3$, $v=u^{1-n}=u^{-2}$. (La ecuación también es separable y puede resolverse directamente.)`
  },
  {
    q: tex`Un modelo con efecto Allee cumple $\dfrac{dP}{dt}=0.05\,P(P-30)(150-P)$. Si $P(0)=25$, ¿qué ocurre a largo plazo?`,
    options: [
      tex`La población se extingue: $P\to0$.`,
      tex`Crece hasta estabilizarse en $150$.`,
      tex`Permanece constante en $25$.`,
      tex`Oscila entre $30$ y $150$.`
    ],
    correct: 0,
    explanation: tex`En $P=25$ los factores son $25\gt0$, $(25-30)\lt0$ y $125\gt0$, así que $P'\lt0$. La población decrece y, como no puede cruzar el equilibrio $P=0$, se extingue.`
  },
  {
    q: tex`Un tanque cilíndrico y un tanque cónico tienen el mismo orificio y la misma altura inicial. Al acercarse el nivel al fondo ($h\to0$), la rapidez de descenso $|dh/dt|$:`,
    options: [
      tex`Crece sin cota en el cono y disminuye en el cilindro.`,
      tex`Es igual en ambos.`,
      tex`Es mayor en el cilindro porque hay más agua sobre el orificio.`,
      tex`Se anula en ambos antes de llegar al fondo.`
    ],
    correct: 0,
    explanation: tex`En el cilindro $|h'|\propto\sqrt h\to0$. En el cono $A\propto h^2$ y $|h'|\propto h^{-3/2}\to\infty$: la superficie se reduce rápido y el mismo caudal baja el nivel mucho más.`
  },
  {
    q: tex`Si el vaciado de un depósito cumple $h(t)^{3/2}=8-0.02\,t$, ¿en qué tiempo queda vacío?`,
    options: [
      tex`$400$ s`,
      tex`$200$ s`,
      tex`$100$ s`,
      tex`$800$ s`
    ],
    correct: 0,
    explanation: tex`El depósito está vacío cuando $h=0$, es decir $8-0.02t=0$ y $t=8/0.02=400$ s.`
  },
  {
    q: tex`Una sustancia radiactiva tiene vida media de $10$ días. ¿Qué fracción de la cantidad inicial queda tras $30$ días?`,
    options: [
      tex`$\dfrac18=12.5\,\%$`,
      tex`$\dfrac13\approx33\,\%$`,
      tex`$\dfrac14=25\,\%$`,
      tex`$\dfrac1{30}\approx3.3\,\%$`
    ],
    correct: 0,
    explanation: tex`Han pasado $30/10=3$ vidas medias, y $\left(\tfrac12\right)^3=\tfrac18$. El decaimiento es exponencial, no lineal.`
  },
  {
    q: tex`En $\dfrac{dT}{dt}=-k(T-T_a)^2$, ¿cuáles son las unidades de $k$ si $T$ está en $^\circ$C y $t$ en minutos?`,
    options: [
      tex`$(^\circ\mathrm{C}\cdot\text{min})^{-1}$`,
      tex`$\text{min}^{-1}$`,
      tex`$^\circ\mathrm{C}/\text{min}$`,
      tex`$^\circ\mathrm{C}$`
    ],
    correct: 0,
    explanation: tex`Ambos lados deben tener unidades de $^\circ$C/min. Como $(T-T_a)^2$ tiene $^\circ\mathrm{C}^2$, $k$ debe tener $^\circ\mathrm{C}^{-1}\text{min}^{-1}$. En la ley de Newton lineal sí son $\text{min}^{-1}$.`
  },
  {
    q: tex`En un tanque cilíndrico que se vacía según la ley de Torricelli, ¿qué función de $h$ varía linealmente con el tiempo?`,
    options: [
      tex`$\sqrt h$`,
      tex`$h$`,
      tex`$h^2$`,
      tex`$\ln h$`
    ],
    correct: 0,
    explanation: tex`$A\,h'=-a\sqrt{2gh}$ con $A$ constante implica $h^{-1/2}dh=-c\,dt$, y al integrar $2\sqrt h=-ct+C$.`
  },
  {
    q: tex`En la cadena $A\to B\to C$ con $\lambda_1=0.4$ y $\lambda_2=0.1$, para tiempos grandes la masa de $B$ está dominada por:`,
    options: [
      tex`El término $e^{-0.1t}$, el decaimiento más lento.`,
      tex`El término $e^{-0.4t}$, el decaimiento más rápido.`,
      tex`Un valor constante.`,
      tex`Un crecimiento exponencial.`
    ],
    correct: 0,
    explanation: tex`En $y=\frac{400}{3}\left(e^{-0.1t}-e^{-0.4t}\right)$ el segundo término se extingue más rápido, así que para $t$ grande $y\approx\frac{400}{3}e^{-0.1t}$.`
  }
];
