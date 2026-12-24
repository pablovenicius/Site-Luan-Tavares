// Prints da abertura em vários instantes e da página inteira (rolando tela a tela, sem cortar o que é fixo).
// Uso: node docs/redesign/quadros.mjs <url> <pasta> <prefixo> <largura> <altura> [celular]
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [url, dir, pre, w = '1440', h = '900', mobile] = process.argv.slice(2);
mkdirSync(dir, { recursive: true });
const W = +w, H = +h, isMobile = mobile === 'celular';
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const port = 9300 + Math.floor(Math.random() * 500);
const prof = mkdtempSync(join(tmpdir(), 'cap-'));
const proc = spawn(chrome, ['--headless=new', '--hide-scrollbars', '--autoplay-policy=no-user-gesture-required', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tabs;
for (let i = 0; i < 50 && !tabs; i++) { await sleep(200); try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); } catch {} }
const ws = new WebSocket(tabs.find((t) => t.type === 'page' && t.url === 'about:blank').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pend = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evalJs = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
const tela = async (nome) => { const v = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 }); writeFileSync(join(dir, `${pre}-${nome}.jpg`), Buffer.from(v.result.data, 'base64')); };

await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: isMobile });
if (isMobile) await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
await send('Page.enable');
await send('Page.navigate', { url });
const t0 = Date.now();
for (const ms of (process.env.TEMPOS || "900,1900,2400,3300,5000,9000").split(",").map(Number)) { await sleep(Math.max(0, ms - (Date.now() - t0))); await tela(`a${String(ms).padStart(4, '0')}`); }
if (process.env.MENU) { await evalJs(`document.querySelector('[aria-controls=menu-capitulos]').click(); new Promise(r => setTimeout(r, 1500))`); await tela('menu'); await evalJs(`document.querySelector('[aria-label="Fechar menu"]').click(); new Promise(r => setTimeout(r, 1200))`); }
// página inteira, uma tela por vez
const total = await evalJs('document.documentElement.scrollHeight');
let n = 0;
for (let y = H; y < total; y += Math.round(H * 0.9)) {
  await evalJs(`scrollTo(0, ${y}); new Promise(r => setTimeout(r, 1300))`);
  await tela(`r${String(++n).padStart(2, '0')}`);
}
console.log('ok', total, n);
ws.close(); proc.kill(); process.exit(0);
