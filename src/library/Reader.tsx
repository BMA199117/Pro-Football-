import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useBackClose } from '../back'
import { useT } from '../hooks'

/**
 * Where the pages come from: the public sample pictures, or the full book, whose page links the
 * server hands out a few at a time (and only to Premium coaches).
 */
export type ReaderSource =
  | { images: string[] }
  | { pages: number; fetch: (from: number, to: number) => Promise<string[] | null> }

const CHUNK = 8

/**
 * Full-screen book reader: one page at a time, fitted to the screen width.
 * Arrows / swipe / the buttons move between pages; + and − zoom.
 * Pages are drawn into a canvas with the reader's email over them (a watermark), so there is no
 * file to save and a screenshot shows whose account it came from.
 * `end` is an extra last "page" (after the sample: what Premium gives).
 */
export function Reader({ title, source, start = 1, onPage, onClose, end, mark }: {
  title: string
  source: ReaderSource
  start?: number
  onPage?: (n: number) => void
  onClose: () => void
  end?: ReactNode
  /** watermark text (the coach's email); none for the public sample */
  mark?: string
}) {
  const { t } = useT()
  useBackClose(onClose)
  const pages = 'images' in source ? source.images.length : source.pages
  const total = pages + (end ? 1 : 0)
  const [page, setPage] = useState(Math.min(Math.max(1, start), Math.max(1, pages)))
  const [zoom, setZoom] = useState(1)
  const [busy, setBusy] = useState(true)
  const [err, setErr] = useState(false)
  const [retry, setRetry] = useState(0)
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const width = size.w
  const urls = useRef(new Map<number, string>())
  const imgs = useRef(new Map<number, HTMLImageElement>())

  useEffect(() => { if (page <= pages) onPage?.(page) }, [page, pages, onPage])

  // available room (the screen minus a small margin), re-measured on rotate / resize
  useEffect(() => {
    const el = box.current
    if (!el) return
    const measure = () => setSize({ w: Math.min(el.clientWidth - 16, 1000), h: el.clientHeight - 16 })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  /** The picture of page n (links of the full book are asked for in small groups). */
  const image = useCallback(async (n: number): Promise<HTMLImageElement> => {
    const have = imgs.current.get(n)
    if (have?.complete && have.naturalWidth) return have
    let url = 'images' in source ? source.images[n - 1] : urls.current.get(n)
    if (!url && 'fetch' in source) {
      const from = n, to = Math.min(source.pages, n + CHUNK - 1)
      const got = await source.fetch(from, to)
      if (!got) throw new Error('no access')
      got.forEach((u, i) => urls.current.set(from + i, u))
      url = urls.current.get(n)
    }
    if (!url) throw new Error('no page')
    const img = have ?? new Image()
    img.crossOrigin = 'anonymous'
    imgs.current.set(n, img)
    if (!have) img.src = url
    await (img.complete && img.naturalWidth ? Promise.resolve() : new Promise<void>((res, rej) => { img.onload = () => res(); img.onerror = () => { imgs.current.delete(n); urls.current.delete(n); rej(new Error('load')) } }))
    return img
  }, [source])

  // draw the page (with the watermark), then fetch the next one in the background
  useEffect(() => {
    if (!width || page > pages || !canvas.current) return
    let live = true
    setBusy(true); setErr(false)
    image(page).then((img) => {
      if (!live || !canvas.current) return
      // zoom 1 = the whole page fits on the screen
      const fit = Math.min(size.w, size.h > 200 ? (size.h * img.naturalWidth) / img.naturalHeight : size.w)
      draw(canvas.current, img, fit * zoom, mark)
      setBusy(false)
      if (page < pages) image(page + 1).catch(() => { /* will retry when opened */ })
    }).catch(() => { if (live) { setErr(true); setBusy(false) } })
    return () => { live = false }
  }, [page, pages, width, size, zoom, image, mark, retry])

  const go = useCallback((d: number) => {
    setPage((p) => Math.max(1, Math.min(total || 1, p + d)))
    box.current?.scrollTo({ top: 0 })
  }, [total])

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') go(1)
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1)
      else if (e.key === 'Escape') onClose()
      // no Save / Print of the book
      else if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'p')) e.preventDefault()
    }
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [go, onClose])

  // swipe left / right (only when the page is not zoomed in)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const onTouchStart = (e: React.TouchEvent) => { if (e.touches.length === 1) touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }
  const onTouchEnd = (e: React.TouchEvent) => {
    const s = touch.current
    touch.current = null
    if (!s || zoom > 1) return
    const dx = e.changedTouches[0].clientX - s.x
    const dy = e.changedTouches[0].clientY - s.y
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1)
  }

  const onEnd = !!end && page === total
  return (
    <div className="reader" role="dialog" aria-modal="true" aria-label={title} onContextMenu={(e) => e.preventDefault()}>
      <div className="reader-top">
        <button className="reader-btn" onClick={onClose} aria-label={t('close')} title={t('close')}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <b className="reader-title">{title}</b>
        {!onEnd && pages > 0 && (
          <span className="reader-zoom">
            <button className="reader-btn" onClick={() => setZoom((z) => Math.max(1, +(z - 0.5).toFixed(1)))} disabled={zoom <= 1} aria-label={t('zoomOut')} title={t('zoomOut')}>−</button>
            <button className="reader-btn" onClick={() => setZoom((z) => Math.min(3, +(z + 0.5).toFixed(1)))} disabled={zoom >= 3} aria-label={t('zoomIn')} title={t('zoomIn')}>+</button>
          </span>
        )}
      </div>
      <div className="reader-body" ref={box} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {onEnd ? <div className="reader-end">{end}</div> : (
          <>
            {err && <div className="reader-msg"><p>{t('bookErr')}</p><button className="btn" onClick={() => setRetry((r) => r + 1)}>{t('retry')}</button></div>}
            {busy && !err && <p className="reader-msg small">{t('bookOpening')}</p>}
            <canvas ref={canvas} className="reader-page" aria-label={`${t('pageN')} ${page}`} style={busy || err ? { display: 'none' } : undefined} />
          </>
        )}
      </div>
      <div className="reader-foot">
        <button className="btn ghost" onClick={() => go(-1)} disabled={page <= 1}>‹ {t('prev')}</button>
        <span className="reader-n">{onEnd ? '★' : `${page} / ${pages}`}</span>
        <button className="btn" onClick={() => go(1)} disabled={page >= total}>{t('next')} ›</button>
      </div>
    </div>
  )
}

