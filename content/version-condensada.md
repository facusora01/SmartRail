<!-- Exportado de la pestaña «Versión condensada» del documento del TP en Google Drive, 26/11/2026. Es la fuente de verdad del diseño. -->

# Diseño e Implementación de una Red WAN Regional para Smart Rail
Operador ferroviario regional de pasajeros y cargas - Ramal Retiro-Rosario (versión condensada)

# 1. Descripción general del proyecto

El proyecto diseña una red de área amplia (WAN) que interconecta de forma eficiente, segura y escalable las sedes de Smart Rail, empresa de transporte ferroviario que une Retiro con Rosario. La red integra el Centro de Control de Operaciones (CCO), en la estación Retiro, con las estaciones de Campana, San Pedro y San Nicolás, la terminal de Rosario, que además es el sitio de respaldo del CCO, y los pasos a nivel distribuidos a lo largo de la vía.

Transporta datos (despacho, señalización y venta de pasajes), voz (VoIP de despacho y telefonía administrativa), video (cámaras de seguridad hacia el CCO) y monitoreo y telemetría hacia el SCADA del CCO, y soporta los servicios corporativos centralizados.

# 2. Justificación

Eficiencia operativa: el CCO gestiona todas las estaciones desde un único punto, monitoreando el estado de la vía y de las formaciones, lo que permite ajustes y predicciones que mejoran la capacidad operativa y la calidad del servicio.

Seguridad operacional: la voz de despacho y el video de andenes y pasos a nivel llegan en tiempo real.

Costos: una red compartida reemplaza infraestructura redundante y no conectada en cada sede.

Hoy la falta de conectividad WAN adecuada limita el acceso en tiempo real a los sistemas internos de señalización y venta de pasajes; el relevamiento de cada sede debe confirmar y cuantificar esta situación.

# 3. Objetivos

Objetivo general. Diseñar e implementar una red WAN regional que interconecte el CCO y las estaciones de Smart Rail, garantizando seguridad, disponibilidad y rendimiento en las comunicaciones ferroviarias.

Objetivos específicos.

Levantar un diagnóstico de la infraestructura actual en cada estación.

Determinar el ancho de banda necesario para cada servicio: voz, datos y video.

Seleccionar tecnologías WAN adecuadas, sólo a nivel informativo en esta etapa.

Diseñar la topología lógica y física de la red WAN.

Documentar el diseño y su posible implementación.

# 4. Alcance

El proyecto abarca el diseño, la interconexión y la configuración de cinco sedes y de los 193 pasos a nivel vehiculares del ramal Retiro-Rosario, agrupados en cuatro tipos de sede: data center, CCO y SCADA (Retiro); Rosario, terminal y sitio de respaldo del CCO; sedes menores (Campana, San Pedro y San Nicolás); y pasos a nivel. Se contemplan datos, voz, video, OT/SCADA y acceso a sistemas internos a través de la WAN.

| Sede | Rol |
|---|---|
| Estación Retiro | Centro de Control de Operaciones (CCO) y data center |
| Estaciones Campana, San Pedro y San Nicolás | Estaciones regionales |
| Estación Rosario | Terminal y sitio de respaldo del CCO |
| Pasos a nivel (193) | OT/SCADA: sensores, barreras y cámara |

## 4.1 Personas y usuarios por sede

| Sede | Personas | Usuarios a la vez (IT) | Teléfonos IP | Llamadas VoIP pico | Cámaras | Cámaras en vivo al CCO | Usuarios de Internet a la vez |
|---|---|---|---|---|---|---|---|
| Retiro (CCO) | 200 | 100 | 160 | 40 | 40 | locales | 70 |
| Campana | 30 | 15 | 30 | 8 | 12 | 4 | 10 |
| San Pedro | 25 | 12 | 24 | 6 | 10 | 4 | 8 |
| San Nicolás | 40 | 20 | 40 | 10 | 16 | 6 | 14 |
| Rosario | 120 | 60 | 100 | 25 | 30 | 10 | 40 |
| Total | 415 | 207 | 354 | 89 | 108 | 24 | 142 |

## 4.2 Grupos de tráfico

Cada tipo de tráfico necesita un trato distinto; de esta tabla salen las prioridades de la red.

| Grupo | Qué incluye | Prioridad |
|---|---|---|
| Datos OT | Estados de señales y enclavamientos, sensores de vía, pasos a nivel y posición de los trenes | Crítica |
| Voz | Radio entre maquinistas y CCO, telefonía entre sedes para advertir problemas | Alta |
| Video | Cámaras de vías, andenes y pasos a nivel | Media |
| Datos IT | Venta de pasajes, ERP, mantenimiento, correo: información que no es inmediata | Media |
| Gestión | Monitoreo de los equipos de red (SNMP, NetFlow) | Media |
| Internet | Navegación y Wi-Fi, con salida local en cada sede (no usa la WAN) | Best effort |

## 4.3 Alcance del CAPEX

A partir de los supuestos de línea base y las restricciones físicas del diagnóstico (sección 5), se presupuesta una red nueva desde cero en las cinco sedes y los 193 pasos a nivel, con estos criterios:

Equipamiento activo LAN, WAN y seguridad (100 % nuevo): las estaciones operan como islas con redes planas no gestionables y sin inventario reutilizable verificable, por lo que se incluyen firewalls NGFW (en alta disponibilidad en Retiro), switches core/L3, switches de acceso PoE+, switches industriales y de agregación OT.

Planta interna y extensión óptica en andenes: los extremos de andén, en línea recta, quedan a ~290 m en Retiro, ~130–145 m en Campana, ~135–220 m en Rosario, ~100 m en San Nicolás y ~95 m en San Pedro. Sumando un 15–20 % de recorrido real, todos superan los 90 m del UTP (TIA-568): se incluyen gabinetes de andén IP65 con switches PoE+ GLC-G6310PF-8-12 y troncales de fibra multimodo OM3 (GLC-RISER-OM3-6).

Pasos a nivel: para los 37 cercanos, fibra monomodo SM con armadura (GLC-ARMSM-24 y GLC-ARMSM-48) a lo largo de la traza, bandejas ODF GLC-BANFO-SCPC x24 y conversores de medios GLC-MC-006 hacia los switches de agregación OT GLC-G6328P-24 de Campana (6), San Pedro (8), San Nicolás (11) y Rosario (12). Para los 156 lejanos, el gabinete autónomo completo (router 5G/Internet fijo con VPN IPsec, electrónica de borde, sensores, cámara con analítica y respaldo energético).

Respaldo de San Pedro: única sede sin nodo REFEFO (el más cercano, Baradero, a ~21 km); se incluyen torres de ~30 m para un radioenlace a Baradero y un router 4G/5G dual-SIM.

