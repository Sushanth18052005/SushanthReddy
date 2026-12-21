import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const PORT = 9445
const URL_TO_OPEN = process.argv[2] ?? 'http://localhost:4173/'
const OUT = process.argv[3] ?? join(process.cwd(), '.shots')
const W = Number(process.env.SHOT_W ?? 1600)
const H = Number(process.env.SHOT_H ?? 1000)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

mkdirSync(OUT, { recursive: true })
const profile = mkdtempSync(join(tmpdir(), 'section-cdp-'))
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(
  (p) => existsSync(p),
)

const child = spawn(
  exe,
  [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    '--disable-gpu',
    '--enable-unsafe-swiftshader',
    '--hide-scrollbars',
    `--window-size=${W},${H}`,
    'about:blank',
  ],
  { stdio: 'ignore', detached: true },
)
child.unref()

for (let i = 0; i < 60; i += 1) {
  await sleep(250)
  try {
    const res = await fetch(`http://127.0.0.1:${PORT}/json/version`)
    if (res.ok) break
  } catch {
    /* retry */
  }
}

const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
const target = list.find((e) => e.type === 'page' && !e.url.startsWith('devtools://'))
const socket = new WebSocket(target.webSocketDebuggerUrl)
const pending = new Map()
let nextId = 0
socket.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data)
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg)
    pending.delete(msg.id)
  }
})
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const id = ++nextId
    pending.set(id, resolve)
    socket.send(JSON.stringify({ id, method, params }))
  })
const evaluate = async (expression) =>
  (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result?.result?.value

await new Promise((resolve) => socket.addEventListener('open', resolve, { once: true }))
await send('Page.enable')
await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url: URL_TO_OPEN })
await sleep(8500)

const shots = [
  ['hero', '#top', 0],
  ['experience', '#experience', -60],
  ['recognition', '#recognition', -40],
  ['faq', '#faq', -40],
  ['contact', '#contact', -40],
]

for (const [name, selector, offset] of shots) {
  await evaluate(
    `(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return 0; const y = el.getBoundingClientRect().top + window.scrollY + (${offset}); window.scrollTo(0, Math.max(0, y)); return Math.round(y) })()`,
  )
  await sleep(2600)
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 80 })
  const data = shot.result?.data
  if (data) writeFileSync(join(OUT, `${name}.jpg`), Buffer.from(data, 'base64'))
  console.log('shot', name)
}

socket.close()
try {
  const version = await (await fetch(`http://127.0.0.1:${PORT}/json/version`)).json()
  const b = new WebSocket(version.webSocketDebuggerUrl)
  await new Promise((r) => b.addEventListener('open', r, { once: true }))
  b.send(JSON.stringify({ id: 1, method: 'Browser.close' }))
  await sleep(400)
} catch {
  /* ignore */
}
rmSync(profile, { recursive: true, force: true })
process.exit(0)
