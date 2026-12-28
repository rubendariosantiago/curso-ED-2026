#!/usr/bin/env bash
# ------------------------------------------------------------------
# Renumera las sesiones YA PUBLICADAS según el temario nuevo.
# Ejecútalo en la RAÍZ de tu repositorio (donde está la carpeta sesiones/)
# ANTES de copiar el contenido del paquete.
#
#   archivo actual      -> archivo nuevo      tema
#   sesion4.html        -> sesion5.html       ED lineales y mezclas
#   sesion5.html        -> sesion6.html       ED de Bernoulli
#   sesion6.html        -> sesion8.html       ED de 2.º orden, coeficientes constantes
#   sesion7.html        -> sesion9.html       Coeficientes indeterminados
#   sesion8.html        -> sesion10.html      Variación de parámetros
#   sesion9.html        -> sesion7.html       Aplicaciones de 1.er orden
#   sesion10.html       -> sesion11.html      Aplicaciones de 2.º orden
#   sesion11.html       -> sesion12.html      Sistemas de dos ED
#   sesion12.html       -> sesion13.html      Sistemas n×n y valores propios
#   sesion14.html       -> sesion15.html      Métodos numéricos para sistemas
#
# También renombra las figuras sNfigK.* de cada una (img/sNfig*) con el número nuevo.
# El cambio se hace en dos fases, para evitar colisiones (p. ej. 4->5 y 5->6).
# Los archivos que no existan se omiten con un aviso.
# NO toca sesion1-3 ni otros archivos (p. ej. un sesion13.html anterior, sesion15+).
# ------------------------------------------------------------------
set -e
[ -d sesiones ] || { echo "Ejecuta este script en la raíz del repositorio (no encuentro sesiones/)."; exit 1; }

TMP="sesiones/_renombrado_tmp"
rm -rf "$TMP"; mkdir -p "$TMP/img"

# formato  viejo:nuevo
PARES=(4:5 5:6 6:8 7:9 8:10 9:7 10:11 11:12 12:13 14:15)

# Fase 1: mover todo a la carpeta temporal con el nombre final
for par in "${PARES[@]}"; do
  v="${par%%:*}"; n="${par##*:}"
  if [ -f "sesiones/sesion$v.html" ]; then
    mv "sesiones/sesion$v.html" "$TMP/sesion$n.html"
  else
    echo "AVISO: no existe sesiones/sesion$v.html (se omite)"
  fi
  for f in sesiones/img/s${v}fig*; do
    [ -e "$f" ] || continue
    base="$(basename "$f")"
    mv "$f" "$TMP/img/s${n}${base#s$v}"
  done
done

# Fase 2: mover desde la carpeta temporal a su lugar definitivo
( cd "$TMP" && find . -type f ) | while read -r f; do
  f="${f#./}"
  mkdir -p "sesiones/$(dirname "$f")"
  if [ -e "sesiones/$f" ]; then
    # ya existe un archivo que NO es de los renombrados (p. ej. un sesion13.html anterior):
    # se respalda en lugar de sobrescribirlo
    mkdir -p sesiones/_respaldo
    mv "sesiones/$f" "sesiones/_respaldo/$(basename "$f")"
    echo "RESPALDO -> sesiones/_respaldo/$(basename "$f") (ya existía y no se sobrescribió)"
  fi
  mv "$TMP/$f" "sesiones/$f"
  echo "OK  -> sesiones/$f"
done
rm -rf "$TMP"

echo
echo "Listo. Ahora copia el contenido del paquete (combinando sesiones/img/)."
echo "Los archivos que ya existían con un nombre de destino (p. ej. un sesion13.html anterior)"
echo "quedaron en sesiones/_respaldo/: revísalos y muévelos a su número nuevo si corresponde."