Terminales, video, Wi-Fi y energía: 354 teléfonos IP, 108 cámaras CCTV con NVR locales a 30 días, access points GLC-AP-G630-PRO (VLAN 50), racks GLC-RACKP de 45U y 30U y UPS online.

Exclusiones: enlaces WAN, accesos a Internet y planes celulares (OPEX a 3 años); PCs y controladores de barreras SIL preexistentes (la red OT solo supervisa, no reemplaza la lógica vital); obra civil mayor.

# 5. Diagnóstico de la red actual

## 5.1 Metodología y supuestos de línea base

El diagnóstico fue remoto, documental y geoespacial (sin visita a las sedes), cruzando datos abiertos de ENACOM (septiembre de 2026), nodos REFEFO de ARSAT (febrero de 2026), cartografía ferroviaria de OpenStreetMap (octubre de 2026) y reportes de Trenes Argentinos. Sin inventario público del equipamiento interno, se supone:

WAN inexistente: las sedes operan como islas, con accesos comerciales sin SLA, boleterías con VPN individuales sobre Internet y despacho por radio VHF sin integración IP.

LAN plana: switches no gestionables, UTP solo en el edificio principal, CCTV con grabación local aislada y controladores de barreras (SIL) sin telemetría. En Retiro solo consta la renovación del señalamiento de acceso, un centro local de cámaras y Wi-Fi en cabecera.

## 5.2 Resumen de infraestructura actual por sede

| Sede | Situación actual (supuesto) | Conectividad externa (ENACOM / REFEFO) | Condicionamiento al diseño |
|---|---|---|---|
| Retiro (CCO) | LAN básica, señalamiento renovado (2026) y CCTV local; sin núcleo WAN | 1.631.231 accesos en CABA (96 % ≥ 100 Mbps); 21 nodos REFEFO | Núcleo en alta disponibilidad, fibra interna y gabinetes de andén (~290 m); sin pasos a nivel cercanos (viaducto) |
| Campana | Switches no gestionables, DVR aislado, pasos a nivel sin telemetría | 37.608 accesos (86 %); nodo REFEFO + IFRANET | Gabinete de andén con fibra multimodo; fibra monomodo a 6 pasos a nivel |
| San Pedro | Boletería renovada en 2017; LAN plana sin VLAN | 18.448 accesos (93 %); sin nodo REFEFO; Gigared | Punto crítico: fibra de operador local y respaldo inalámbrico obligatorio; 8 pasos a nivel |
| San Nicolás | Renovada en 2017, sin integración WAN ni monitoreo OT | 40.816 accesos (92 %); nodo REFEFO | Gabinete de andén; 11 pasos a nivel por fibra |
| Rosario (terminal) | LAN básica en la terminal; CCTV aislado | 357.753 accesos (97 %); 2 nodos REFEFO + IPLAN | Gabinete de andén (~135–220 m); 12 pasos a nivel; sitio de respaldo del CCO |

## 5.3 Hallazgos principales

Fibra disponible, con riesgo en San Pedro: entre el 86 % y el 97 % de los accesos fijos supera los 100 Mbps y conviven fibra y HFC, lo que permite enlace principal y respaldo sobre infraestructuras distintas. San Pedro no tiene nodo REFEFO y necesita un tramo de fibra local y un respaldo inalámbrico independiente.

La distancia obliga a usar fibra: con el recorrido real del cable, los extremos de andén de las cinco sedes superan los 90 m del UTP y requieren gabinetes unidos por fibra multimodo. Los 37 pasos a nivel cercanos superan los 550 m de la multimodo y requieren fibra monomodo.

El tráfico lo dominan video y OT: hoy circula un tren diario por sentido (Retiro 19:55 – Rosario 3:29; regreso 4:48 – 12:22) con venta mayormente online, por lo que el tráfico administrativo es bajo y el ancho de banda proyectado lo marcan el video en vivo y la telemetría OT/SCADA (detalle en el Anexo A).

# 6. Servicios y dimensionamiento de ancho de banda

Por sede, el tráfico de cada servicio es la cantidad que lo usa a la vez (tabla 4.1) por el consumo de uno. Se suman los servicios que viajan por la WAN, se agrega un 30 % de crecimiento y se contrata la velocidad estándar inmediatamente superior. Internet no se suma: cada sede tiene salida local que no pasa por el CCO.

| Servicio | Consumo de uno |
|---|---|
| Datos IT | 0,4 Mbps por usuario a la vez |
| Voz (G.711) | 87,5 kbps por llamada |
| Cámara de estación | 2 Mbps por cámara en vivo |
| Cámara de paso a nivel | 4 Mbps, solo ante un evento |
| Datos OT | 5 a 10 Mbps fijos por estación; 0,065 Mbps por paso a nivel |
| Gestión | 2 a 3 Mbps por estación; 0,035 Mbps por paso a nivel |
| Internet | 1,5 Mbps por usuario a la vez |

Solo los 37 pasos a nivel cercanos viajan por el MPLS de su estación; los 156 restantes van por 5G o Internet fijo con VPN directa al CCO y se dimensionan aparte (sección 6.1).

Tráfico WAN por sede (Mbps)

| Sede | Datos IT | Voz | Video | Datos OT | Gestión | Total WAN | +30 % |
|---|---|---|---|---|---|---|---|
| Campana | 6 (15 × 0,4) | 0,7 (8 × 0,0875) | 8 (4 × 2) | 5 (fijo) | 2 (fijo) | 21,7 | 28,2 |
| San Pedro | 4,8 (12 × 0,4) | 0,5 (6 × 0,0875) | 8 (4 × 2) | 5 (fijo) | 2 (fijo) | 20,3 | 26,4 |
| San Nicolás | 8 (20 × 0,4) | 0,9 (10 × 0,0875) | 12 (6 × 2) | 6 (fijo) | 2 (fijo) | 28,9 | 37,6 |
| Rosario | 24 (60 × 0,4) | 2,2 (25 × 0,0875) | 20 (10 × 2) | 10 (fijo) | 3 (fijo) | 59,2 | 77,0 |
| Pasos a nivel cercanos (x37) | 0 | 0 | 16 (4 × 4) | 2,4 (37 × 0,065) | 1,3 (37 × 0,035) | 19,7 | 25,6 |
| CCO Retiro (recibe todo lo anterior) |  |  |  |  |  | 149,8 | 194,8 → 200 |

Pendiente: el OT fijo de Rosario (10 Mbps, el máximo del rango) puede incluir los talleres. 

