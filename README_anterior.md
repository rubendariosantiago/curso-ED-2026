# Ecuaciones Diferenciales 2026

Sitio del curso, publicado con GitHub Pages en
<https://rubendariosantiago.github.io/curso-ED-2026/>.

## Estructura

```
curso-ED-2026/
├── index.html                     Página de inicio (índice por unidades)
├── README.md
├── .nojekyll                      Evita que GitHub Pages procese el sitio con Jekyll
├── assets/
│   ├── css/
│   │   ├── base.css               Variables, tipografía, layout, tablas, impresión
│   │   ├── components.css         Cajas, ejercicios, código, navegación, índice
│   │   └── quiz.css               Autoevaluación
│   └── js/
│       ├── mathjax-config.js      Configuración de MathJax (antes de cargar MathJax)
│       ├── sessions-data.js       Lista de unidades y sesiones (única fuente de verdad)
│       ├── index-ui.js            Construye el índice en index.html
│       ├── session-ui.js          Navegación anterior/siguiente y botón "Copiar"
│       ├── quiz-engine.js         Motor del quiz (aleatoriedad, evaluación, MathJax)
│       └── quiz-data/
│           ├── _plantilla.js      Formato del banco de preguntas
│           └── sesionN.js         Banco de 10+ preguntas de cada sesión
└── sesiones/
    ├── _plantilla.html            Esqueleto para sesiones nuevas
    ├── sesion1.html … sesion22.html
    └── img/                       Figuras: sNfigK.png
```

Se conservan los nombres `sesionN.html` y la carpeta `sesiones/img/` para que
los enlaces y las imágenes ya publicados sigan funcionando.

## Agregar o migrar una sesión

1. Copia `sesiones/_plantilla.html` como `sesiones/sesionN.html` y sustituye los `{{...}}`.
2. Copia `assets/js/quiz-data/_plantilla.js` como `sesionN.js` y escribe las 10+ preguntas.
3. Edita `assets/js/sessions-data.js` (título y unidad de la sesión).
4. Guarda las figuras en `sesiones/img/sNfigK.png`.

## Probar en local

```
python -m http.server 8000
```

Abre <http://localhost:8000>. Abrir los archivos con doble clic también funciona,
pero un servidor local reproduce mejor el comportamiento de GitHub Pages.

## Migrar las sesiones existentes

Por cada sesión: quitar el bloque `<style>` y los `<script>` incrustados,
enlazar los CSS/JS compartidos como en `sesion8.html` y mover `questionsPool`
a `assets/js/quiz-data/sesionN.js`. Si el HTML antiguo usa clases distintas a
las de `components.css`, ajusta el HTML (no el CSS) para mantener un solo estilo.

## Renumeración de sesiones (hacer ANTES de copiar el paquete)

El temario nuevo cambió la numeración de las sesiones ya publicadas:

| Archivo publicado | Nuevo archivo | Tema |
|-------------------|---------------|------|
| (nueva) | sesion4.html | ED exactas |
| sesion4.html | sesion5.html | ED lineales y mezclas |
| sesion5.html | sesion6.html | ED de Bernoulli |
| sesion9.html | sesion7.html | Aplicaciones de primer orden |
| sesion6.html | sesion8.html | ED de segundo orden, coeficientes constantes |
| sesion7.html | sesion9.html | Coeficientes indeterminados |
| sesion8.html | sesion10.html | Variación de parámetros |
| sesion10.html | sesion11.html | Aplicaciones de segundo orden |
| sesion11.html | sesion12.html | Sistemas de dos ED |
| sesion12.html | sesion13.html | Sistemas n×n y valores propios |
| (nueva) | sesion14.html | Métodos numéricos para ED |
| sesion14.html | sesion15.html | Métodos numéricos para sistemas |

Las figuras siguen el número nuevo (`sNfigK.png`). El script `renombrar_sesiones.sh`
hace el cambio en dos fases (sin colisiones) para los HTML y sus figuras, y respalda en
`sesiones/_respaldo/` cualquier archivo ajeno que ya ocupe un nombre de destino.
Ejecútalo en la raíz de tu repositorio y después copia el contenido del paquete.

## Figuras

Las figuras antiguas se conservan al renombrarlas con el script; el paquete trae las que se
generan con el script de Python de cada sesión (`s1fig5`, `s2fig1`, `s3fig3`, `s4fig1`, `s5fig3`,
`s6fig3`, `s7fig7`, `s8fig1`, `s9fig1`, `s11fig1`, `s12fig1`, `s13fig1`, `s14fig1`, `s15fig1`, `s16fig1`, `s17fig1`, `s18fig1`, `s19fig1`, `s20fig1`, `s21fig1`, `s22fig1`).
**Combina** la carpeta `sesiones/img/` en lugar de reemplazarla.

## Notación unificada

En las sesiones 8, 9 y 11 se usa $m x'' + c x' + k x = F$, con $\delta = c/2m$ y $\omega_0=\sqrt{k/m}$.
En sistemas, $T$ y $D$ son la traza y el determinante, y $\lambda$ los valores propios.

## Estado de la migración

| Sesión | Estado |
|--------|--------|
| 1–22 | Migradas, corregidas o escritas con el prompt v2 (curso completo) |
