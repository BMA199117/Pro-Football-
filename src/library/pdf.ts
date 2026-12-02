/*
 * PDF tools (pdf.js) for the admin panel only: open the book the admin picked and turn its pages
 * into pictures (cover, sample pages, and every page of the full book). Coaches never download
 * the PDF; they read those pictures. Loaded only when the admin picks a file.
 */
import type { PDFDocumentProxy } from 'pdfjs-dist/legacy/build/pdf.mjs'

export type { PDFDocumentProxy }

let lib: Promise<typeof import('pdfjs-dist/legacy/build/pdf.mjs')> | null = null
function pdfjs() {
  if (!lib) {
    lib = Promise.all([
      import('pdfjs-dist/legacy/build/pdf.mjs'),
      import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'),
    ]).then(([m, w]) => {
      m.GlobalWorkerOptions.workerSrc = w.default
      return m
    })
  }
  return lib
}

/** Open a PDF from a file the admin picked (or downloaded back from storage). */
export async function openPdf(src: ArrayBuffer): Promise<PDFDocumentProxy> {
  const m = await pdfjs()
  return m.getDocument({ data: new Uint8Array(src) }).promise
}

/** A page as a JPEG picture (for covers and sample pages made in the admin panel). */
export async function pageToJpeg(doc: PDFDocumentProxy, n: number, width = 1100, quality = 0.82): Promise<Blob> {
  const page = await doc.getPage(n)
  const base = page.getViewport({ scale: 1 })
  const vp = page.getViewport({ scale: width / base.width })
  const canvas = document.createElement('canvas')
  canvas.width = Math.floor(vp.width)
  canvas.height = Math.floor(vp.height)
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#fff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  await page.render({ canvas, viewport: vp }).promise
  return new Promise((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error('jpeg'))), 'image/jpeg', quality))
}
