# Animated figures for the Smart Rail slides — shared spec

Folder: this file's folder (`anim/`). Everything you write goes here. Do not touch any other folder.

## Context
University presentation (FIUBA, Redes) in Spanish: a regional WAN for a ~313 km railway branch Retiro → Rosario
with five sites (Retiro = CCO/control center + data center, Campana, San Pedro, San Nicolás, Rosario = terminal and
backup of the CCO) and 193 vehicular level crossings ("pasos a nivel"). The slides are 16:9 with an off-white
background. Each figure is an animation that will be inserted in a slide as GIF (Google Slides) and MP4.

## Hard rules
- One self-contained HTML page per figure, 1920×1080 viewport, no external network requests (no CDNs, no web fonts).
  Local assets in this folder may be referenced by relative path (`terreno.jpg`, `ramal-px.json` — fetch() of a local
  JSON fails on file://, so inline the JSON data you need into the page or a .js file loaded with <script src>).
- The page MUST define `window.DURATION` (seconds, 10–20 s) and `window.renderAt(t)` that draws the exact frame for
  time `t` deterministically (no Math.random at render time — use a seeded PRNG; no reliance on real time).
  When opened normally (no `?record=1` in the URL), it autoplays in a loop with requestAnimationFrame calling renderAt.
- Record with: `node record.mjs <page>.html <name>` → writes `out/<name>.mp4`, `out/<name>.gif`, `out/<name>-poster.png`
  and `out/<name>-frames/*.png`. Use `--fps 30` (default). Takes a minute or two.
- SIMPLE and minimal: only the key idea, very few words, large and legible at slide size (min ~28 px text at 1920 wide).
  Spanish, accents correct. No paragraphs, no IPs, no logos.
- Motion: calm, eased (ease-in-out, exponential follow), continuous. Things that represent network traffic move along
  the real path of the link (packets/dots/dashes flowing). Loop-friendly: the last second should ease back to (or hold)
  a state that cuts cleanly to frame 0.
- Palette: background #FAFAF8, text #211E16, secondary text #4A4B47, green #84BD00 (MPLS / healthy / network),
  orange #F2A900 (backup / respaldo), bordó #8C1D2F (failure), cian #00A3E0 (UTP / Retiro highlight), light grey
  #DADAD8. Over satellite imagery use white text with a soft dark shadow, and slightly darken the imagery
  (e.g. 15–25 % black overlay) so overlays pop.
- Font: `font-family: "Segoe UI", Arial, sans-serif`.
- Verify: after recording, Read 4–6 frames from `out/<name>-frames/` spread across the timeline and check legibility,
  spelling, overlaps, that nothing is cut off, and that motion reads. Fix and re-record until it looks professional.

## Shared data
- `terreno.jpg`: 1920×1080 real satellite image (Esri World Imagery) framing the whole branch.
- `ramal-px.json`: `{w,h,kmTotal, line:[[x,y,km],...] (ordered route Retiro→Rosario in pixels of terreno.jpg),
  stations:[{name,km,xy:[x,y]}] (Retiro, Campana, San Pedro, San Nicolás, Rosario),
  pans:[{km,c,xy}] (193 level crossings; c = 'g' protected (35), 'r' no barrier (10), 'y' no data (148))}`.
  Source credit to show small in a corner of map figures: "Imagen: Esri · Datos: OpenStreetMap".

## Final reply
Reply in at most 6 lines: files produced (absolute paths of mp4, gif, poster), duration, GIF size in MB, and any
known weakness.
