/**
 * Headless check for the résumé dialog: open it from the nav CTA, wait for the
 * PDF pages to rasterise, verify the download link, the Escape close path and
 * the mobile layout. Saves screenshots to .shots-resume.
 */
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const PORT = 9446
const URL_TO_OPEN = process.argv[2] ?? 'http://localhost:4173/'
const OUT = '.shots-resume'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

mkdirSync(OUT, { recursive: true })
const profile = mkdtempSync(join(tmpdir(), 'resume-cdp-'))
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
    '--window-size=1600,1000',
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
const logs = []
let nextId = 0
socket.addEventListener('message', (event) => {
  const msg = JSON.parse(event.data)
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg)
    pending.delete(msg.id)
    return
  }
  if (msg.method === 'Runtime.consoleAPICalled' && (msg.params.type === 'error' || msg.params.type === 'warning')) {
    logs.push(`[${msg.params.type}] ${msg.params.args.map((a) => a.value ?? a.description ?? '').join(' ')}`)
  }
  if (msg.method === 'Runtime.exceptionThrown') {
    logs.push(`[exception] ${msg.params.exceptionDetails?.exception?.description ?? 'unknown'}`)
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
const shot = async (name) => {
  const res = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 })
  if (res.result?.data) writeFileSync(join(OUT, `${name}.jpg`), Buffer.from(res.result.data, 'base64'))
}
const viewport = (width, height) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 })

await new Promise((resolve) => socket.addEventListener('open', resolve, { once: true }))
await send('Page.enable')
await send('Runtime.enable')
await viewport(1600, 1000)
await send('Page.navigate', { url: URL_TO_OPEN })
await sleep(9000)

// Scroll to the contact section so the CTA is visible and revealed.
await evaluate(`document.querySelector('#contact').scrollIntoView({ block: 'start' })`)
await sleep(2600)
await shot('contact-actions')

// Open via the nav CTA (top of page) to test the primary entry point.
await evaluate(`window.scrollTo(0, 0)`)
await sleep(900)
await evaluate(`document.querySelector('.nav__cta').click()`)
await sleep(4500)

const openState = await evaluate(`JSON.stringify({
  open: Boolean(document.querySelector('dialog.resume')?.open),
  canvases: document.querySelectorAll('.resume__page').length,
  canvasW: document.querySelector('.resume__page')?.width ?? 0,
  canvasH: document.querySelector('.resume__page')?.height ?? 0,
  state: document.querySelector('.resume__state')?.textContent?.trim() ?? null,
  download: document.querySelector('.resume__actions a[download]')?.getAttribute('href') ?? null,
  downloadAttr: document.querySelector('.resume__actions a[download]')?.getAttribute('download') ?? null,
  htmlOverflow: document.documentElement.style.overflow,
  pagesLabel: document.querySelector('.resume__meta')?.textContent?.replace(/\\s+/g, ' ').trim() ?? null,
})`)
console.log('desktop open state:', openState)
await shot('desktop')

// Close with Escape (native cancel event -> animated close).
await evaluate(`document.querySelector('dialog.resume').dispatchEvent(new Event('cancel', { cancelable: true }))`)
await sleep(700)
console.log('after esc, dialog present:', await evaluate(`Boolean(document.querySelector('dialog.resume'))`))
console.log('after esc, overflow reset:', JSON.stringify(await evaluate(`document.documentElement.style.overflow`)))

// Mobile: open from the 390px menu.
await viewport(390, 844)
await sleep(600)
await evaluate(`window.scrollTo(0, 0)`)
await evaluate(`document.querySelector('.nav__toggle').click()`)
await sleep(900)
await evaluate(`document.querySelector('.menu__link[href="#contact"]')?.click()`)
await sleep(2200)
await evaluate(`document.querySelector('#contact')?.scrollIntoView({ block: 'start' })`)
await sleep(1500)
await shot('mobile-contact')
await evaluate(`[...document.querySelectorAll('#contact a.btn')].find(a => a.textContent.includes('Preview'))?.click()`)
await sleep(5000)
console.log(
  'mobile open state:',
  await evaluate(
    `JSON.stringify({ open: Boolean(document.querySelector('dialog.resume')?.open), canvases: document.querySelectorAll('.resume__page').length, canvasW: document.querySelector('.resume__page')?.width ?? 0, scrollable: (() => { const p = document.querySelector('.resume__preview'); return p ? p.scrollHeight > p.clientHeight : null })(), actionsRow: (() => { const a = document.querySelector('.resume__actions'); return a ? getComputedStyle(a).flexDirection : null })() })`,
  ),
)
await shot('mobile')
await evaluate(`document.querySelector('.resume__close').click()`)
await sleep(700)
console.log('after close button, dialog present:', await evaluate(`Boolean(document.querySelector('dialog.resume'))`))

console.log('console problems:', logs.length ? `\n${logs.slice(0, 8).join('\n')}` : 'none')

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
