# Ecuaciones Diferenciales — Curso 2026

Sitio web del curso (22 sesiones, 4 unidades): https://rubendariosantiago.github.io/curso-ED-2026/

<!-- Insignia DOI: se agrega tras el primer release en Zenodo (ver GUIA_ZENODO.md) -->

## Contenido
| Unidad | Sesiones |
|---|---|
| 1. ED de primer orden | 1 Conceptos básicos · 2 Separables · 3 Homogéneas · 4 Exactas · 5 Lineales y mezclas · 6 Bernoulli · 7 Aplicaciones |
| 2. ED de segundo orden | 8 Coef. constantes · 9 Coef. indeterminados · 10 Variación de parámetros · 11 Aplicaciones |
| 3. Sistemas de ED | 12 Sistemas de dos ED · 13 Sistemas n×n · 14 Métodos numéricos · 15 Métodos numéricos para sistemas · 16 Lagrange y Hamilton |
| 4. Transformada de Laplace | 17 Fundamentos · 18 Propiedades y solución de ED · 19 Escalones · 20 Impulsos y convolución · 21 Periódicas y sistemas · 22 Aplicaciones físicas |

Cada sesión incluye teoría, ejercicios resueltos, un script de Python, un prompt para IA y un quiz de 5 preguntas aleatorias.

## Cómo citar
Consulta `CITATION.cff` (GitHub muestra el botón *Cite this repository*). Con DOI de Zenodo:

> Santiago Acosta, R. D. (2026). *Ecuaciones Diferenciales. Curso 2026* (v1.0.0) [Material didáctico]. Zenodo. https://doi.org/10.5281/zenodo.XXXXXXX

(El DOI se completa tras el primer release; ver `GUIA_ZENODO.md`.)

## Licencias
Contenido (textos, ejercicios, figuras, preguntas): CC BY 4.0 (`LICENSE-CONTENIDO.md`). Código: MIT (`LICENSE`).

## Banco único de preguntas
`banco-preguntas/` contiene las 220 preguntas (22 × 10) en `banco_preguntas.json` (maestro), `.csv` (hojas de cálculo) y `.gift` (importar en Moodle: *Administración del curso → Banco de preguntas → Importar → GIFT*; no probado en una instalación real de Moodle).
Fuente de verdad: `assets/js/quiz-data/sesionN.js`. Tras editar un quiz, regenera con:

```bash
node tools/exportar_preguntas.js
```

## Estructura
```
index.html                 página principal
sesiones/sesionN.html      22 sesiones; img/ con figuras
assets/css/                base.css, components.css, quiz.css
assets/js/                 sessions-data.js (fuente única del índice), session-ui.js, quiz-engine.js, ...
assets/js/quiz-data/       sesionN.js: 10 preguntas por sesión
banco-preguntas/           exportación consolidada (generada)
tools/exportar_preguntas.js
CITATION.cff  .zenodo.json  LICENSE  LICENSE-CONTENIDO.md  GUIA_ZENODO.md
renombrar_sesiones.sh      migración de la numeración anterior (ver comentarios del script)
```

## Añadir o editar una sesión
Usar el prompt `PROMPT_elabora_sesion_v2.md`; registrar la sesión en `assets/js/sessions-data.js`, crear `sesiones/sesionN.html` y `assets/js/quiz-data/sesionN.js`, y regenerar el banco.

## Notas
Figuras `s1fig1–4, s3fig1–2, s5fig1–2, s6fig1–2, s7fig1–6, s10fig1` provienen del repositorio previo del autor (el script de renombrado las reubica).
