// Shared drawing code for the network figures (canvas, deterministic).
(function () {
  const W = 1920, H = 1080, GREEN = '#84BD00', ORANGE = '#F2A900', BORD = '#8C1D2F', CIAN = '#00A3E0';
  const P = RAMAL.st.map(p => ({ x: p[0], y: p[1] }));
  const clamp = x => Math.max(0, Math.min(1, x));
  const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
  const back = x => { x = clamp(x); const c = 1.8; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const frac = x => x - Math.floor(x);
  const FONT = '"Segoe UI", Arial, sans-serif';

  // Quadratic arc a->b bowed toward the north-east (river side).
  function arc(a, b, bow) {
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
    let px = -dy / d, py = dx / d;
    if (px - py < 0) { px = -px; py = -py; }
    const c = { x: (a.x + b.x) / 2 + px * bow * d, y: (a.y + b.y) / 2 + py * bow * d };
    const pt = u => { const v = 1 - u; return { x: v * v * a.x + 2 * v * u * c.x + u * u * b.x, y: v * v * a.y + 2 * v * u * c.y + u * u * b.y }; };
    let len = 0, q = pt(0);
    for (let i = 1; i <= 40; i++) { const r = pt(i / 40); len += Math.hypot(r.x - q.x, r.y - q.y); q = r; }
    return { pt, len };
  }

  function strokeArc(ctx, A, draw, color, w, dash, alpha) {
    if (alpha <= 0.002 || draw <= 0) return;
    ctx.save();
    ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = dash && dash[0] < 4 ? 'round' : 'butt';
    ctx.setLineDash(dash || []);
    ctx.beginPath();
    const n = 64, m = Math.max(1, Math.ceil(n * draw));
    for (let i = 0; i <= m; i++) { const p = A.pt(Math.min(draw, i / n)); i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); }
    ctx.stroke(); ctx.restore();
  }

  function glow(ctx, p, r, color, a) {
    if (a <= 0.003) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= a;
    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
    g.addColorStop(0, color); g.addColorStop(0.35, color + '88'); g.addColorStop(1, color + '00');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 3, 0, 7); ctx.fill();
    ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#fff'; ctx.globalAlpha *= 0.9;
    ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.55, 0, 7); ctx.fill(); ctx.restore();
  }

  // L: {A, draw, alpha, solid, grey, color, w, flow, n, rev, cyc, off, pcolor, ka, kaA}
  function drawLink(ctx, L, t) {
    const grey = L.grey || 0, solid = L.solid == null ? 1 : L.solid, w = L.w;
    if (L.alpha <= 0.002) return;
    ctx.save(); ctx.globalAlpha *= L.alpha;
    if (solid > 0.01 && grey < 0.99) strokeArc(ctx, L.A, L.draw, 'rgba(0,0,0,.35)', w + 4, null, solid * (1 - grey));
    strokeArc(ctx, L.A, L.draw, L.color, w, null, solid * (1 - grey));
    strokeArc(ctx, L.A, L.draw, L.color, w, [20, 14], (1 - solid) * (1 - grey));
    strokeArc(ctx, L.A, L.draw, '#C8C8C4', 5, [1, 15], grey);
    ctx.restore();
    if (L.draw < 0.999) return;
    const fl = (L.flow || 0) * L.alpha;
    for (let i = 0; i < L.n; i++) {
      const u = frac(t * L.cyc + i / L.n + (L.off || 0)), e = Math.min(1, u * 12, (1 - u) * 12);
      glow(ctx, L.A.pt(u), 6.5, L.pcolor || GREEN, fl * e);
    }
    for (let i = 0; i < (L.rev || 0); i++) {
      const u = 1 - frac(t * L.cyc * 0.8 + (i + 0.5) / L.rev + (L.off || 0) + 0.3), e = Math.min(1, u * 12, (1 - u) * 12);
      glow(ctx, L.A.pt(u), 5, L.pcolor || GREEN, fl * 0.8 * e);
    }
    if (L.ka) {
      const u = frac(t * L.ka + (L.off || 0)), e = Math.min(1, u * 12, (1 - u) * 12);
      glow(ctx, L.A.pt(u), 4, ORANGE, (L.kaA == null ? 1 : L.kaA) * L.alpha * e);
    }
  }

  function shadowText(ctx, s, x, y, size, align, color, alpha, weight) {
    if (alpha <= 0.003) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.font = (weight || '600') + ' ' + size + 'px ' + FONT;
    ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = color || '#fff';
    ctx.shadowColor = 'rgba(0,0,0,.85)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 2;
    ctx.fillText(s, x, y); ctx.restore();
  }

  function pill(ctx, s, cx, cy, size, alpha, fill, dot) {
    if (alpha <= 0.003) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.font = '700 ' + size + 'px ' + FONT;
    const pad = size * 0.6, tw = ctx.measureText(s).width, d = dot ? size * 0.9 : 0, w = tw + pad * 2 + d, h = size * 1.7;
    ctx.fillStyle = fill || 'rgba(20,18,12,.78)'; ctx.beginPath(); ctx.roundRect(cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fill();
    if (dot) { ctx.fillStyle = dot; ctx.beginPath(); ctx.arc(cx - w / 2 + pad + size * 0.25, cy, size * 0.25, 0, 7); ctx.fill(); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff';
    ctx.fillText(s, cx + d / 2, cy + 1); ctx.restore();
  }

  function xmark(ctx, x, y, r, color) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = Math.max(3, r * 0.18); ctx.lineCap = 'round';
    const k = r * 0.5; ctx.beginPath(); ctx.moveTo(x - k, y - k); ctx.lineTo(x + k, y + k); ctx.moveTo(x + k, y - k); ctx.lineTo(x - k, y + k); ctx.stroke(); ctx.restore();
  }

  // N: {i, r, pop, ring, bord, labels:[{s,a}], anchor, size}
  function drawNode(ctx, N, t) {
    const p = P[N.i], s = back(N.pop); if (s <= 0.001) return;
    const r = N.r * s, a = clamp(N.pop * 3), b = N.bord || 0;
    ctx.save(); ctx.globalAlpha *= a;
    if (N.ring > 0.01) {
      ctx.save(); ctx.globalAlpha *= N.ring; ctx.strokeStyle = CIAN; ctx.lineWidth = 7;
      ctx.shadowColor = CIAN; ctx.shadowBlur = 22;
      ctx.beginPath(); ctx.arc(p.x, p.y, (r + 16) * (1 + 0.04 * Math.sin(t * Math.PI)), 0, 7); ctx.stroke(); ctx.restore();
    }
    ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 14;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    ctx.save(); ctx.globalAlpha *= b; ctx.fillStyle = BORD; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.fill(); ctx.restore();
    ctx.strokeStyle = b > 0.5 ? '#fff' : '#211E16'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 7); ctx.stroke();
    if (b > 0.5) xmark(ctx, p.x, p.y, r * 1.5, '#fff');
    else { ctx.fillStyle = N.ring ? CIAN : GREEN; ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.45, 0, 7); ctx.fill(); }
    ctx.restore();
    const sz = N.size || 36;
    for (const l of N.labels || []) {
      if (N.anchor === 'right') shadowText(ctx, l.s, p.x + r + 30, p.y - 6, sz, 'left', '#fff', l.a * a, '700');
      else if (N.anchor === 'below') shadowText(ctx, l.s, p.x - 60, p.y + r + 58, sz, 'left', '#fff', l.a * a, '700');
      else shadowText(ctx, l.s, p.x - r - 24, p.y + 4, sz, 'right', '#fff', l.a * a, '700');
    }
  }

  // S: {links, nodes, marks, caption:{s,a}, badges:[{s,x,y,a,dot}], out, legend}
  function draw(ctx, img, t, S) {
    ctx.clearRect(0, 0, W, H); ctx.drawImage(img, 0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = S.out == null ? 1 : S.out;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath();
    RAMAL.line.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore();
    for (const L of S.links) drawLink(ctx, L, t);
    for (const m of S.marks || []) {
      if (m.a <= 0.003) continue;
      ctx.save(); ctx.globalAlpha *= m.a; const s = back(m.s);
      ctx.save(); ctx.globalAlpha *= clamp(1 - m.ring); ctx.strokeStyle = BORD; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(m.x, m.y, 30 + 90 * m.ring, 0, 7); ctx.stroke(); ctx.restore();
      ctx.fillStyle = BORD; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(m.x, m.y, 30 * s, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke(); xmark(ctx, m.x, m.y, 40 * s, '#fff'); ctx.restore();
    }
    for (const N of S.nodes) drawNode(ctx, N, t);
    for (const b of S.badges || []) pill(ctx, b.s, b.x, b.y, 32, b.a, b.fill, b.dot);
    if (S.caption) pill(ctx, S.caption.s, 1150, 72, 50, S.caption.a);
    ctx.save(); ctx.globalAlpha *= (S.legend == null ? 1 : S.legend);
    ctx.strokeStyle = GREEN; ctx.lineWidth = 6; ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 6;
    ctx.beginPath(); ctx.moveTo(40, 150); ctx.lineTo(100, 150); ctx.stroke();
    ctx.strokeStyle = ORANGE; ctx.lineWidth = 4; ctx.setLineDash([14, 9]); ctx.beginPath(); ctx.moveTo(40, 200); ctx.lineTo(100, 200); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.globalAlpha *= (S.legend == null ? 1 : S.legend);
    shadowText(ctx, 'MPLS', 116, 150, 30, 'left', '#fff', 1, '600');
    shadowText(ctx, 'Respaldo IPsec', 116, 200, 30, 'left', '#fff', 1, '600');
    ctx.restore();
    shadowText(ctx, 'Imagen: Esri · Datos: OpenStreetMap', 30, H - 26, 22, 'left', 'rgba(255,255,255,.8)', 1, '400');
    ctx.restore();
  }

  function setup(dur, scene) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; document.documentElement.appendChild(cv);
    const ctx = cv.getContext('2d'), img = new Image(), ready = new Promise(r => { img.onload = r; }); img.src = 'terreno.jpg';
    window.DURATION = dur;
    window.renderAt = async t => { await ready; draw(ctx, img, t, scene(t)); };
    if (!/record=1/.test(location.search)) {
      const t0 = performance.now(); const loop = () => { window.renderAt(((performance.now() - t0) / 1000) % dur); requestAnimationFrame(loop); }; loop();
    }
  }

  const NAMES = ['Retiro · CCO', 'Campana', 'San Pedro', 'San Nicolás', 'Rosario · respaldo'];
  window.Red = { W, H, P, GREEN, ORANGE, BORD, CIAN, ease, clamp, arc, setup, NAMES, frac };
})();
