# Traspaso: animaciones de la presentación (para Gemini / Antigravity)

Copiá todo lo que está debajo de la línea como prompt.

---

Sos el agente que termina de poner animaciones (GIF) en una presentación de Google Slides de un TP de FIUBA (Redes): «Red WAN regional para Smart Rail».

- Presentación (pptx abierto en Google Slides, la edita Facu desde Chrome):
  https://docs.google.com/presentation/d/1Jh-1YjOMriSHvmiZNzc0y7c9894x8JrI/edit
- Carpeta de Drive con los GIF ya subidos: «Smart Rail · animaciones»
  (https://drive.google.com/drive/folders/1HD6UF-rNA_jmnBO1TXoreFujBb0oV6JB).
- Repo local: `c:\Users\FacuS\Desktop\Sora\Projects\SmartRail`.
  - GIF finales a 25 fps: `content\animaciones\25fps\`.
  - Fuentes de cada animación (HTML con `window.renderAt(t)` y `window.DURATION`), grabador y datos:
    `content\animaciones\fuentes\` (leé `SPEC.md` primero).
  - Grabar: `node record.mjs <pagina>.html <nombre>` (desde `fuentes\`; escribe `out\<nombre>-frames\` y MP4/GIF).
  - GIF para una diapositiva: `bash slidegif.sh <nombre> <salida.gif> "crop=1920:H:0:Y"` (25 fps, 960 px de ancho).
    Hace falta `pip install imageio-ffmpeg` y Chrome en `C:/Program Files/Google/Chrome/Application/chrome.exe`.

## Regla de Facu
Ninguna diapositiva comparte animación con otra. Cada GIF tiene que llenar exactamente el recuadro de su diapositiva (sin bandas): se recorta al aspecto del recuadro antes de insertarlo.

## Cómo insertar en Slides (no hay input de archivo; se usa el selector de Drive)
Insertar › Imagen › Drive y Fotos › buscar el nombre exacto › clic en la miniatura. Para cambiar una ya puesta:
seleccionarla › «Reemplazar imagen» › Drive y Fotos. OJO: «Reemplazar imagen» conserva el recorte de la imagen vieja; si el aspecto cambia, borrar la vieja (Supr) e insertar la nueva. Cuidado de no tildar «Sombra paralela» en el panel. Después «Opciones de formato» › Tamaño (alto, con relación de aspecto bloqueada) y Posición (X, Y) en pulgadas:

| Diapositiva | Recuadro | Alto | X | Y |
|---|---|---|---|---|
| 4, 15, 18 (figura con texto al costado, aspecto 2,04) | gris | 3,889 | 1,111 | 2,128 |
| 8, 19, 24 (recuadro de video, aspecto 2,01) | oscuro | 3,878 | 1,111 | 2,128 |
| 22 (aspecto 3,07; el GIF va centrado) | gris | 3,689 | 3,498 | 2,128 |
| 7 (dos GIF, uno bajo cada título) | — | 3,3 | 1,937 y 7,77 | 2,55 |

## Estado
Hecho en la presentación:
- 4: `diapo04-esquema-25fps.gif` (esquema del ramal visto desde arriba).
- 7: `diapo07-retiro-25fps.gif` y `diapo07-campana-25fps.gif`.
- 8: `diapo08-recorrido-25fps.gif` (insertado, pero ESA versión subida a Drive es anterior al último ajuste: reemplazarla por la de `25fps\diapo08-recorrido-25fps.gif` del repo, que mueve la etiqueta de Retiro y el panel del contador dentro del recorte).
- 15: tiene la versión de 12 fps con bandas; reemplazar por `diapo15-estrella-doble-25fps.gif` y volver a fijar alto 3,889, X 1,111, Y 2,128.
- 19: tiene la versión de 12 fps; reemplazar por `diapo19-paso-a-nivel-25fps.gif`.
- 22: tiene la versión de 12 fps; reemplazar por `diapo22-normal-vs-caida-25fps.gif`.

Pendiente:
1. ~~Diapo 24~~ HECHO (27/11): ya tiene `diapo24-falla-25fps.gif` llenando el recuadro. Nota original: sacar la animación vieja (mapa satelital con arcos, Facu la rechazó) y poner la nueva `25fps\diapo24-falla-25fps.gif` (esquema de red: sedes abajo, nubes «Red MPLS» e «Internet» arriba; corte del MPLS de Campana y después cae Retiro y Rosario toma el control). Hay que subirla a Drive primero. Si pesa más de ~7 MB, rearmarla con `W=880` o menos colores.
2. **Diapo 18:** necesita una animación PROPIA, distinta del tren de la 19. Un agente estaba haciendo `fig18-gabinete.html` (gabinete de borde en corte isométrico: controlador SIL de solo lectura, switch, computador de borde, router 5G, sensores LoRaWAN; subida por fibra a la estación —37 cercanos, A1— o por 5G/VPN al CCO —156 lejanos, A4—; evento de cámara de 4 Mbps). Si no está en `fuentes\`, hacerla desde cero siguiendo `SPEC.md`, aspecto 2,04 (contenido en 1920×941). Hasta entonces la 18 tiene el GIF del tren: reemplazarlo.
3. Revisar que todas se vean en «Presentación de diapositivas» y que ninguna tape el pie de figura.
4. En Drive quedaron GIF viejos sin uso (`diapo07-andenes.gif`, los de 12 fps sin «-25fps»): mandarlos a la papelera solo si Facu lo confirma.

No commitees ni publiques nada; Facu revisa con `git diff`.

## Actualización 27/11 (mañana)
- 15: nueva animación esquemática `diapo15-estrella-30fps.gif` (fuente `fig15-estrella.html`), insertada.
- 19: nueva `diapo19-tren-30fps.gif` (fuente `fig19-tren.html`: regla de distancia, registro de eventos, corte de red), insertada.
- 24: `diapo24-falla-30fps.gif`, insertada.
- Textos laterales reescritos en 8, 19 y 24 (antes eran notas de producción) y pie de la 7.
- Falta: diapositiva 18 con animación propia (`fig18-gabinete.html`, gabinete de borde) y reemplazar la 22 por la de 25 fps.
