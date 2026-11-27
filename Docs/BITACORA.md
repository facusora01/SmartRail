# Bitácora

## 2026-11-27 (tarde) · Animaciones terminadas en Slides

**Qué se hizo**
- Animaciones finales a 30 fps insertadas en la presentación: 4 (diagrama de línea), 7 (andenes), 8 (recorrido satelital en 2,01:1), 15 (estrella doble), 18 (conexión de un paso a nivel a la WAN, A1/A4), 19 (tren, la barrera no depende de la red), 22 (día normal y caída del MPLS), 24 (corte del MPLS y caída de Retiro) y 29 (cierre: una WAN con QoS y respaldo).
- Borrados los recuadros de relleno debajo de cada animación; textos laterales y pies reescritos para explicar lo que se ve.
- GIF viejos mandados a la papelera de Drive; en `content/animaciones/25fps/` quedan solo los que se usan.

**Decisiones de Facu**
- Foco en la WAN (no en SCADA, LoRa ni el controlador SIL). Ninguna diapositiva repite animación. Cada GIF llena su recuadro.

**Por dónde seguir**
- Revisar la presentación en modo presentador. El pptx muestra «Hay cambios no guardados en Drive» (Slides sigue sincronizando con el .pptx).

## 2026-11-27 · Animaciones para la presentación

**Qué se hizo**
- Animaciones (HTML deterministas grabadas a MP4/GIF) para las diapositivas 4, 7, 8, 15, 18/19, 22 y 24 de la presentación de Google Slides. Fuentes, grabador (`record.mjs`) y datos en `content/animaciones/fuentes/`; GIF finales a 25 fps en `content/animaciones/25fps/`.
- Datos reales: traza del ramal desde la relación OSM 7549995 (312,8 km) y 193 pasos a nivel (35 protegidos, 10 sin barrera, 148 sin dato) agrupando cruces a menos de 30 m; mosaico satelital Esri.
- GIF subidos a la carpeta de Drive «Smart Rail · animaciones» e insertados en Slides con el selector de Drive (la presentación es de Joaquín; el conector no puede editarla).

**Decisiones de Facu**
- Imágenes simples, con poca información; animaciones en vez de fotos.
- Ninguna diapositiva comparte animación; cada GIF llena su recuadro sin bandas.
- La 4 lleva un esquema visto desde arriba (no el satélite, que queda en la 8). La 24 se rehizo como esquema de red. Más fluidez: 25 fps.

**Qué se probó**
- Cuadros de cada animación revisados; inserción y posición verificadas en Slides para 4, 7, 8, 15, 18, 19, 22 y 24 (versiones intermedias).

**Por dónde seguir**
- `content/animaciones/HANDOFF-GEMINI.md`: reemplazos a 25 fps pendientes (8, 15, 19, 22), la 24 nueva y la animación propia de la 18.

## 2026-11-26 · Versión condensada y simulación 5

**Qué se hizo**
- Se exportó la pestaña «Versión condensada» del documento del Drive a `content/version-condensada.md`.
- Portal (`site/index.html`): hero, KPI (194,7 Mbps; CAPEX de pasos a nivel USD 2,78 M y 3,65 M a 3 años), tablas 4, 4.2, 6 y 6.1 con el cuarto acceso, 8.2 con DSCP y CS6, 8.3 con hub Rosario y AS por sede, diagnóstico sin Talleres, costos de pasos a nivel con el switch de USD 90 y estado del TP al día. Se sumaron 8.4, 8.5.1, 8.5.2, 8.6, 9 y 11.
- Simulación 1: reescritos los datos de todas las paradas; las subestaciones pasan a ser tramos de pasos a nivel y se quitó Talleres.
- Simulación 4: sin Talleres, Retiro como clúster y fallback a Rosario.
- Simulaciones 2 y 3: banner de versión anterior (no se rehicieron).
- Simulación 5 nueva (`site/SmartRail-5-Sistema-en-vivo.html`), enlazada desde el portal y validada en el workflow.
- Se creó `Docs/`.

**Decisiones**
- Facu pidió actualizar el repo con la versión condensada y armar simulaciones del sistema funcionando (trenes, conexiones, fallas del MPLS, pasos a nivel, mapa). La 5 cubre todo eso en una página; la 3 queda como versión anterior porque su modelo (MPLS a lo largo de la vía) ya no corresponde.

**Qué se probó**
- Simulación 5 en el navegador: carga sin errores de consola, trenes y barreras se mueven, escenarios 1 (Campana) y 4 (data center) cambian las cargas y el registro, paso a nivel de cerca con corte de fibra y vehículo detenido.
- Simulación 1: carga sin errores y muestra las paradas nuevas.
- No se probó en celular.

**Por dónde seguir**
- `Docs/PLAN.md`, pendiente de prioridad alta: rehacer la simulación 2.
