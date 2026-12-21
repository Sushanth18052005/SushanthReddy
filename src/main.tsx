import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

import '@fontsource-variable/inter'
import '@fontsource-variable/fraunces/standard.css'
import '@fontsource-variable/jetbrains-mono'

import './index.css'
import App from './App'

const root = document.getElementById('root')

if (!root) {
  throw new Error('Root container #root was not found in the document.')
}

/* Reveal primitives hide content until GSAP animates it in. Flagging the root
 * first means the hide only ever applies when JavaScript is actually running.
 * The build prerenders markup into #root, so hydration (not a fresh render)
 * keeps the server HTML and immediately attaches interactivity. */
document.documentElement.classList.add('js-ready')

const prefersReducedMotion =
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (prefersReducedMotion) {
  document.documentElement.classList.add('reduced-motion')
}

const tree = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production build prerenders the app into #root, in which case hydration
// must attach to that markup. In dev the marker is only a comment node, so
// there is no element child and a fresh client render is the right path.
if (root.firstElementChild !== null) {
  hydrateRoot(root, tree)
} else {
  createRoot(root).render(tree)
}
