# Smart Rail – Simulaciones

| Simulación | Archivo | Estado |
| :---- | :---- | :---- |
| 1 · Recorrido por paradas | `site/SmartRail-1-Recorrido.html` | Actualizada a la versión condensada (26/11/2026). |
| 2 · La red por dentro | `site/SmartRail-2-La-red-por-dentro.html` | Versión anterior (octubre): Fig. 3 es Talleres Rosario y usa 301/500 Mbps. |
| 3 · Mapa a escala | `site/SmartRail-3-Simulacion.html` | Versión anterior (octubre): modela el MPLS como fibra junto a la vía e incluye Talleres. La reemplaza la 5. |
| 4 · Sedes menores | `site/SmartRail-4-Sedes-Menores.html` | Vigente (8.2, 8.3 y 8.5.3). |
| 5 · Sistema en vivo | `site/SmartRail-5-Sistema-en-vivo.html` | Nueva (26/11/2026). |

## Simulación 5 · Sistema en vivo (26/11/2026)

- Mapa esquemático Retiro–Rosario con las cinco sedes, la nube MPLS del operador, la nube de Internet y los dos Internet dedicados de pasos a nivel (Retiro y Rosario).
- Reloj simulado con velocidad ×60, ×300 y ×1200. Tren de pasajeros con los horarios reales (19:55 → 3:29 y 4:48 → 12:22) y dos trenes de carga ilustrativos.
- 193 pasos a nivel: 37 A1 por fibra (6/8/11/12) y 156 A4. Las barreras bajan cuando un tren pasa el sensor de aproximación (~1,1 km) y cada cambio de estado viaja al SCADA por su camino real.
- Tráfico por servicio (OT, voz, video, clips, datos IT, gestión) con filtro.
- Escenarios de la sección 8.6: corte del MPLS de cualquier sede (incluido Retiro), falla de un FortiGate del clúster, caída del Internet dedicado del CCO y caída del data center de Retiro con Rosario como hub y encendido manual del SCADA.
- Tabla de los cuatro accesos de cada sede con uso simulado, dimensionado (+30 %) y contratado (6.1).
- QoS en la salida WAN por sede: qué cola se recorta en el respaldo.
- Paso a nivel de cerca: sensores A y B, barreras, controlador SIL, gabinete de borde, vehículo detenido con clip AF41, corte de la fibra (pasa a 5G) y caída total de la red (el cruce sigue protegido y los datos se guardan).
