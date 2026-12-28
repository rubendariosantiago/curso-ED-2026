# Guía: obtener un DOI para el sitio con Zenodo

Resumen: Zenodo se conecta a GitHub; cada **release** que publiques en GitHub se archiva
como ZIP en Zenodo y recibe un DOI. Los pasos de abajo los haces tú (requieren tu cuenta
y aceptar términos de servicio); aquí está todo lo demás ya preparado.

> Nota: esta guía se basa en la documentación de Zenodo/GitHub consultada al preparar el
> paquete; el minteo del DOI no se pudo probar desde aquí. Ensaya primero en el *sandbox*.

## 0. Antes de empezar (una sola vez)
1. Abre `.zenodo.json` y `CITATION.cff` y completa lo marcado **REVISAR**:
   - Nombre completo. Formato Zenodo: `"Apellidos, Nombres"`.
   - **ORCID**. En `.zenodo.json` se agrega `"orcid": "0000-0002-1825-0097"` (solo el
     identificador) dentro del autor, junto con `"affiliation": "Tu institución"`.
     En `CITATION.cff` va la URL completa: `orcid: "https://orcid.org/0000-0002-1825-0097"`.
     (Los archivos vienen sin esas líneas a propósito: un valor falso rompería el archivado.
     Usa tu ORCID real; si no tienes, créalo gratis en https://orcid.org.)
   - Fecha `date-released` en `CITATION.cff`.
2. Confirma la licencia (contenido CC BY 4.0, código MIT; ver `LICENSE` y `LICENSE-CONTENIDO.md`).
3. Regenera el banco de preguntas si cambiaste algún quiz: `node tools/exportar_preguntas.js`.
4. Sube todo al repositorio `rubendariosantiago/curso-ED-2026` (rama principal).

## 1. (Recomendado) Ensayo en el sandbox
1. Entra a https://sandbox.zenodo.org e inicia sesión con GitHub.
2. En *Account → GitHub* activa el interruptor de `curso-ED-2026`.
3. Crea un release de prueba en GitHub (paso 3). Los DOI del sandbox (10.5072/…) no son reales.
4. Revisa que autores, ORCID y título aparezcan bien. Borra el ensayo si quieres.

## 2. Vincular Zenodo con GitHub (real)
1. Entra a https://zenodo.org → *Log in* → *Log in with GitHub* (puedes vincular tu ORCID después en *Account → Linked accounts*).
2. Autoriza la aplicación Zenodo en GitHub.
3. Ve a *Account → GitHub* (https://zenodo.org/account/settings/github/), pulsa *Sync now* y **activa el interruptor** del repositorio `curso-ED-2026`.
   Si el repo pertenece a una organización, la organización debe aprobar la app de Zenodo.

## 3. Crear el release en GitHub
1. En el repo: *Releases → Draft a new release*.
2. *Choose a tag*: escribe `v1.0.0` → *Create new tag on publish*.
3. Título: `v1.0.0 — Curso completo (22 sesiones)`; descripción: qué incluye.
4. *Publish release*. En 1–5 minutos Zenodo archiva el repo (aparece en *Account → GitHub* con una insignia).
   Si `.zenodo.json` o `CITATION.cff` son inválidos, el archivado falla: revisa el mensaje en Zenodo.

## 4. Revisar y publicar el registro
1. En Zenodo, *Upload → tu registro*. Verifica título, autores, ORCID, licencia, idioma.
2. Puedes editar metadatos en la web si algo falta (afecta solo ese registro; para que futuras versiones lo hereden, corrige `.zenodo.json`).
3. Dos DOI importantes:
   - **DOI de versión**: identifica exactamente `v1.0.0`.
   - **DOI de concepto** ("Cite all versions"): resuelve siempre a la última versión. **Este es el que conviene poner en el sitio y en publicaciones.**

## 5. Cerrar el círculo (el DOI no se conoce antes del release)
1. Copia el DOI de concepto (formato `10.5281/zenodo.NNNNNNN`).
2. Añade la insignia al `README.md`:
   `[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.NNNNNNN.svg)](https://doi.org/10.5281/zenodo.NNNNNNN)`
3. Descomenta `identifiers` en `CITATION.cff` y pega el DOI. Opcional: añade en `.zenodo.json`
   `{"identifier": "10.5281/zenodo.NNNNNNN", "relation": "isVersionOf", "scheme": "doi"}` dentro de `related_identifiers`.
4. Sube los cambios y publica el release `v1.0.1` (Zenodo creará una nueva versión bajo el mismo DOI de concepto).
5. Agrega en el pie de `index.html` la línea "DOI: …" si deseas mostrarla en el sitio.

## 6. Futuras versiones
- Cambia `version` (y `date-released`) en `CITATION.cff` y `.zenodo.json`, haz commit, crea un nuevo release (`v1.1.0`…). El DOI de concepto no cambia.

## Reglas que conviene recordar
- Si existen ambos archivos, Zenodo usa **solo `.zenodo.json`** para archivar; `CITATION.cff` alimenta el botón *Cite this repository* de GitHub. Mantén ambos sincronizados (título, versión, autores, licencia).
- Orden de prioridad de metadatos en Zenodo: `.zenodo.json` > `CITATION.cff` > LICENSE > datos del repo/release.
- Los DOI y los registros publicados en Zenodo no se pueden borrar fácilmente: revisa bien antes de publicar el release real.
- Zenodo archiva el contenido del repositorio en el momento del release, no el sitio ya renderizado.