Entre paréntesis, la cuenta de cada celda: cantidad a la vez (tabla 4.1) × consumo de uno. Rosario como respaldo: si cae Retiro, Rosario recibe solo lo crítico de las otras tres estaciones, sin video en vivo (18,6 + 17,0 + 23,4 = 59 Mbps, sección 6.1), que entra en su MPLS de 100 Mbps; su tráfico propio no viaja por la WAN porque los servicios quedan en el sitio. Por eso no se suma a su dimensionamiento normal (sección 8.6.1).

## 6.1 Enlaces recomendados por sede

Las sedes menores contratan tres accesos; Retiro y Rosario, cuatro; cada paso a nivel, dos:

Principal (MPLS): lleva el tráfico de la estación más el de sus pasos a nivel cercanos (6 en Campana, 8 en San Pedro, 11 en San Nicolás y 12 en Rosario).

Respaldo (VPN IPsec por Internet, otro proveedor): casi sin uso hasta que cae el MPLS; entonces lleva solo lo crítico: OT, voz, datos IT, gestión y clips de evento, sin video en vivo.

Internet local: navegación y Wi-Fi de la sede; sale directo y nunca entra al MPLS ni al respaldo.

Internet dedicado para pasos a nivel (solo Retiro y Rosario): recibe los túneles VPN de los 156 pasos a nivel lejanos (103,5 Mbps con el 30 %; pendiente: explicitar que supone 16 cámaras de paso a nivel transmitiendo a la vez): en Retiro todos los días, en Rosario cuando Retiro no está. Se contratan 200 Mbps en cada uno.

Pasos a nivel (dos accesos): los 37 cercanos, fibra a su estación + 5G de respaldo; los 156 lejanos, Internet propio del paso a nivel (fijo donde haya cobertura, si no 5G) + 5G de respaldo, unos 0,1 Mbps continuos cada uno.

Las cámaras de paso a nivel graban continuamente en el gabinete y solo transmiten ante un evento (vehículo detenido, falla de barrera) o a pedido. Se dimensiona una transmitiendo por estación (4 de los 37 cercanos), a 4 Mbps.

Enlace principal (Mbps)

| Sede | Estación +30 % | Pasos a nivel cercanos | Datos OT y gestión (cant. × 0,1 Mbps) | Video (1 cámara) | Pasos a nivel +30 % | WAN total | Enlace principal |
|---|---|---|---|---|---|---|---|
| Campana | 28,2 | 6 | 0,6 | 4 | 6,0 | 34,2 | 50 Mbps |
| San Pedro | 26,4 | 8 | 0,8 | 4 | 6,2 | 32,6 | 50 Mbps |
| San Nicolás | 37,6 | 11 | 1,1 | 4 | 6,6 | 44,2 | 50 Mbps |
| Rosario | 77,0 | 12 | 1,2 | 4 | 6,8 | 83,8 | 100 Mbps |
| CCO Retiro | 169,1 | 37 | 3,7 | 16 | 25,6 | 194,7 | 200 Mbps |

Enlaces que llegan a cada sede (Mbps)

| Sede | 1 · MPLS (principal) | Crítico +30 % | 2 · Respaldo | Internet +30 % | 3 · Internet local |
|---|---|---|---|---|---|
| Campana | 50 Mbps | 18,6 | 20 Mbps | 19,5 | 20 Mbps |
| San Pedro | 50 Mbps | 17,0 | 20 Mbps | 15,6 | 20 Mbps |
| San Nicolás | 50 Mbps | 23,4 | 30 Mbps | 27,3 | 30 Mbps |
| Rosario | 100 Mbps | 52,6 | 100 Mbps | 78,0 | 100 Mbps |
| CCO Retiro | 200 Mbps | 111,5 | 200 Mbps | 136,5 | 200 Mbps |

Las cinco sedes reciben estos tres enlaces. El MPLS sale de la tabla anterior; el respaldo es siempre de otro proveedor que el MPLS.

Internet dedicado para pasos a nivel: solo Retiro y Rosario (Mbps)

| Sede | Pasos lejanos +30 % | 4 · Internet dedicado | Cuándo se usa |
|---|---|---|---|
| CCO Retiro | 103,5 | 200 Mbps | Todos los días |
| Rosario | 103,5 | 200 Mbps | Solo si Retiro no está |

Con este cuarto enlace, Retiro y Rosario suman cuatro accesos.

# 7. Tecnologías consideradas (nivel informativo)

| Área | Opciones consideradas |
|---|---|
| Enlaces WAN | Enlaces dedicados o MPLS como vínculo principal; SD-WAN con VPN IPsec sobre Internet como respaldo |
| Equipamiento | Routers de borde, switches de capa 3 y firewalls en cada sede |
| Enrutamiento | OSPF dentro de la red propia y BGP con el proveedor; EIGRP queda como alternativa no seleccionada |
| Calidad de servicio | QoS con prioridad para OT y voz de despacho por sobre video y datos |
| Monitoreo | SNMP para disponibilidad y NetFlow para análisis de tráfico |
| Seguridad | Seguridad perimetral, segmentación por VLAN y control de acceso al video; cámaras con PoE |

La elección definitiva de tecnología y proveedor queda para una etapa posterior; los modelos citados en la sección 8 son de referencia.

# 8. Diseño de la red

## 8.1 Topología física

Topología en estrella doble: Retiro es el centro principal, porque todo el tráfico crítico va hacia el CCO, y Rosario es el centro secundario, que toma su lugar si Retiro desaparece. Cada estación se conecta por un enlace principal MPLS; el SCADA va en su propia VLAN (40) con la máxima prioridad de QoS. Como respaldo, cada sede tiene un acceso a Internet de otro proveedor con una VPN IPsec. Los 37 pasos a nivel cercanos llegan por fibra a su estación (estrella local) con 5G de respaldo; los 156 lejanos usan Internet propio (fijo o 5G) con VPN IPsec directa al CCO, que tiene para ellos un acceso a Internet dedicado de 200 Mbps, igual que Rosario.

Esto es SD-WAN: el FortiGate de cada sede arma túneles sobre el MPLS y sobre Internet y elige el camino según latencia, jitter y pérdida, sin intervención manual.

## 8.2 Topología lógica

### VLAN por sede

Cada sede usa las mismas seis VLAN; las que reciben pasos a nivel por fibra suman la VLAN 41, de tránsito entre el switch de agregación OT y el firewall.

