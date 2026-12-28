/* Banco de preguntas — Sesión 17: Fundamentos de la transformada de Laplace */
const tex = String.raw;

window.questionsPool = [
  {
    q: tex`¿Cuál de las siguientes funciones NO tiene transformada de Laplace?`,
    options: [
      tex`$e^{t^2}$`,
      tex`$t^5e^{-t}\cos3t$`,
      tex`$\sin(2t)$`,
      tex`$e^{3t}$`
    ],
    correct: 0,
    explanation: tex`$e^{t^2}$ crece más rápido que cualquier $e^{kt}$: no es de orden exponencial y la integral $\int_0^\infty e^{t^2-st}dt$ diverge para todo $s$. Las otras son de orden exponencial.`
  },
  {
    q: tex`El valor de $\mathcal L\{t^3\}$ es:`,
    options: [
      tex`$\dfrac{6}{s^4}$`,
      tex`$\dfrac{1}{s^4}$`,
      tex`$\dfrac{3}{s^3}$`,
      tex`$\dfrac{6}{s^3}$`
    ],
    correct: 0,
    explanation: tex`$\mathcal L\{t^n\}=\dfrac{n!}{s^{n+1}}$, con $n=3$: $3!=6$ y $s^{4}$. Olvidar el factorial es un error muy frecuente.`
  },
  {
    q: tex`La transformada de $e^{-3t}$ es:`,
    options: [
      tex`$\dfrac{1}{s+3}$`,
      tex`$\dfrac{1}{s-3}$`,
      tex`$\dfrac{-3}{s}$`,
      tex`$\dfrac{3}{s+3}$`
    ],
    correct: 0,
    explanation: tex`$\mathcal L\{e^{at}\}=\dfrac1{s-a}$ con $a=-3$ da $\dfrac1{s+3}$, válida para $s\gt-3$.`
  },
  {
    q: tex`Para $\mathcal L\{\sin4t\}$ se obtiene:`,
    options: [
      tex`$\dfrac{4}{s^2+16}$`,
      tex`$\dfrac{s}{s^2+16}$`,
      tex`$\dfrac{4}{s^2-16}$`,
      tex`$\dfrac{1}{s^2+16}$`
    ],
    correct: 0,
    explanation: tex`$\mathcal L\{\sin at\}=\dfrac{a}{s^2+a^2}$, con $a=4$. El numerador $s$ pertenece al coseno, y el signo menos, a las funciones hiperbólicas.`
  },
  {
    q: tex`Usando $\sin^2t=\tfrac12(1-\cos2t)$, la transformada de $\sin^2t$ es:`,
    options: [
      tex`$\dfrac{2}{s\,(s^2+4)}$`,
      tex`$\dfrac{1}{s^2+1}$`,
      tex`$\dfrac{1}{2s}+\dfrac{s}{2(s^2+4)}$`,
      tex`$\left(\dfrac{1}{s^2+1}\right)^2$`
    ],
    correct: 0,
    explanation: tex`$\mathcal L\{\sin^2t\}=\dfrac1{2s}-\dfrac{s}{2(s^2+4)}=\dfrac{2}{s(s^2+4)}$. La última opción confunde la transformada de un producto con el producto de transformadas.`
  },
  {
    q: tex`La transformada inversa de $F(s)=\dfrac{2s+3}{s^2+1}$ es:`,
    options: [
      tex`$2\cos t+3\sin t$`,
      tex`$2\sin t+3\cos t$`,
      tex`$2\cos t+3\cos t$`,
      tex`$2e^{t}+3e^{-t}$`
    ],
    correct: 0,
    explanation: tex`Separando, $\dfrac{2s}{s^2+1}+\dfrac{3}{s^2+1}$: el primero es $2\cos t$ (numerador con $s$) y el segundo $3\sin t$ (numerador constante).`
  },
  {
    q: tex`La transformada inversa de $\dfrac{1}{s(s+2)}$ es:`,
    options: [
      tex`$\dfrac12\left(1-e^{-2t}\right)$`,
      tex`$\dfrac12\left(1+e^{-2t}\right)$`,
      tex`$1-e^{-2t}$`,
      tex`$\dfrac12\,e^{-2t}$`
    ],
    correct: 0,
    explanation: tex`$\dfrac1{s(s+2)}=\dfrac{1/2}{s}-\dfrac{1/2}{s+2}$, y al antitransformar resulta $\tfrac12-\tfrac12e^{-2t}$. Se verifica con $f(0)=0$.`
  },
  {
    q: tex`Para $f(t)=\sqrt t$, ¿cuánto vale $\mathcal L\{f\}$?`,
    options: [
      tex`$\dfrac{\sqrt\pi}{2\,s^{3/2}}$`,
      tex`$\dfrac{\sqrt\pi}{s^{1/2}}$`,
      tex`$\dfrac{1}{s^{3/2}}$`,
      tex`$\dfrac{2}{3\,s^{3/2}}$`
    ],
    correct: 0,
    explanation: tex`$\mathcal L\{t^\alpha\}=\dfrac{\Gamma(\alpha+1)}{s^{\alpha+1}}$, con $\alpha=\tfrac12$ y $\Gamma(\tfrac32)=\tfrac{\sqrt\pi}{2}$. La segunda opción corresponde a $t^{-1/2}$ (salvo un factor).`
  },
  {
    q: tex`Con $F(s)=\dfrac{s+4}{s^2(s+2)}$, el coeficiente del término $\dfrac{1}{s^2}$ en las fracciones parciales es:`,
    options: [
      tex`$2$`,
      tex`$-\tfrac12$`,
      tex`$\tfrac12$`,
      tex`$4$`
    ],
    correct: 0,
    explanation: tex`Cubriendo $s^2$ y evaluando el resto en $s=0$: $\dfrac{0+4}{0+2}=2$. Los otros coeficientes son $A=-\tfrac12$ y $C=\tfrac12$.`
  },
  {
    q: tex`¿Cuál de las siguientes afirmaciones es FALSA?`,
    options: [
      tex`$\mathcal L\{f(t)\,g(t)\}=F(s)\,G(s)$.`,
      tex`$\mathcal L\{af+bg\}=aF+bG$.`,
      tex`Si $f$ es de orden exponencial, $F(s)\to0$ cuando $s\to\infty$.`,
      tex`$\mathcal L^{-1}\{aF+bG\}=af+bg$.`
    ],
    correct: 0,
    explanation: tex`La transformada es lineal, pero no multiplicativa. $F(s)G(s)$ es la transformada de la convolución $f*g$, no del producto $fg$ (sesión 20).`
  }
];