/** Draw a page picture `width` CSS pixels wide, sharp on dense screens, with the watermark over it. */
function draw(c: HTMLCanvasElement, img: HTMLImageElement, width: number, mark?: string) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = Math.floor(width * dpr)
  const h = Math.floor((w * img.naturalHeight) / img.naturalWidth)
  c.width = w
  c.height = h
  c.style.width = Math.floor(w / dpr) + 'px'
  c.style.height = Math.floor(h / dpr) + 'px'
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, w, h)
  ctx.drawImage(img, 0, 0, w, h)
  if (!mark) return
  // the coach's email, repeated diagonally and faint, plus a small line at the bottom
  const fs = Math.max(12, Math.round(w / 34))
  ctx.save()
  ctx.font = `600 ${fs}px system-ui, sans-serif`
  ctx.fillStyle = 'rgba(20, 60, 40, 0.10)'
  ctx.translate(w / 2, h / 2)
  ctx.rotate(-Math.PI / 6)
  const step = ctx.measureText(mark).width + fs * 4
  const span = Math.hypot(w, h)
  for (let y = -span / 2; y < span / 2; y += fs * 6) {
    for (let x = -span / 2 + ((y / (fs * 6)) % 2 ? step / 2 : 0); x < span / 2; x += step) {
      // dark and light together, so it shows on white pages and on dark pictures alike
      ctx.fillStyle = 'rgba(20, 60, 40, 0.10)'
      ctx.fillText(mark, x, y)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.10)'
      ctx.fillText(mark, x + 1, y + 1)
    }
  }
  ctx.restore()
  ctx.font = `500 ${Math.round(fs * 0.7)}px system-ui, sans-serif`
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)'
  ctx.textAlign = 'center'
  ctx.fillText(`Pro Football · ${mark}`, w / 2, h - fs * 0.6)
}
