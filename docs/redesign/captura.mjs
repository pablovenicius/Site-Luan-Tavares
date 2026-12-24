// Tira print da página inteira com o Chrome sem janela, mantendo a altura da tela real
// (o topo usa 100vh, então não dá para simplesmente abrir uma janela gigante).
// Uso: node docs/redesign/captura.mjs <url> <arquivo.png> <largura> <altura> [celular]
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, out, w = '1440', h = '900', mobile] = process.argv.slice(2);
const W = +w, H = +h, isMobile = mobile === 'celular';
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const port = 9300 + Math.floor(Math.random() * 500);
const prof = mkdtempSync(join(tmpdir(), 'cap-'));
const proc = spawn(chrome, ['--headless=new', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let tabs;
for (let i = 0; i < 50 && !tabs; i++) { await sleep(200); try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch {} }
const ws = new WebSocket(tabs.find((t) => t.type === 'page' && t.url === 'about:blank').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;

await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: isMobile });
if (isMobile) await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
await send('Page.enable');
await send('Page.navigate', { url });
await sleep(5000);
// Rola até o fim devagar para disparar as animações de entrada, depois volta ao topo.
if (process.env.SO_TELA) { await new Promise(r=>setTimeout(r,3000)); const v = await send('Page.captureScreenshot',{format:'png'}); writeFileSync(out, Buffer.from(v.result.data,'base64')); console.log(out,'(1a tela)'); ws.close(); proc.kill(); process.exit(0); }
await evalJs(`(async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=${Math.round(H * 0.6)}){scrollTo(0,y);await new Promise(r=>setTimeout(r,250));}await Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,8000);})));scrollTo(0,0);await new Promise(r=>setTimeout(r,800));const st=document.createElement('style');st.textContent='header{position:absolute!important}a[data-wa=flutuante],div.fixed.bottom-0{display:none!important}';document.head.appendChild(st);await new Promise(r=>setTimeout(r,300));})()`);
const full = await evalJs('document.documentElement.scrollHeight');
const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: W, height: full, scale: 1 } });
writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
console.log(out, W, 'x', full);
ws.close(); proc.kill(); process.exit(0);