| VLAN | Uso | Prioridad | DSCP | Cola en la salida WAN |
|---|---|---|---|---|
| 10 | Datos IT (venta de pasajes, ERP, correo) | Media | AF21 (18) | Ponderada, 20 % |
| 20 | Voz (VoIP de despacho y administrativa) | Alta | EF (46); señalización CS3 (24) | Estricta nivel 2, tope 10 % |
| 30 | Video CCTV | Media | AF41 (34) clips de evento; AF42 (36) en vivo | Ponderada, 35 % |
| 40 | Datos OT de la estación (señalización, sensores, SCADA) | Crítica | CS5 (40) | Estricta nivel 1, tope 20 % |
| 41 | Tránsito OT-PaN al firewall (solo sedes con pasos a nivel) | Crítica | CS5 (40) | Misma cola que la VLAN 40 |
| 50 | Wi-Fi e Internet | Best effort | DF (0) | No usa la WAN: sale por el Internet local |
| 99 | Gestión de equipos (SNMP, NetFlow, syslog) | Media | CS2 (16) | Ponderada, mínimo garantizado 5 % |
| — | Control de red (OSPF, BGP, IKE) | — | CS6 (48) | Ponderada, 5 % |

### QoS

El orden de prioridad es OT, voz, video y datos IT, y al final Internet.

El FortiGate de cada sede marca el DSCP según la VLAN de entrada; los teléfonos IP ya marcan EF y el switch confía en esa marca solo en los puertos de teléfono.

En la salida WAN, OT y voz van en prioridad estricta (OT primero) y entre las dos reservan el 30 % del enlace, por debajo del tope habitual del 33 %. En Campana, el OT con sus 6 pasos a nivel ronda los 5,6 Mbps y la voz 0,7 Mbps, muy por debajo de los 10 y 5 Mbps reservados sobre 50 Mbps.

Video y datos IT comparten colas ponderadas: si el enlace se llena, se recortan ellos y no OT ni voz.

Gestión queda en prioridad Media, como en la tabla 4.2, con un mínimo garantizado del 5 % porque no se puede perder en una congestión.

Por el respaldo IPsec viaja solo lo crítico: OT, voz, datos IT, gestión y los clips de evento (AF41). El video en vivo (AF42) se corta y sigue grabando en el NVR local.

## 8.3 Direccionamiento y enrutamiento

### Regla de direccionamiento

Cada sede tiene un número S y cada VLAN un número V: la subred es 10.S.V.0/24 y el gateway es la .1 en el FortiGate, de modo que toda la sede entra en un resumen 10.S.0.0/16. Cada /24 deja 253 direcciones útiles; la sede más grande, Retiro, tiene 160 teléfonos.

| Sede | S | Área OSPF | Resumen | Subredes (VLAN 10, 20, 30, 40, 50 y 99) |
|---|---|---|---|---|
| Retiro (CCO) | 10 | 0 | 10.10.0.0/16 | 10.10.V.0/24 |
| Campana | 20 | 1 | 10.20.0.0/16 | 10.20.V.0/24 |
| San Pedro | 30 | 2 | 10.30.0.0/16 | 10.30.V.0/24 |
| San Nicolás | 40 | 3 | 10.40.0.0/16 | 10.40.V.0/24 |
| Rosario | 50 | 4 | 10.50.0.0/16 | 10.50.V.0/24 |

### Pasos a nivel

Usan 10.60.0.0/16, separado de las LAN, con un /28 por paso a nivel (14 direcciones útiles). En cada bloque de estación, 10.60.S.240/28 queda para el tránsito al firewall (VLAN 41). Un /24 admite 15 pasos a nivel más ese tránsito; Rosario, con 12, es la que más usa.

| Grupo | Bloque | Detalle |
|---|---|---|
| Cercanos a Campana (6) | 10.60.20.0/24 | 10.60.20.0/28 a 10.60.20.80/28 |
| Cercanos a San Pedro (8) | 10.60.30.0/24 | 10.60.30.0/28 a 10.60.30.112/28 |
| Cercanos a San Nicolás (11) | 10.60.40.0/24 | 10.60.40.0/28 a 10.60.40.160/28 |
| Cercanos a Rosario (12) | 10.60.50.0/24 | 10.60.50.0/28 a 10.60.50.176/28 |
| 156 con router propio y VPN al CCO | 10.60.128.0/20 | 256 subredes /28; sobran 100 para crecer |

### Transporte: loopbacks, enlaces punto a punto y túneles

| Sede | Loopback (router-ID) | Enlace CE–PE MPLS (/30) | Túnel sobre MPLS | Túnel IPsec sobre Internet | AS BGP |
|---|---|---|---|---|---|
| Retiro (clúster) | 10.255.0.10/32 | 172.16.0.0/30 | 172.17.1.1 | 172.17.2.1 | 65010 |
| Campana | 10.255.0.20/32 | 172.16.0.4/30 | 172.17.1.20 | 172.17.2.20 | 65020 |
| San Pedro | 10.255.0.30/32 | 172.16.0.8/30 | 172.17.1.30 | 172.17.2.30 | 65030 |
| San Nicolás | 10.255.0.40/32 | 172.16.0.12/30 | 172.17.1.40 | 172.17.2.40 | 65040 |
| Rosario | 10.255.0.50/32 | 172.16.0.16/30 | 172.17.1.50 | 172.17.2.50 | 65050 |

En cada /30 el PE del operador usa la .1 y nuestro router la .2 (si el operador asigna otras, se reemplazan sin cambiar el plan). Los túneles son una red multipunto /24 por camino con hub en Retiro, con el último octeto igual al número de sede. El clúster de Retiro funciona como un solo router con un único acceso MPLS. Hacia el hub secundario de Rosario, cada sede suma dos túneles más con el mismo último octeto: 172.17.3.0/24 sobre MPLS y 172.17.4.0/24 sobre Internet (Rosario .50). Cada sede usa un AS privado distinto para evitar as-override.

### Enrutamiento

Área 0: la LAN del CCO y todos los túneles SD-WAN, los de Retiro y los de Rosario. Áreas 1 a 4: Campana, San Pedro, San Nicolás y Rosario.

ABR: el FortiGate de cada sede publica hacia el área 0 solo 10.S.0.0/16 y 10.60.S.0/24; Retiro publica además 10.60.128.0/20. Así, un problema dentro de una estación no dispara recálculos en el resto del ramal.

eBGP con el operador MPLS: solo transporte; cada sede publica su loopback (origen de los túneles) y nunca sus redes internas.

OSPF sobre SD-WAN: dos túneles por sede al hub de Retiro, sobre MPLS (costo 10) y sobre Internet (costo 100), en modo punto a multipunto. Además, SD-WAN mide latencia, jitter y pérdida y puede mover una aplicación (por ejemplo, la voz) antes de que el MPLS se caiga del todo.

Fallback a Rosario: los túneles hacia Rosario tienen costo OSPF 200 (MPLS) y 1000 (Internet), así que en operación normal no se usan. Si Retiro desaparece, OSPF converge solo hacia Rosario. Rosario recibe por el mismo esquema la base del SCADA replicada desde Retiro (túnel Retiro–Rosario sobre MPLS, cola OT), y su copia del SCADA (10.50.40.0/24) queda habilitada en las reglas OT-PaN de todas las estaciones.

