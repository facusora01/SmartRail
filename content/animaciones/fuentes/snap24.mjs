import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
const page = resolve(process.argv[2]); const times = process.argv.slice(3).map(Number);
mkdirSync("snaps", { recursive: true });
const port = 9800 + Math.floor(Math.random() * 100), profile = mkdtempSync(join(tmpdir(), "snap-"));
const chrome = spawn("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--hide-scrollbars", "--allow-file-access-from-files", "--window-size=1920,1080", "about:blank"], { stdio: "ignore" });
let ws; for (let i = 0; i < 50; i++) { try { const l = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); const t = l.find(x => x.type === "page"); if (t) { ws = new WebSocket(t.webSocketDebuggerUrl); break; } } catch {} await new Promise(r => setTimeout(r, 200)); }
await new Promise(r => ws.addEventListener("open", r));
let id = 0; const pend = new Map(); ws.addEventListener("message", e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async x => (await send("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true })).result;
await send("Page.enable"); await send("Emulation.setDeviceMetricsOverride", { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url: pathToFileURL(page).href + "?record=1" });
for (let i = 0; i < 100; i++) { const r = await ev("typeof window.renderAt==='function'&&document.readyState==='complete'"); if (r.result?.value) break; await new Promise(r => setTimeout(r, 100)); }
for (const t of times) { const r = await ev(`window.renderAt(${t});1`); if (r.exceptionDetails) console.log(JSON.stringify(r.exceptionDetails)); const s = await send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: 1920, height: 955, scale: 1 } }); writeFileSync(`snaps/s${t}.png`, Buffer.from(s.result.data, "base64")); }
ws.close(); chrome.kill(); rmSync(profile, { recursive: true, force: true });
