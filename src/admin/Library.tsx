import { useEffect, useState } from 'react'
import { supabase } from '../sync'
import { refreshBooks, sortBooks, fullPagePath, type Book, type BookLang } from '../library/books'
import { openPdf, pageToJpeg, type PDFDocumentProxy } from '../library/pdf'
import { Cover } from '../pages/Library'
import { Field } from './fields'

const MAX_MB = 50
const MAX_SAMPLE = 30

/** "1-5, 9, 12-13" → [1,2,3,4,5,9,12,13], kept inside the book and at most MAX_SAMPLE pages. */
export function parsePages(s: string, total: number): number[] {
  const out = new Set<number>()
  for (const part of s.split(/[,;\s]+/).filter(Boolean)) {
    const m = part.match(/^(\d+)(?:-(\d+))?$/)
    if (!m) continue
    const a = +m[1], b = m[2] ? +m[2] : a
    for (let n = Math.min(a, b); n <= Math.max(a, b) && out.size < MAX_SAMPLE; n++) if (n >= 1 && n <= total) out.add(n)
  }
  return [...out].sort((x, y) => x - y)
}

async function listAll(): Promise<Book[]> {
  if (!supabase) return []
  const { data, error } = await supabase.from('books').select('*')
  if (error) throw error
  return sortBooks(data as Book[])
}

const errText = (m: string) => {
  const s = m.toLowerCase()
  if (s.includes('rights_not_confirmed')) return "Chop etilmadi: avval kitobga huquqingiz borligini belgilang."
  if (s.includes('bucket') || s.includes('relation') || s.includes('does not exist') || s.includes('schema cache')) return "Kutubxona hali yoqilmagan: Supabase'da library.sql faylini ishga tushiring (YORIQNOMA'ga qarang)."
  if (s.includes('size') || s.includes('large') || s.includes('payload')) return `Fayl juda katta. Eng ko'pi ${MAX_MB} MB.`
  if (s.includes('fetch') || s.includes('network')) return "Internet yo'q. Ulanib, qayta urinib ko'ring."
  if (s.includes('row-level') || s.includes('policy') || s.includes('permission')) return "Ruxsat yo'q: bu hisobda admin huquqi yo'q."
  return 'Xatolik: ' + m
}