Internet local: la VLAN 50 sale directo con NAT y nunca entra a los túneles.

## 8.4 Servicios del data center

Retiro concentra el CCO y el data center con los servicios que usan todas las sedes: SCADA central, central telefónica, grabación de video, venta de pasajes, ERP y servicios de red. Como una falla en Retiro afecta a toda la línea, es el punto más protegido: servidores críticos duplicados, equipos de red en par y dos accesos de proveedores distintos.

Pendiente: la figura todavía muestra talleres en Rosario.

Los servicios siguen los grupos de la sección 4.2: OT crítica (SCADA, historiador de alarmas y concentrador VPN de los pasos a nivel, con poco tráfico pero sin tolerancia a demoras), voz alta (central IP y gateway de radio), y video, datos IT y gestión en prioridad media (grabación y videowall; venta de pasajes, ERP y correo; DNS, DHCP y monitoreo). Internet sale por cada sede.

Si cae el MPLS, el SD-WAN pasa al respaldo por VPN IPsec con lo crítico y los clips de evento (sección 8.2), y las cámaras siguen grabando localmente. Las cuatro estaciones usan los cinco grupos; los pasos a nivel solo mandan estado, alarmas, telemetría, gestión y video ante un evento.

## 8.5 LAN por sede

### 8.5.1 Topología CCO Retiro y conexión a demás sedes

Retiro aloja el CCO y el data center y recibe los túneles de las cuatro estaciones y de los 156 pasos a nivel con router propio. Sigue el mismo esquema Fortinet que las otras sedes, con los equipos duplicados para evitar puntos únicos de falla. Tiene cuatro accesos de 200 Mbps (sección 6.1): los tres de cualquier sede (MPLS, respaldo por Internet de otro proveedor e Internet local) y un Internet dedicado para los túneles de los 156 pasos a nivel.

| Equipo | Función |
|---|---|
| FortiGate 200G (2, en clúster) | Firewall, SD-WAN, VPN y hub principal de los túneles; funcionan como un solo router con un único acceso MPLS. Si falla el activo, el otro toma su lugar en uno o dos segundos. Retiro usa como máximo 800 Mbps (el equipo soporta 6 Gbps con seguridad activa) y cierra 164 túneles de los 2.000 que admite |
| FortiSwitch 108F de borde (2) | Reparten cada acceso a los dos FortiGate |
| Core capa 3 FortiSwitch 1024E (2) | Núcleo de la sede para IT, voz, video y gestión; servidores a 10 Gbps. OT y Wi-Fi pasan por el FortiGate |
| FortiSwitch 148F-FPOE (5) | 160 teléfonos IP (con la PC detrás), 24 cámaras, 10 access points, 8 puestos del CCO y el videowall; 1.612 W de 3.700 W (44 %) |
| GLC-AP-G630-PRO (10) | Wi-Fi del personal, el hall y el CCO (VLAN 50) |
| Gabinetes de andén IP65 (2) | Switch GLC-G6310PF-8-12 (8 PoE+ y 1 SFP FO-1485) para las 16 cámaras del andén; unidos al core por fibra OM3 (extremo a ~290 m) |
| Servidores SCADA (2) | SCADA central e historiador, activo y en espera; la copia de reserva está en Rosario (8.6.1) |
| Hosts de virtualización (2) y NAS (1) | Venta de pasajes, ERP, correo, central telefónica, DNS, DHCP, AD y monitoreo, con copia de los servicios críticos en cada host |
| Servidor de grabación (1) | 40 cámaras durante 30 días (25,9 TB a 2 Mbps) y clips de los pasos a nivel; 36 TB útiles en RAID 6 |
| Gateway de radio (1) y videowall (1) | Radio maquinista–CCO a VoIP; el videowall muestra cámaras, SCADA y estado de la red |
| UPS online 10 kVA (2) y racks GLC-RACKP-45U-10 de 45U (3) | Cada UPS sola soporta los ~5,8 kW de la sala |

Direccionamiento según 8.3: la .1 de las VLAN 10, 20, 30 y 99 está en el core y la de las VLAN 40 y 50 en el FortiGate. Retiro no usa la VLAN 41; los 156 pasos a nivel con router propio entran por túnel a la zona OT-PaN (10.60.128.0/20).

Pendiente: la figura muestra routers WAN en par (hoy es un clúster con un solo MPLS), talleres en Rosario y Rosario sin Internet dedicado.

### 8.5.2 LAN Rosario

Rosario es la terminal del servicio y el sitio de respaldo del CCO (sección 8.6.1). Sigue el esquema de las otras estaciones: firewall, switch central, switches de acceso y switch de agregación para sus 12 pasos a nivel, y suma los equipos de respaldo. Como Retiro, tiene cuatro accesos: MPLS, respaldo e Internet local de 100 Mbps, e Internet dedicado de 200 Mbps para recibir a los 156 pasos a nivel cuando Retiro no está. Se usan modelos Fortinet de referencia porque el FortiGate administra centralmente switches y access points de la misma marca.

| Equipo | Función |
|---|---|
| FortiGate 80F (1) | Firewall, SD-WAN, VPN y hub secundario de los túneles; separa la zona OT-PaN. Usa como máximo 500 Mbps (sus cuatro accesos) y soporta unos 900 Mbps con seguridad activa |
| Switch de capa 3 (1) | Núcleo de la sede para IT, voz y video; el OT (VLAN 40 y 41) pasa por el FortiGate |
| FortiSwitch 148F-FPOE (3) | 100 teléfonos IP (con la PC detrás), 22 cámaras y 6 access points; 1.094 W de 2.220 W (49 %) |
| GLC-AP-G630-PRO (6) | Wi-Fi de pasajeros y personal (VLAN 50) |
| Copia de reserva del SCADA (1) | Apagada, con la base replicada en forma continua desde Retiro; se enciende a mano si cae Retiro |
| Central telefónica secundaria y 2 puestos de operador | Permiten seguir operando desde Rosario en contingencia |
| Gabinete de andén IP65 (1) | Switch GLC-G6310PF-8-12 (8 PoE+ y 1 SFP FO-1485) para las 8 cámaras del andén (a 135–220 m), unido por fibra OM3 |
| NVR (1) | 30 cámaras durante 30 días (unos 19,4 TB a 2 Mbps) |
| Switch de agregación OT GLC-G6328P-24 (1), chasis GLC-CHMC-001 con 12 conversores GLC-MC-006 y 2 bandejas GLC-BANFO-SCPC x24 | 12 pasos a nivel por fibra monomodo con un conversor GLC-MC-006 por paso a nivel hacia un puerto ruteado del switch; si se corta la fibra, cada uno sigue por 5G |
| UPS online y rack (1) | Respaldo ante cortes de luz |

