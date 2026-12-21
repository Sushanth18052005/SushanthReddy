import { useEffect, useRef, useState } from 'react'
import type { PDFDocumentLoadingTask } from 'pdfjs-dist'

import { profile } from '../data/profile'
import { lockScroll } from '../lib/scroll'

type Status = 'loading' | 'ready' | 'error'

/**
 * In-page résumé viewer. The PDF is fetched and rasterised to canvas with
 * pdf.js only when the dialog opens; the download link inside the dialog uses
 * the same static file so no-JS visitors still reach it directly.
 */
export function ResumeDialog({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const pagesRef = useRef<HTMLDivElement | null>(null)
  const closingRef = useRef(false)
  const openerRef = useRef<HTMLElement | null>(null)
  const [status, setStatus] = useState<Status>('loading')
  const [pages, setPages] = useState(0)
  const [closing, setClosing] = useState(false)

  // Open as a modal so the rest of the page is inert, focus is trapped and
  // Escape works natively. The is-open class drives the entry animation.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    dialog.showModal()
    lockScroll(true)
    const frame = window.requestAnimationFrame(() => dialog.classList.add('is-open'))

    return () => {
      window.cancelAnimationFrame(frame)
      lockScroll(false)
      if (dialog.open) dialog.close()
      openerRef.current?.focus({ preventScroll: true })
      openerRef.current = null
    }
  }, [])

  useEffect(() => {
    const container = pagesRef.current
    if (!container) return

    let cancelled = false
    let activeTask: { cancel: () => void } | null = null
    let loadingTask: PDFDocumentLoadingTask | null = null

    const run = async () => {
      try {
        container.replaceChildren()
        const [pdfjs, worker] = await Promise.all([
          import('pdfjs-dist'),
          import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
        ])
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default

        loadingTask = pdfjs.getDocument({ url: profile.resumeUrl })
        const pdf = await loadingTask.promise
        if (cancelled) return
        setPages(pdf.numPages)

        const styles = window.getComputedStyle(container)
        const innerWidth =
          container.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight)
        const cssWidth = Math.max(240, Math.min(innerWidth || 720, 800))
        const dpr = Math.min(window.devicePixelRatio || 1, 2)

        for (let n = 1; n <= pdf.numPages; n += 1) {
          if (cancelled) return
          const page = await pdf.getPage(n)
          const base = page.getViewport({ scale: 1 })
          const viewport = page.getViewport({ scale: (cssWidth / base.width) * dpr })

          const canvas = document.createElement('canvas')
          canvas.width = Math.floor(viewport.width)
          canvas.height = Math.floor(viewport.height)
          canvas.className = 'resume__page'
          canvas.setAttribute('role', 'img')
          canvas.setAttribute('aria-label', `Résumé page ${n} of ${pdf.numPages}`)
          container.appendChild(canvas)

          const task = page.render({ canvas, viewport, background: '#ffffff' })
          activeTask = task
          await task.promise
          activeTask = null
          if (cancelled) return
        }

        if (!cancelled) setStatus('ready')
      } catch (error) {
        if (cancelled) return
        if ((error as { name?: string } | null)?.name === 'RenderingCancelledException') return
        console.error('Résumé preview failed to render', error)
        setStatus('error')
      }
    }

    void run()

    return () => {
      cancelled = true
      activeTask?.cancel()
      if (loadingTask) void loadingTask.destroy()
    }
  }, [])

  const requestClose = () => {
    if (closingRef.current) return
    closingRef.current = true
    setClosing(true)
    const dialog = dialogRef.current
    dialog?.classList.remove('is-open')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.setTimeout(onClose, reduced ? 0 : 320)
  }

  return (
    <dialog
      ref={dialogRef}
      className={['resume', closing ? 'is-closing' : ''].filter(Boolean).join(' ')}
      aria-labelledby="resume-title"
      onCancel={(event) => {
        event.preventDefault()
        requestClose()
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) requestClose()
      }}
    >
      <div className="resume__panel">
        <header className="resume__bar">
          <div className="resume__bar-lead">
            <span className="lab lab--ember">Résumé</span>
            <span className="resume__file">Peddireddy Sushanth Reddy · PDF</span>
          </div>
          <button className="resume__close" type="button" onClick={requestClose} aria-label="Close résumé preview">
            <span>Close</span>
            <kbd>Esc</kbd>
            <span className="resume__close-x" aria-hidden="true">
              ×
            </span>
          </button>
        </header>

        <div className="resume__body">
          <div className="resume__preview" aria-busy={status === 'loading'}>
            <div ref={pagesRef} className="resume__pages" />

            {status === 'loading' ? (
              <div className="resume__state" role="status">
                <span className="resume__spinner" aria-hidden="true" />
                <span>Rendering résumé</span>
              </div>
            ) : null}

            {status === 'error' ? (
              <div className="resume__state resume__state--error" role="alert">
                <p>Preview could not be rendered in this browser.</p>
                <a
                  className="link-u link-u--ember"
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open the PDF in a new tab
                </a>
              </div>
            ) : null}
          </div>

          <aside className="resume__side">
            <div className="resume__side-copy">
              <span className="lab">Document</span>
              <h2 id="resume-title" className="resume__title">
                Résumé
              </h2>
              <p className="resume__meta">
                {profile.legalName}
                <br />
                Software Engineer &amp; AI/ML Developer
                <br />
                <span className="muted">
                  PDF · {pages > 0 ? `${pages} ${pages === 1 ? 'page' : 'pages'}` : 'one page'}
                </span>
              </p>
            </div>

            <div className="resume__actions">
              <a
                className="btn btn--solid"
                href={profile.resumeUrl}
                download="Sushanth_Reddy_Resume.pdf"
              >
                Download PDF
                <span className="btn__arrow" aria-hidden="true">
                  ↓
                </span>
              </a>
              <a className="btn" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                Open in new tab
                <span className="btn__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>

            <p className="resume__note">Updated December 2026. One page, print-ready.</p>
          </aside>
        </div>
      </div>
    </dialog>
  )
}
