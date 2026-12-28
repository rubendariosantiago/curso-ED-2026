/* Banco de preguntas — Sesión 13: Sistemas n×n, valores y vectores propios */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`¿Cuál es la dimensión del espacio de soluciones de $\mathbf{X}'=\mathbf{A}\mathbf{X}$ con $\mathbf{A}$ de $n\times n$?`,
    options: [
      tex`$n$`,
      tex`$n^2$`,
      tex`$2n$`,
      tex`$1$`
    ],
    correct: 0,
    explanation: tex`Hay $n$ condiciones iniciales independientes $\mathbf{X}(t_0)$, y por unicidad cada una determina una solución: el espacio de soluciones tiene dimensión $n$.`
  },
  {
    q: tex`Los valores propios de $\mathbf{A}$ son las raíces de:`,
    options: [
      tex`$\det(\mathbf{A}-\lambda\mathbf{I})=0$`,
      tex`$\det(\mathbf{A})-\lambda=0$`,
      tex`$\mathbf{A}-\lambda=\mathbf{0}$`,
      tex`$\operatorname{tr}(\mathbf{A})=\lambda$`
    ],
    correct: 0,
    explanation: tex`$(\mathbf{A}-\lambda\mathbf{I})\mathbf{v}=\mathbf{0}$ tiene solución no trivial solo si la matriz es singular. Restar un escalar a una matriz no está definido.`
  },
  {
    q: tex`Si $\mathbf{A}$ tiene valores propios reales distintos $\lambda_1,\lambda_2$ con vectores propios $\mathbf{v}_1,\mathbf{v}_2$, la solución general es:`,
    options: [
      tex`$c_1\mathbf{v}_1e^{\lambda_1t}+c_2\mathbf{v}_2e^{\lambda_2t}$`,
      tex`$c_1\mathbf{v}_1e^{\lambda_2t}+c_2\mathbf{v}_2e^{\lambda_1t}$`,
      tex`$(c_1\mathbf{v}_1+c_2\mathbf{v}_2)\,e^{(\lambda_1+\lambda_2)t}$`,
      tex`$c_1\mathbf{v}_1+c_2\mathbf{v}_2$`
    ],
    correct: 0,
    explanation: tex`Cada par $(\lambda_i,\mathbf{v}_i)$ aporta la solución $\mathbf{v}_ie^{\lambda_it}$; la solución general es su combinación lineal. Los exponentes no se mezclan.`
  },
  {
    q: tex`Para $\lambda=\alpha+i\beta$ con vector propio $\mathbf{v}=\mathbf{a}+i\mathbf{b}$, una solución real es:`,
    options: [
      tex`$e^{\alpha t}\big(\mathbf{a}\cos\beta t-\mathbf{b}\sin\beta t\big)$`,
      tex`$e^{\alpha t}\big(\mathbf{a}\cos\beta t+\mathbf{b}\sin\beta t\big)$`,
      tex`$e^{\beta t}\big(\mathbf{a}\cos\alpha t-\mathbf{b}\sin\alpha t\big)$`,
      tex`$\mathbf{v}\,e^{\lambda t}$`
    ],
    correct: 0,
    explanation: tex`La parte real de $(\mathbf{a}+i\mathbf{b})e^{\alpha t}(\cos\beta t+i\sin\beta t)$ es $e^{\alpha t}(\mathbf{a}\cos\beta t-\mathbf{b}\sin\beta t)$. La opción $\mathbf{v}e^{\lambda t}$ es compleja.`
  },
  {
    q: tex`Si $\lambda$ es un valor propio repetido con un solo vector propio $\mathbf{v}$, la segunda solución es $\mathbf{X}_2=(\mathbf{v}\,t+\mathbf{w})\,e^{\lambda t}$, donde $\mathbf{w}$ cumple:`,
    options: [
      tex`$(\mathbf{A}-\lambda\mathbf{I})\,\mathbf{w}=\mathbf{v}$`,
      tex`$(\mathbf{A}-\lambda\mathbf{I})\,\mathbf{w}=\mathbf{0}$`,
      tex`$\mathbf{A}\mathbf{w}=\mathbf{w}$`,
      tex`$\mathbf{w}=\mathbf{v}$`
    ],
    correct: 0,
    explanation: tex`Al exigir $\mathbf{X}_2'=\mathbf{A}\mathbf{X}_2$ resulta $\mathbf{v}=(\mathbf{A}-\lambda\mathbf{I})\mathbf{w}$. Si fuera $\mathbf{0}$, $\mathbf{w}$ sería otro vector propio, y no habría un caso defectuoso.`
  },
  {
    q: tex`El origen de $\mathbf{X}'=\mathbf{A}\mathbf{X}$ es asintóticamente estable si y solo si:`,
    options: [
      tex`Todos los valores propios de $\mathbf{A}$ tienen parte real negativa.`,
      tex`Todos los valores propios de $\mathbf{A}$ son reales.`,
      tex`Algún valor propio tiene parte real negativa.`,
      tex`$\det\mathbf{A}\gt0$.`
    ],
    correct: 0,
    explanation: tex`Cada término $e^{\lambda t}$ decae solo si $\operatorname{Re}\lambda\lt0$. Con $\det\mathbf{A}\gt0$ en $2\times2$ también hace falta $T\lt0$.`
  },
  {
    q: tex`Para $\mathbf{A}=\begin{pmatrix}-3&\sqrt2\\\sqrt2&-2\end{pmatrix}$, con $T=-5$ y $D=4$, el origen es:`,
    options: [
      tex`Un nodo estable.`,
      tex`Un punto silla.`,
      tex`Un foco estable.`,
      tex`Un centro.`
    ],
    correct: 0,
    explanation: tex`$D\gt0$ y $T^2-4D=25-16=9\gt0$ (valores propios reales, del mismo signo), con $T\lt0$: ambos negativos ($-1$ y $-4$), por lo que es un nodo estable.`
  },
  {
    q: tex`Si $\mathbf{A}$ es $2\times2$ con $T=0$ y $D\gt0$, el origen es:`,
    options: [
      tex`Un centro: órbitas cerradas.`,
      tex`Una espiral estable.`,
      tex`Un nodo inestable.`,
      tex`Un punto silla.`
    ],
    correct: 0,
    explanation: tex`$\lambda^2+D=0$ da $\lambda=\pm i\sqrt D$, imaginarios puros: soluciones periódicas sin amortiguamiento ni crecimiento.`
  },
  {
    q: tex`Los valores propios de $\mathbf{A}=\begin{pmatrix}1&2\\2&1\end{pmatrix}$ son $3$ y $-1$. El origen del sistema $\mathbf{X}'=\mathbf{A}\mathbf{X}$ es:`,
    options: [
      tex`Un punto silla.`,
      tex`Un nodo inestable.`,
      tex`Un nodo estable.`,
      tex`Un foco inestable.`
    ],
    correct: 0,
    explanation: tex`Valores propios reales de signos opuestos ($D=-3\lt0$): un modo crece ($e^{3t}$) y otro decae ($e^{-t}$), lo que define un punto silla.`
  },
  {
    q: tex`Para $\mathbf{X}''=\omega_0^2\begin{pmatrix}-2&1\\1&-2\end{pmatrix}\mathbf{X}$, las frecuencias de los modos normales son:`,
    options: [
      tex`$\omega_0$ y $\sqrt3\,\omega_0$`,
      tex`$\omega_0$ y $3\omega_0$`,
      tex`$\sqrt2\,\omega_0$ y $\sqrt3\,\omega_0$`,
      tex`$-\omega_0$ y $-3\omega_0$`
    ],
    correct: 0,
    explanation: tex`Los valores propios de la matriz son $-1$ y $-3$ (por $\omega_0^2$), y las frecuencias son $\omega=\sqrt{-\mu}$: $\omega_0$ y $\sqrt3\omega_0$. Los valores propios mismos no son frecuencias.`
  }
];
