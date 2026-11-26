# Bitácora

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