export function Library() {
  const [list, setList] = useState<Book[] | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const [editing, setEditing] = useState<Book | 'new' | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const load = () => listAll().then(setList).catch((e: Error) => { setList([]); setErr(errText(e.message)) })
  useEffect(() => { load() }, [])

  if (editing) {
    return (
      <>
        <div className="head"><div>
          <button className="linkish" onClick={() => setEditing(null)}>← Kutubxona</button>
          <h1>{editing === 'new' ? "Yangi kitob qo'shish" : editing.title}</h1>
        </div></div>
        <div className="panel"><BookEditor book={editing === 'new' ? undefined : editing} onDone={(text) => { setEditing(null); setMsg(text); load(); refreshBooks() }} onCancel={() => setEditing(null)} /></div>
      </>
    )
  }

  const remove = async (b: Book) => {
    if (!supabase) return
    const { error } = await supabase.from('books').delete().eq('id', b.id)
    if (error) { setMsg(errText(error.message)); return }
    // files too (best effort)
    if (b.file_path) await supabase.storage.from('books').remove([b.file_path])
    const { data: pics } = await supabase.storage.from('book-pages').list(b.id, { limit: 200 })
    if (pics?.length) await supabase.storage.from('book-pages').remove(pics.map((p) => `${b.id}/${p.name}`))
    if (b.full_version) await removeFull(b.id, b.full_version, b.pages ?? 0)
    setMsg(`«${b.title}» o'chirildi.`)
    load(); refreshBooks()
  }

  return (
    <>
      <div className="head">
        <div><h1>Kutubxona</h1><p className="sub">{list ? `${list.filter((b) => b.published).length} ta kitob murabbiylarga ko'rinadi · jami ${list.length}` : '…'}</p></div>
        <button className="btn" onClick={() => { setEditing('new'); setMsg(null) }}>+ Yangi kitob</button>
      </div>
      <div className="note rights-note">
        <b>Mualliflik huquqi.</b> Kutubxonaga faqat o'zingiz yozgan yoki muallif/nashriyotdan sotishga ruxsat olgan kitoblarni qo'ying.
        FIFA, UEFA, klub akademiyalari va boshqa nashriyotlarning kitoblarini ruxsatsiz pullik qilib berish qonunni buzadi.
        Kitob chop etilishidan oldin har safar shuni tasdiqlaysiz.
      </div>
      {err && <p className="note err">{err}</p>}
      {msg && <p className="note ok" role="status">{msg}</p>}
      {list && !list.length && !err && <p className="muted">Hali kitob yo'q. «+ Yangi kitob» tugmasini bosing.</p>}
      <div className="adm-list">
        {list?.map((b) => (
          <article key={b.id} className={'adm-row' + (b.published ? '' : ' is-hidden')}>
            <div className="adm-cover"><Cover b={b} /></div>
            <div className="adm-main">
              <b>{b.title}</b>
              <span className="muted small">{[b.author, b.lang === 'uz' ? "o'zbekcha" : 'ruscha', b.pages ? `${b.pages} bet` : '', `namuna: ${b.sample_pages.length} bet`].filter(Boolean).join(' · ')}</span>
              <span className="badges">
                {b.published ? <span className="badge">chop etilgan</span> : <span className="badge gray">qoralama</span>}
                {!b.full_version && <span className="badge cone">to'liq kitob yo'q</span>}
              </span>
            </div>
            <div className="adm-act">
              <button className="btn small" onClick={() => { setEditing(b); setMsg(null) }}>Tahrirlash</button>
              <details className="adm-more">
                <summary className="btn ghost small danger">O'chirish</summary>
                <div className="adm-menu">
                  <span className="small" style={{ padding: '4px 10px' }}>Kitob va uning fayllari butunlay o'chadi. Rostdanmi?</span>
                  <button className="danger-t" onClick={() => remove(b)}>Ha, o'chirish</button>
                </div>
              </details>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

const stamp = () => Date.now().toString(36)

async function removeFull(id: string, version: string, pages: number) {
  if (!supabase || !pages) return
  const paths = Array.from({ length: pages }, (_, i) => fullPagePath(id, version, i + 1))
  for (let i = 0; i < paths.length; i += 100) await supabase.storage.from('book-full').remove(paths.slice(i, i + 100))
}

function BookEditor({ book, onDone, onCancel }: { book?: Book; onDone: (msg: string) => void; onCancel: () => void }) {
  const [f, setF] = useState({
    title: book?.title ?? '', author: book?.author ?? '', lang: (book?.lang ?? 'uz') as BookLang,
    description: book?.description ?? '', sort: book?.sort ?? 0,
    published: book?.published ?? false, rights: book?.rights_confirmed ?? false,
    sample: book ? '' : '1-8',
  })
  const set = (p: Partial<typeof f>) => setF((x) => ({ ...x, ...p }))
  const [file, setFile] = useState<File | null>(null)
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null)
  const [coverFile, setCoverFile] = useState<File | null>(null)
  const [coverPreview, setCoverPreview] = useState<string | null>(book?.cover_url ?? null)
  const [step, setStep] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)
  const pages = doc?.numPages ?? book?.pages ?? 0

  const pickPdf = async (fl?: File) => {
    setErr(null)
    if (!fl) return
    if (fl.size > MAX_MB * 1048576) { setErr(`Fayl juda katta (${Math.round(fl.size / 1048576)} MB). Eng ko'pi ${MAX_MB} MB. PDF'ni siqib (masalan, ilovepdf.com → Compress), keyin yuklang.`); return }
    try {
      setStep('PDF ochilmoqda…')
      const d = await openPdf(await fl.arrayBuffer())
      setFile(fl); setDoc(d)
      if (!f.title) set({ title: fl.name.replace(/\.pdf$/i, '').replace(/[_]+/g, ' ') })
      if (!f.sample) set({ sample: '1-8' })
      if (!coverFile) {
        const jpg = await pageToJpeg(d, 1, 500)
        setCoverPreview(URL.createObjectURL(jpg))
      }
    } catch { setErr("Bu PDF'ni ochib bo'lmadi. Fayl buzilgan yoki parol bilan himoyalangan bo'lishi mumkin.") }
    setStep(null)
  }

  const pickCover = (fl?: File) => {
    if (!fl) return
    setCoverFile(fl); setCoverPreview(URL.createObjectURL(fl))
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!supabase) return
    setErr(null)
    if (!book && !file) { setErr("Kitobning PDF faylini tanlang."); return }
    if (f.published && !f.rights) { setErr("Chop etish uchun kitobga huquqingiz borligini belgilang."); return }
    const sb = supabase
    const id = book?.id ?? crypto.randomUUID()
    try {
      // the PDF we work from: a new file, or the stored one when only the sample pages change
      let d = doc
      const needPdf = !!f.sample.trim() || (!book?.cover_url && !coverFile) || !book?.full_version
      if (!d && needPdf && book?.file_path) {
        setStep('Kitob yuklab olinmoqda…')
        const { data, error } = await sb.storage.from('books').download(book.file_path)
        if (error || !data) throw new Error(error?.message ?? 'download')
        d = await openPdf(await data.arrayBuffer())
      }
      const total = d?.numPages ?? book?.pages ?? 0
      const wanted = f.sample.trim() ? parsePages(f.sample, total) : null
      if (f.sample.trim() && !wanted?.length) { setErr(`Namuna betlar noto'g'ri. Masalan: 1-8 yoki 1-5, 12 (kitobda ${total} bet).`); setStep(null); return }

      let file_path = book?.file_path ?? null
      if (file) {
        setStep(`PDF yuklanmoqda (${Math.round(file.size / 1048576)} MB)… Sahifani yopmang.`)
        file_path = `${id}.pdf`
        const { error } = await sb.storage.from('books').upload(file_path, file, { contentType: 'application/pdf', upsert: true })
        if (error) throw new Error(error.message)
      }

      const up = async (path: string, blob: Blob, type = 'image/jpeg') => {
        const { error } = await sb.storage.from('book-pages').upload(path, blob, { contentType: type, upsert: true })
        if (error) throw new Error(error.message)
        return sb.storage.from('book-pages').getPublicUrl(path).data.publicUrl
      }
      const old = new Set<string>()
      const urlPath = (u: string | null | undefined) => u?.split('/book-pages/')[1]
      let cover_url = book?.cover_url ?? null
      if (coverFile) {
        setStep('Muqova yuklanmoqda…')
        const ext = (coverFile.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '')
        if (urlPath(cover_url)) old.add(urlPath(cover_url)!)
        cover_url = await up(`${id}/cover-${stamp()}.${ext}`, coverFile, coverFile.type || 'image/jpeg')
      } else if (d && (file || !cover_url)) {
        setStep('Muqova tayyorlanmoqda…')
        if (urlPath(cover_url)) old.add(urlPath(cover_url)!)
        cover_url = await up(`${id}/cover-${stamp()}.jpg`, await pageToJpeg(d, 1, 700))
      }

      // every page of the full book as a picture (coaches read these; they never get the PDF)
      let full_version = book?.full_version ?? null
      const oldFull = full_version && (file || !book?.pages) ? { v: full_version, n: book?.pages ?? 0 } : null
      if (d && (file || !full_version)) {
        const v = stamp()
        let done = 0
        const queue = Array.from({ length: total }, (_, i) => i + 1)
        const worker = async () => {
          for (let n = queue.shift(); n; n = queue.shift()) {
            const blob = await pageToJpeg(d!, n, 1200, 0.75)
            const { error } = await sb.storage.from('book-full').upload(fullPagePath(id, v, n), blob, { contentType: 'image/jpeg', upsert: true })
            if (error) throw new Error(error.message)
            done++
            setStep(`Kitob betlari tayyorlanmoqda: ${done} / ${total}… Sahifani yopmang.`)
          }
        }
        setStep(`Kitob betlari tayyorlanmoqda: 0 / ${total}… Sahifani yopmang.`)
        await Promise.all([worker(), worker(), worker()])
        full_version = v
      }

      let sample_pages = book?.sample_pages ?? []
      if (wanted && d) {
        const urls: string[] = []
        const s = stamp()
        for (const [i, n] of wanted.entries()) {
          setStep(`Namuna betlar tayyorlanmoqda: ${i + 1} / ${wanted.length}…`)
          urls.push(await up(`${id}/p${n}-${s}.jpg`, await pageToJpeg(d, n)))
        }
        sample_pages.forEach((u) => { const p = urlPath(u); if (p) old.add(p) })
        sample_pages = urls
      }

      setStep('Saqlanmoqda…')
      const row = {
        id, title: f.title.trim(), author: f.author.trim(), lang: f.lang, description: f.description.trim(), sort: Number(f.sort) || 0,
        published: f.published, rights_confirmed: f.rights, cover_url, sample_pages, file_path, full_version, pages: total || null,
      }
      const { error } = await sb.from('books').upsert(row)
      if (error) throw new Error(error.message)
      if (old.size) await sb.storage.from('book-pages').remove([...old])
      if (oldFull && oldFull.v !== full_version) await removeFull(id, oldFull.v, oldFull.n)
      setStep(null)
      onDone(f.published ? `«${row.title}» saqlandi va murabbiylarga ko'rinadi.` : `«${row.title}» qoralama sifatida saqlandi. Murabbiylar hali ko'rmaydi.`)
    } catch (x) {
      setStep(null)
      setErr(errText((x as Error).message))
    }
  }

  const busy = !!step
  return (
    <form className="form ed" onSubmit={save}>
      <fieldset className="full plist">
        <legend>Kitob fayli (PDF) {book ? <span className="muted small">· yangisini tanlasangiz, eskisi almashtiriladi</span> : null}</legend>
        <div className="row" style={{ justifyContent: 'flex-start', flexWrap: 'wrap' }}>
          <label className="btn small" style={{ cursor: busy ? 'default' : 'pointer' }}>
            📤 {file ? 'Boshqa PDF tanlash' : book?.file_path ? 'Yangi PDF yuklash' : 'PDF tanlash'}
            <input type="file" accept="application/pdf,.pdf" hidden disabled={busy} onChange={(e) => { pickPdf(e.target.files?.[0]); e.target.value = '' }} />
          </label>
          <span className="muted small">{file ? `${file.name} · ${Math.round(file.size / 1048576)} MB · ${doc?.numPages ?? '?'} bet` : book?.file_path ? `Yuklangan · ${book.pages ?? '?'} bet` : `Eng ko'pi ${MAX_MB} MB`}</span>
        </div>
        <p className="muted small" style={{ margin: 0 }}>Saqlashda kitobning har bir beti rasmga aylantiriladi. Premium obunachilar kitobni faqat ilova ichida o'qiydi: PDF fayl ularga berilmaydi, har bir betda o'quvchining emaili turadi. 200 betlik kitob 2–5 daqiqa tayyorlanadi.</p>
      </fieldset>

      <fieldset className="full plist">
        <legend>Muqova va namuna betlar</legend>
        <div className="ed-book">
          <div className="ed-book-cover">{coverPreview ? <img src={coverPreview} alt="Muqova" /> : <div className="cover cover-blank"><b>{f.title || 'Muqova'}</b></div>}</div>
          <div className="ed-book-side">
            <p className="muted small">Muqova avtomatik ravishda PDF'ning 1-betidan olinadi. Boshqa rasm qo'ymoqchi bo'lsangiz, yuklang.</p>
            <label className="btn ghost small" style={{ cursor: 'pointer', alignSelf: 'flex-start' }}>
              🖼 Muqova rasmini yuklash
              <input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => { pickCover(e.target.files?.[0]); e.target.value = '' }} />
            </label>
            <Field label="Namuna betlar (hamma bepul o'qiydi)" hint={pages ? ` · kitobda ${pages} bet` : ''}>
              <input value={f.sample} onChange={(e) => set({ sample: e.target.value })} placeholder={book ? `Hozir ${book.sample_pages.length} bet. O'zgartirish uchun yozing: 1-8` : '1-8'} />
            </Field>
            <p className="muted small">Masalan: <b>1-8</b> yoki <b>1-5, 12, 20-22</b>. Eng ko'pi {MAX_SAMPLE} bet. Odatda mundarija va birinchi bob yaxshi namuna bo'ladi.{f.sample && pages ? ` Tanlangan: ${parsePages(f.sample, pages).length} bet.` : ''}</p>
          </div>
        </div>
      </fieldset>

      <Field label="Kitob nomi" full><input required value={f.title} onChange={(e) => set({ title: e.target.value })} /></Field>
      <Field label="Muallif"><input value={f.author} onChange={(e) => set({ author: e.target.value })} /></Field>
      <Field label="Kitob tili">
        <select value={f.lang} onChange={(e) => set({ lang: e.target.value as BookLang })}>
          <option value="uz">O'zbekcha</option>
          <option value="ru">Русский</option>
        </select>
      </Field>
      <Field label="Qisqacha tavsif" full hint=" · kitob tilida yozing"><textarea rows={4} value={f.description} onChange={(e) => set({ description: e.target.value })} /></Field>
      <Field label="Tartib raqami" hint=" · kichigi oldinda turadi"><input type="number" value={f.sort} onChange={(e) => set({ sort: +e.target.value })} /></Field>

      <div className="ed-foot full">
        <label className="tog-line rights"><input type="checkbox" checked={f.rights} onChange={(e) => set({ rights: e.target.checked })} />
          <span>Bu kitobni sotishga huquqim bor: muallifi menman yoki muallif/nashriyotdan yozma ruxsat olganman.</span></label>
        <label className="tog-line"><input type="checkbox" checked={f.published} onChange={(e) => set({ published: e.target.checked })} /> Chop etish: murabbiylar kutubxonada ko'radi</label>
        {err && <p className="note err">{err}</p>}
        {step && <p className="note" role="status">⏳ {step}</p>}
        <div className="row">
          <button type="button" className="btn ghost" onClick={onCancel} disabled={busy}>Bekor qilish</button>
          <button className="btn" disabled={busy}>{busy ? 'Saqlanmoqda…' : 'Saqlash'}</button>
        </div>
      </div>
    </form>
  )
}