Pasos a nivel: 10.60.50.0/24, del 10.60.50.0/28 al 10.60.50.176/28, y 10.60.50.240/28 de tránsito (VLAN 41). El OT de la estación va en la VLAN 40.

Pendiente: la figura todavía tiene la rama Talleres y le faltan el Internet dedicado y los equipos de respaldo.

### 8.5.3 LAN de las sedes menores

### LAN tipo

Las tres sedes usan el mismo diseño y cambian solo las cantidades:

FortiGate 80F: router, firewall y SD-WAN. Termina el MPLS y el respaldo, es ABR de OSPF, habla eBGP con el operador, cierra los túneles IPsec y separa las zonas IT, voz, video, OT y OT-PaN.

FortiSwitch 148F-FPOE (48 PoE+): teléfonos, cámaras del edificio, access points y equipos OT. Las PC van al puerto de PC de cada teléfono (VLAN 10 sin etiqueta y VLAN 20 etiquetada).

Switch de agregación OT capa 3 GLC-G6328P-24 (24 RJ45 y 4 SFP) con conversores de medios GLC-MC-006 en chasis GLC-CHMC-001: un puerto ruteado por paso a nivel, con su /28, y al lado una bandeja de fibra GLC-BANFO-SCPC x24 (ODF).

NVR de 4 bahías: graba 30 días; al CCO suben en vivo solo 4 a 6 cámaras y los clips de evento.

GLC-AP-G630-PRO, gabinete de andén IP65 (switch GLC-G6310PF-8-12, 8 PoE+ y 1 SFP, unido por OM3) y UPS online de 1,5 kVA con rack GLC-RACKP-30U-60 de 30U.

### Gabinete de andén: hace falta en las tres

El enlace permanente de UTP llega a 90 m (TIA-568) y el cable real suma un 15–20 % a la distancia en línea recta.

| Sede | Extremo del andén (línea recta) | Cable estimado | Resultado |
|---|---|---|---|
| Campana | ~130–145 m | ~170 m | Gabinete + OM3 |
| San Nicolás | ~100 m | ~120 m | Gabinete + OM3 |
| San Pedro | ~95 m | ~115 m | Gabinete + OM3 |

En la LAN conviven multimodo OM3 (SFP FO-1485, hasta 2 km) del rack al gabinete de andén, y monomodo SM (1310 nm: SFP FO-1476 en el paso a nivel y conversor GLC-MC-006 en la estación, hasta 10 km) de los pasos a nivel al switch OT, que cubre los 5 km del paso a nivel más lejano.

### Cantidades por sede

Supuestos: teléfono IP 7 W, cámara 13 W, access point 18 W (802.3at), una PC por usuario simultáneo (tabla 4.1), dos equipos OT por estación y video a 2 Mbps (H.265) durante 30 días.

| Concepto | Campana | San Pedro | San Nicolás |
|---|---|---|---|
| Teléfonos IP / PCs detrás | 30 / 15 | 24 / 12 | 40 / 20 |
| Cámaras (edificio + andén) | 6 + 6 | 6 + 4 | 10 + 6 |
| Access points / equipos OT (VLAN 40) | 2 / 2 | 2 / 2 | 3 / 2 |
| Puertos RJ45 usados en el rack (incluye NVR y uplink) | 42 de 48 | 36 de 48 | 57 de 72 |
| PoE en el rack | 324 W | 282 W | 464 W |
| Puertos y PoE en el gabinete de andén | 6 · 78 W | 4 · 52 W | 6 · 78 W |
| Pasos a nivel / conversores GLC-MC-006 | 6 | 8 | 11 |
| Fibras usadas en la ODF | 12 de 24 | 16 de 24 | 22 de 24 |
| SFP FO-1485 (enlace OM3 al gabinete de andén) | 2 | 2 | 2 |
| Grabación 30 días | 7,8 TB | 6,5 TB | 10,4 TB |

El PoE de cada sede queda por debajo del 65 % de los 740 W del switch de 48 puertos. San Nicolás necesita 57 puertos y suma un switch de 24 puertos PoE+ (370 W).

### Equipos por sede

| Equipo (modelo de referencia) | Campana | San Pedro | San Nicolás |
|---|---|---|---|
| FortiGate 80F | 1 | 1 | 1 |
| FortiSwitch 148F-FPOE (48 PoE+, 4 SFP, 740 W) | 1 | 1 | 1 |
| FortiSwitch 124F-FPOE (24 PoE+, 370 W) | — | — | 1 |
| Switch capa 3 GLC-G6328P-24 con chasis GLC-CHMC-001 (conversores: 6 / 8 / 11) | 1 | 1 | 1 |
| Bandeja de fibra GLC-BANFO-SCPC x24 (ODF) | 1 | 1 | 1 |
| Gabinete de andén IP65 con switch GLC-G6310PF-8-12 | 1 | 1 | 1 |
| NVR de 4 bahías en RAID 5 | 16 canales, 4 × 4 TB | 16 canales, 4 × 4 TB | 32 canales, 4 × 6 TB |
| GLC-AP-G630-PRO | 2 | 2 | 3 |
| UPS online 1,5 kVA y rack GLC-RACKP-30U-60 (30U) | 1 | 1 | 1 |
| Respaldo WAN | Cablemódem 20 Mbps | Radioenlace a Baradero + 4G/5G | Cablemódem 30 Mbps |
| Internet local | 20 Mbps | 20 Mbps | 30 Mbps |

Pendiente: aclarar qué puerto del FortiGate 80F se usa como tercer WAN.

### Respaldo de San Pedro

San Pedro es la única sede sin nodo REFEFO; los más cercanos están en Baradero (~21 km) y Ramallo (~38 km), en línea recta. El respaldo debe llevar 17 Mbps de tráfico crítico (20 Mbps contratados), casi todo de subida hacia el CCO.

| Criterio | 4G/5G con doble chip | Radioenlace a Baradero |
|---|---|---|
| Capacidad | 5–15 Mbps de subida por chip; con dos operadores ronda 20 Mbps sin garantía | 100 Mbps o más, fijos |
| Obra | Router con dos chips y antena exterior | Torre de unos 30 m en cada punta (Fresnel y curvatura piden ~16 m libres a 21 km) |
| Costo | CAPEX bajo; abono mensual por dos chips | CAPEX alto; casi sin costo mensual |
| Riesgo | Celda compartida con el público; se satura en eventos | Necesita línea de vista y acceso a Internet o REFEFO en Baradero |
| Independencia | Camino físico distinto de la fibra | Camino físico distinto de la fibra |

