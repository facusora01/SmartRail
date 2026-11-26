# Smart Rail – Red WAN regional (TA048 Redes)

Índice del trabajo práctico y estado al 26/11/2026. La fuente de verdad del diseño es la pestaña «Versión condensada» del documento del Drive, exportada en [`version-condensada.md`](version-condensada.md).

## Entregables

| Pieza | Dónde está | Notas |
| :---- | :---- | :---- |
| Enunciado | TP FINAL REDES.pdf (carpeta del Drive) | Pide una presentación de al menos 10 slides. |
| Documento del TP | Google Doc, pestaña «Versión condensada» | Secciones 1 a 11 y Anexo A. |
| Presentación | [https\://claude.ai/artifact/KrenBAkAyYatUSXvUfcgnE](https://claude.ai/artifact/KrenBAkAyYatUSXvUfcgnE) | Reparto en la pestaña «Presentación: reparto 5 personas». |
| Portal web | `site/index.html` (GitHub Pages) | Cinco simulaciones y las tablas del documento. |
| Material de cátedra | carpeta REDES-VOLPI (clases 1 a 12) | Fuente de los criterios técnicos. |

## Diseño en una línea

Estrella doble: Retiro (CCO y data center) es el centro principal y Rosario (terminal) el secundario, que toma su lugar si Retiro desaparece. Cinco sedes y 193 pasos a nivel: 37 por fibra monomodo a su estación (6 Campana, 8 San Pedro, 11 San Nicolás, 12 Rosario) y 156 con router propio y VPN IPsec al CCO. Cada sede tiene MPLS, respaldo por Internet de otro proveedor con VPN IPsec (SD-WAN en FortiGate) e Internet local; Retiro y Rosario suman un Internet dedicado de 200 Mbps para los pasos a nivel. VLAN 10, 20, 30, 40, 41, 50 y 99; subred 10.S.V.0/24; OSPF por áreas sobre túneles y eBGP con el operador solo para transporte. El CCO necesita 194,7 Mbps con margen (se contratan 200).

## Estado por sección

| Sección | Estado | Pendiente |
| :---- | :---- | :---- |
| 1 a 5 | Hecho | — |
| 6 Dimensionamiento | Revisar | Si el OT fijo de Rosario (10 Mbps) incluye talleres; explicitar las 16 cámaras de paso a nivel del Internet dedicado. |
| 7 Tecnologías | Hecho | — |
| 8.1 a 8.3 | Hecho | Figura de 8.1 con talleres. |
| 8.4, 8.5.1, 8.5.2 | Hecho | Figuras: talleres en Rosario, routers WAN en par en Retiro, Rosario sin Internet dedicado. |
| 8.5.3 Sedes menores | Hecho | Qué puerto del FortiGate 80F es el tercer WAN. |
| 8.5.4 Paso a nivel | Hecho | — |
| 8.6 Resiliencia | Hecho | — |
| 9 Presupuesto | Hecho | Cotizar Fortinet, NVR, cámaras, teléfonos, UPS y servidores con otro proveedor. |
| 10 Conclusiones | Hecho | — |
| 11 Decisiones de costo | Decidir | Las tres primeras cambian la cantidad de accesos: requieren acuerdo. |
