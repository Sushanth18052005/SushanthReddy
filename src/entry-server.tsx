import { renderToString } from 'react-dom/server'

import App from './App'
import { llmsText, structuredData } from './seo'

export function render(): string {
  return renderToString(<App />)
}

export function seoJsonLd(): string {
  return JSON.stringify(structuredData())
}

export function llms(): string {
  return llmsText()
}
