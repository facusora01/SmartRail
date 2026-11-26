# Smart Rail · Docs

## Qué es

Portal web estático con las simulaciones interactivas del TP final de TA048 Redes: el diseño de una red WAN regional para un operador ferroviario ficticio, Smart Rail, en el ramal Retiro–Rosario. Se publica en GitHub Pages con el workflow `.github/workflows/deploy-pages.yml` en cada push a `main`.

## Para qué existe

Para que el grupo (Feli, Trini, Facu, Joa y Lázaro) y la cátedra vean el diseño funcionando: cómo viaja cada servicio, qué pasa cuando algo falla y cómo se arma cada sede. El documento escrito vive en Google Drive; el repo refleja su pestaña «Versión condensada», exportada en `content/version-condensada.md`.

## Decisiones que importan

- **La versión condensada del Drive es la fuente de verdad.** Si el documento cambia, se actualizan primero `content/version-condensada.md` y después el portal y las simulaciones.
- **Sin build ni dependencias.** Todo es HTML, CSS y JS a mano en `site/`. Las simulaciones 1 a 3 son exportaciones de un editor de diseño (React y un runtime `x-dc` embebidos, con tipografías en base64); sus datos están en la clase `Component` al final de cada archivo. Las 4 y 5 son HTML plano con `assets/fonts.css`.
- **Estrella doble.** Retiro es el hub principal y Rosario el secundario (sección 8.6.1). Ya no hay sede Talleres Rosario: las simulaciones 2 y 3 todavía la tienen y están marcadas como versión anterior.
- **La simulación 5 reemplaza a la 3.** La 3 modelaba el MPLS como fibra junto a la vía y cortes en cualquier km; en el diseño vigente el MPLS es la red del operador y las fallas son las cuatro de la sección 8.6.
- **Probar local:** `python -m http.server 8765 --directory site` (configurado en `.claude/launch.json`).
