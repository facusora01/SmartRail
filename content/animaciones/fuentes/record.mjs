// Records an animation page frame by frame and encodes MP4 + GIF.
// The page must define window.renderAt(tSeconds) (may return a Promise) and window.DURATION (seconds).
// Usage: node record.mjs page.html out-name [--fps 30] [--gif-fps 15] [--gif-width 960]
import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const page = resolve(args[0]);
const name = args[1];
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? Number(args[i + 1]) : d; };
const FPS = opt("--fps", 30), GIF_FPS = opt("--gif-fps", 15), GIF_W = opt("--gif-width", 960);
const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "out");
mkdirSync(outDir, { recursive: true });
const frames = join(outDir, name + "-frames");
rmSync(frames, { recursive: true, force: true });
mkdirSync(frames, { recursive: true });

const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const port = 9300 + Math.floor(Math.random() * 500);
const profile = mkdtempSync(join(tmpdir(), "rec-"));
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1920,1080", "about:blank"], { stdio: "ignore" });

let ws;
for (let i = 0; i < 50; i++) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    const t = list.find((x) => x.type === "page");
    if (t) { ws = new WebSocket(t.webSocketDebuggerUrl); break; }
  } catch {}
  await new Promise((r) => setTimeout(r, 200));
}
await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pending = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expr) => { const m = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (m.result?.exceptionDetails) throw new Error(JSON.stringify(m.result.exceptionDetails)); return m.result?.result?.value; };

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: pathToFileURL(page).href + "?record=1" });
for (let i = 0; i < 100; i++) { if (await evalJs("typeof window.renderAt==='function' && document.readyState==='complete'")) break; await new Promise((r) => setTimeout(r, 100)); }
await evalJs("document.fonts ? document.fonts.ready.then(()=>1) : 1");
const dur = await evalJs("window.DURATION");
const n = Math.round(dur * FPS);
console.log(`${name}: ${dur}s, ${n} frames`);
for (let f = 0; f < n; f++) {
  await evalJs(`Promise.resolve(window.renderAt(${f / FPS})).then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))`);
  const shot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(join(frames, String(f).padStart(5, "0") + ".png"), Buffer.from(shot.result.data, "base64"));
}
ws.close(); chrome.kill();

const ff = spawnSync("python", ["-I", "-c", "import imageio_ffmpeg as f;print(f.get_ffmpeg_exe())"]).stdout.toString().trim();
const mp4 = join(outDir, name + ".mp4"), gif = join(outDir, name + ".gif");
const run = (a) => { const r = spawnSync(ff, ["-y", "-loglevel", "error", ...a], { stdio: "inherit" }); if (r.status) throw new Error("ffmpeg failed"); };
run(["-framerate", String(FPS), "-i", join(frames, "%05d.png"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-movflags", "+faststart", mp4]);
run(["-framerate", String(FPS), "-i", join(frames, "%05d.png"), "-vf",
  `fps=${GIF_FPS},scale=${GIF_W}:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=192:stats_mode=diff[p];[b][p]paletteuse=dither=sierra2_4a`, gif]);
// poster frame (last frame) for static fallback
spawnSync(ff, ["-y", "-loglevel", "error", "-sseof", "-0.1", "-i", mp4, "-frames:v", "1", join(outDir, name + "-poster.png")]);
rmSync(profile, { recursive: true, force: true });
console.log("wrote", mp4, gif);