Ramallo queda descartado: a 38 km harían falta torres de unos 50 m. Recomendación: radioenlace a Baradero, única opción que garantiza los 20 Mbps críticos. El router 4G/5G se instala primero, mientras se construyen las torres, y después queda como tercer camino y acceso de gestión fuera de banda. Antes de decidir hay que medir la cobertura 4G/5G real y confirmar la línea de vista.

### 8.5.4 Paso a nivel OT/SCADA

Los 193 pasos a nivel vehiculares (relevamiento de OpenStreetMap, Anexo A) llevan el mismo gabinete de borde y se supervisan desde el SCADA del CCO. La red solo supervisa: la barrera la maneja siempre el controlador local, a prueba de fallas. Si la red se cae, el cruce sigue protegido y solo se pierde la visibilidad desde el CCO (detalle en la pestaña «Informe pasos a nivel»).

| Equipo | Función |
|---|---|
| Sensores de aproximación A y B (a 1.040–1.250 m de cada lado) y detector en el cruce | Detectan el tren con 25–30 s de anticipo a 150 km/h (SETOP 7/81 y ADIF PET 21-14); cableados al controlador, fuera de la red |
| Controlador de barreras (SIL) | Maneja barreras, luces y campana; la red solo lee su estado (Modbus TCP 502 o IEC 60870-5-104) |
| Computador de borde, switch GLC-G6310PF-8-12 (8 PoE+ y 1 SFP FO-1476) y router 5G de dos chips | Juntan estado, alarmas, telemetría y video (los guardan si se corta el enlace) y los envían al CCO por fibra (A1) o VPN IPsec (A4) |
| Cámara IP con analítica, gateway LoRaWAN y sensores de vía | Vehículo detenido e intrusión (clips por evento); temperatura del riel, nivel de agua y vibración |
| Baterías, fuente de 24 V y panel solar donde no hay red | Autonomía; el gabinete informa baterías, energía, temperatura y puerta |

Conexión al CCO

| Acceso | Pasos a nivel | Cómo se conecta |
|---|---|---|
| A1: fibra a la estación | 37, a menos de 5 km: 6 en Campana, 8 en San Pedro, 11 en San Nicolás y 12 en Rosario | Fibra monomodo propia en estrella sobre un cable troncal GLC-ARMSM-24 a lo largo de la vía (GLC-ARMSM-48 en Rosario), unos 31 km en total (el presupuesto suma 34 km). Llega al switch de agregación OT de la estación (conversor GLC-MC-006 y bandeja GLC-BANFO-SCPC, según 8.5.2 y 8.5.3) y sube al CCO por su MPLS; el 5G del gabinete queda de respaldo |
| A4: router propio | 156, en los tramos entre estaciones | Internet fijo del proveedor local donde haya cobertura, con 5G de dos operadores como respaldo; si no, 5G como acceso principal. Túnel VPN IPsec al concentrador del CCO iniciado por el gabinete (funciona con CGNAT) |

Cerca de Retiro no hay pasos a nivel, porque la traza va en viaductos y túneles.

Aislamiento y direccionamiento. Cada paso a nivel entra por un puerto ruteado del switch de agregación OT, con prioridad crítica en la QoS. Usa un /28 dentro de 10.60.0.0/16 (6 direcciones en uso y 8 de reserva), según la tabla de 8.3. La zona OT-PaN del firewall de cada estación y del CCO, según IEC 62443, solo habla con el SCADA del CCO (10.10.40.0/24, y su copia en Rosario, 10.50.40.0/24: IEC 104, Modbus TCP y NTP), con gestión (10.10.99.0/24: SNMP y syslog) y con el VMS del CCO (10.10.30.0/24: clips por HTTPS y RTSP a pedido). El resto queda bloqueado, incluido el tráfico entre pasos a nivel, y no hay puertos abiertos desde Internet.

Tráfico y costos. Cada gabinete envía unos 0,1 Mbps continuos y ráfagas de 4 Mbps de video solo ante un evento. Los 193 suman 99,3 Mbps, 129,1 Mbps con el 30 % de margen (sección 6.1). El costo estimado es de USD 2.782.046 de inversión y USD 287.875 por año de operación, USD 3.645.671 a 3 años, con el switch del gabinete pasado a GLC-G6310PF-8-12 (USD 90 en lugar de USD 500) (pestaña «Informe pasos a nivel», sección 5.3).


Figura 2. Arquitectura de la línea Retiro–Rosario: 37 pasos a nivel por fibra al MPLS de su estación (A1) y 156 con router propio y VPN IPsec al CCO (A4). Esquema; se dibujan solo algunos pasos a nivel por tramo.

Figura 3. Paso a nivel tipo: gabinete de borde, zona de seguridad del controlador de barreras, sensores de vía, acceso al CCO (A1 o A4) y direccionamiento /28.

## 8.6 Resiliencia y continuidad

La red se diseña para que ninguna falla deje sin protección un paso a nivel ni aísle una sede. En cada paso a nivel, el controlador de barreras (SIL), preexistente y certificado, es el único que acciona barrera, luces y campana; el computador de borde solo lee su estado y nunca le envía órdenes. Si la red se cae, el cruce sigue protegido, el computador de borde guarda estado, alarmas y video y los envía al volver el enlace. Hay un solo SCADA funcionando, en Retiro.

| Escenario | Qué se pierde | Cómo se resuelve |
|---|---|---|
| 1. Se corta el MPLS de una sede | Solo el video en vivo de esa sede, que sigue grabando en su NVR | SD-WAN detecta la falla y pasa al túnel IPsec sobre el Internet de otro proveedor; OSPF cambia de costo 10 a 100. Viajan OT, voz, datos IT, gestión y clips de evento. Los pasos a nivel con fibra tienen además su propio 5G |
| 2. Falla un equipo de red o un servidor de Retiro | Nada | Los FortiGate de Retiro van en clúster, el núcleo y los servidores críticos están duplicados y hay accesos de proveedores distintos: si falla uno, su par toma el control |
| 3. Falla el concentrador VPN o el Internet dedicado del CCO | La visibilidad de los 156 pasos a nivel con router propio mientras cambian de destino | Cada router de paso a nivel tiene un segundo destino de VPN: el FortiGate de Rosario, por su Internet dedicado (8.6.1) |
| 4. Cae el data center de Retiro completo | Videowall, video en vivo y servicios administrativos hasta que vuelva Retiro | Rosario pasa a ser el centro de la estrella: OSPF lleva los túneles a Rosario, se prende la copia del SCADA y la operación sigue desde sus puestos de contingencia |

La figura 4 muestra el escenario 1 con los accesos reales. En un día normal el respaldo está casi vacío: solo mantiene los túneles armados. Cuando se cae el MPLS, lo crítico de las estaciones pasa al respaldo, que está dimensionado justo para eso, y el Internet local y el dedicado no cambian, porque nunca cargan tráfico del MPLS.

Figura 4. Uso de los accesos de Retiro y Campana en un día normal y cuando se cae el MPLS (Mbps con el 30 % de margen, sección 6.1).

### 8.6.1 Rosario como sitio de respaldo del data center

Se elige Rosario porque está a unos 300 km, en el otro extremo del ramal, y es la sede más grande después de Retiro: ya tiene rack, UPS, personal y enlaces de 100 Mbps. Guarda una copia de reserva apagada del SCADA, con la base de datos replicada en forma continua, una central telefónica secundaria y dos puestos de operador, y es el segundo destino de los túneles de los 156 pasos a nivel, que entran por su Internet dedicado. Si cae Retiro, los routers pasan solos a los túneles hacia Rosario (costo OSPF 200 y 1000, sección 8.3) y el jefe de operación prende a mano la copia del SCADA, para que nunca haya dos activos. La recuperación tarda entre 15 y 30 minutos, con los cruces siempre protegidos. En contingencia llegan a Rosario unos 59 Mbps por el MPLS (lo crítico de las otras tres estaciones, de 100 Mbps) y hasta 103,5 Mbps de los pasos a nivel por el Internet dedicado (de 200 Mbps); el respaldo queda libre para su propia función. Una falla adicional del FortiGate de Rosario es una falla doble que se acepta como riesgo residual.

# 9. Presupuesto

Materiales por sede, valorizados con la lista de precios de Tech One Group del 13/11/2026, con el código de cada producto. Valores en USD redondeados a 50 (entre paréntesis, metros).

| Material | Retiro | Campana | San Pedro | San Nicolás | Rosario |
|---|---|---|---|---|---|
| Fibra SM armada GLC-ARMSM-24 (GLC-ARMSM-48 en Rosario) | — | 6.900 (5.500) | 9.400 (7.500) | 12.500 (10.000) | 18.700 (11.000) |
| Accesorios SM: cierres GP-50E (GP45-48 en Rosario), cajas R-1006 en cada paso a nivel, bandejas GLC-BANFO-SCPC, pigtails FO-2369 y patch cords FO-1703 / FO-1001 | — | 950 | 1.250 | 1.700 | 2.350 |
| Accesorios OM3: cajas R-1006, pigtails FO-3102, adaptadores FO-1148 y patch cords FO-6027 | 350 | 200 | 200 | 200 | 200 |
| Cable UTP interior: CE-1428 Cat 6A en Retiro y CE-1423 Cat 6 en el resto (cajas de 305 m) | 9.850 (9.000) | 1.600 (1.800) | 1.300 (1.500) | 1.850 (2.100) | 4.450 (4.900) |
| Cable UTP Cat 6 exterior CE-1424 (cajas de 305 m) | 1.600 (1.800) | 550 (600) | 550 (600) | 800 (900) | 1.350 (1.500) |
| Patch panels CE-4052 / CE-4050, jacks CE-4033 / 4009, patch cords CE-4034 / CE-4017 y face plates CE-4009 | 1.750 | 300 | 250 | 400 | 950 |
| Racks GLC-RACKP-45U-10 (Retiro y Rosario) y GLC-RACKP-30U-60, con organizadores, ventilación GLC-UN.VENT y canal de tensión R-1031 | 4.150 | 850 | 850 | 850 | 1.300 |
| Total por sede | 17.700 | 11.350 | 13.800 | 18.300 | 29.300 |

De uso general, compartido por todas las sedes: fibra multimodo OM3 GLC-RISER-OM3-6 (unos 700 m, prorrateados de la bobina de 2.000 m: USD 600) y herramientas GLC-STRIP-004, GLC-STRIP-001, GLC-CRIMP-003, HT-314 y GLC-TESTER-002 (USD 200), total USD 800. Total de materiales: USD 91.250. Equipamiento activo de Tech One, aparte: 6 switches de andén GLC-G6310PF-8-12 (USD 500), 4 switches de agregación OT GLC-G6328P-24 (USD 1.150), 37 conversores GLC-MC-006 (USD 1.200) en 4 chasis GLC-CHMC-001 (USD 450), 37 SFP FO-1476 en los pasos a nivel (USD 450), 12 SFP FO-1485 (USD 250) y 23 access points GLC-AP-G630-PRO (USD 2.050), total USD 6.050. Tech One no ofrece FortiGate, FortiSwitch, los switches industriales de los talleres, cable S/FTP, NVR, cámaras, teléfonos IP, UPS ni servidores: se cotizan con otro proveedor y no están incluidos, como tampoco la mano de obra. Los gabinetes de los pasos a nivel se presupuestan aparte (sección 8.5.4: USD 2.782.046 de inversión).

# 10. Conclusiones y próximos pasos

La WAN integra el CCO con las cuatro estaciones y los 193 pasos a nivel, y concentra datos, voz, video y OT en una única infraestructura.

El enlace del CCO requiere 194,7 Mbps con margen (se contratan 200), y cada sede cuenta con un respaldo independiente del MPLS.

La segmentación por VLAN y la QoS protegen los servicios críticos de la operación, y la red solo supervisa: los cruces siguen protegidos ante cualquier falla.

Próximos pasos: relevar la infraestructura real de cada sede, validar los supuestos de tráfico, elegir tecnología y proveedor definitivos y detallar la configuración y el plan de implementación.

# 11. Decisiones que pueden bajar el costo

Estas decisiones no cambian el diseño base: cada una baja el costo a cambio de algo que el grupo tiene que evaluar antes de aplicarla.

| Decisión | Qué se ahorra | A cambio |
|---|---|---|
| Opción híbrida: el respaldo y el Internet local en un mismo acceso | Un contrato menos por sede (OPEX) | Si cae el MPLS, lo crítico y la navegación comparten ese acceso; la QoS recorta la navegación |
| San Pedro: solo 4G/5G de doble chip, sin radioenlace a Baradero | Las dos torres de ~30 m (CAPEX alto) | Capacidad variable y sin garantía para los 20 Mbps críticos (sección 8.5.3) |
| Retiro: un solo Internet para respaldo, usuarios y pasos a nivel | Dos de sus cuatro contratos | Un punto único de falla para el respaldo, los 156 pasos a nivel y la navegación |
| Licencias de seguridad: cotizar el hardware por separado de los paquetes de soporte y protección | Los paquetes de varios años encarecen mucho cada firewall | Sin soporte ni actualizaciones de amenazas, el firewall pierde protección |

Las tres primeras cambian la cantidad de accesos acordada (4 en Retiro y Rosario, 3 en las sedes menores y 2 en los pasos a nivel), así que requieren acuerdo antes de modificar las secciones 6.1 y 8.
