import { useCallback, useState } from 'react'
import { useT } from '../hooks'
import { Modal } from '../components/Modal'
import { useAccess, hasPremium } from '../premium/access'
import { AccessChip, PaywallBody, openAccount } from '../premium/Locked'
import { useSync } from '../sync'
import { useBooks, fullPageUrls, hasFull, lastPage, rememberPage, type Book, type BookLang } from '../library/books'
import { Reader, type ReaderSource } from '../library/Reader'

type LangFilter = 'all' | BookLang

/** Kutubxona: books for coaches. A few pages of each are free to read; the whole book is Premium. */
export function Library() {
  const { t, lang } = useT()
  const { books, loaded } = useBooks()
  const [filter, setFilter] = useState<LangFilter>('all')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<Book | null>(null)
  const shelf = books.filter((b) => b.published)
  const needle = q.trim().toLowerCase()
  const shown = shelf.filter((b) => (filter === 'all' || b.lang === filter) && (!needle || (b.title + ' ' + b.author).toLowerCase().includes(needle)))
  return (
    <>
      <div className="head">
        <div><h1>{t('books')}</h1><p className="sub">{t('booksSub')}</p></div>
      </div>
      {shelf.length > 0 && (
        <div className="lib-tools">
          <div className="filters" role="group" aria-label={t('bookLang')}>
            {(['all', 'uz', 'ru'] as const).map((f) => (
              <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {f === 'all' ? t('all') : f === 'uz' ? "O'zbekcha" : 'Русский'} <span className="muted">{f === 'all' ? shelf.length : shelf.filter((b) => b.lang === f).length}</span>
              </button>
            ))}
          </div>
          {shelf.length > 6 && <input className="lib-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('bookSearch')} aria-label={t('bookSearch')} />}
        </div>
      )}
      {!loaded ? <p className="muted">…</p>
        : !shelf.length ? <div className="empty books-empty"><BookIcon /><p>{t('booksEmpty')}</p></div>
        : !shown.length ? <p className="empty">{t('booksNone')}</p>
        : (
          <div className="shelf" lang={lang}>
            {shown.map((b) => <BookCard key={b.id} b={b} onOpen={() => setOpen(b)} />)}
          </div>
        )}
      {open && <BookDetail b={open} onClose={() => setOpen(null)} />}
    </>
  )
}

const BookIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5M8 7h6M8 10h6" /></svg>
)

export function Cover({ b, big }: { b: Pick<Book, 'cover_url' | 'title' | 'author'>; big?: boolean }) {
  return b.cover_url
    ? <img className={'cover' + (big ? ' big' : '')} src={b.cover_url} alt={b.title} loading="lazy" />
    : <div className={'cover cover-blank' + (big ? ' big' : '')}><b>{b.title}</b><small>{b.author}</small></div>
}

function BookCard({ b, onOpen }: { b: Book; onOpen: () => void }) {
  const a = useAccess()
  return (
    <button className="bookcard" onClick={onOpen}>
      <span className="bookcard-cover"><Cover b={b} /><span className="book-lang">{b.lang.toUpperCase()}</span></span>
      <span className="bookcard-t">{b.title}</span>
      {b.author && <span className="bookcard-a">{b.author}</span>}
      <AccessChip locked={!hasPremium(a)} />
    </button>
  )
}

function BookDetail({ b, onClose }: { b: Book; onClose: () => void }) {
  const { t } = useT()
  const a = useAccess()
  const { email } = useSync()
  const premium = hasPremium(a)
  const [reader, setReader] = useState<{ source: ReaderSource; sample: boolean } | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [pay, setPay] = useState(false)
  const onPage = useCallback((n: number) => rememberPage(b.id, n), [b.id])

  const readFull = async () => {
    setMsg(null)
    if (!email) { openAccount(); return }
    if (!premium) { setPay(true); return }
    if (!navigator.onLine) { setMsg(t('bookOffline')); return }
    // check the right to read before opening the reader (the first pages are asked for here)
    setBusy(true)
    const first = await fullPageUrls(b, 1, 1)
    setBusy(false)
    if (!first) { setMsg(t('bookNoAccess')); return }
    setReader({ source: { pages: b.pages!, fetch: (from, to) => fullPageUrls(b, from, to) }, sample: false })
  }

  return (
    <>
      <Modal title={b.title} onClose={onClose}>
        <div className="book-detail">
          <Cover b={b} big />
          <div className="book-info">
            {b.author && <p className="book-author">{b.author}</p>}
            <p className="book-meta">
              <span className="chip">{b.lang === 'uz' ? "O'zbek tilida" : 'На русском языке'}</span>
              {b.pages ? <span className="chip">{b.pages} {t('pagesN')}</span> : null}
              <AccessChip locked={!premium} />
            </p>
            {b.description && <p className="book-desc">{b.description}</p>}
            <div className="book-actions">
              {b.sample_pages.length > 0 && (
                <button className={'btn' + (premium ? ' ghost' : '')} onClick={() => setReader({ source: { images: b.sample_pages }, sample: true })}>
                  {t('bookSample')} ({b.sample_pages.length} {t('pagesN')})
                </button>
              )}
              {hasFull(b) && (
                <button className={'btn' + (premium ? '' : ' ghost')} onClick={readFull} disabled={busy}>
                  {busy ? '…' : premium ? (lastPage(b.id) > 1 ? `${t('bookContinue')} (${lastPage(b.id)})` : t('bookRead')) : `🔒 ${t('bookReadAll')}`}
                </button>
              )}
            </div>
            {msg && <p className="note err">{msg}</p>}
            {!premium && <p className="sub small">{t('bookPremiumNote')}</p>}
            {hasFull(b) && <p className="sub small">{t('bookInApp')}</p>}
          </div>
        </div>
      </Modal>
      {pay && (
        <Modal title={t('pwTitle')} onClose={() => setPay(false)}>
          <PaywallBody why="book" />
          <button className="btn ghost" onClick={() => setPay(false)}>{t('close')}</button>
        </Modal>
      )}
      {reader && (
        <Reader
          title={b.title}
          source={reader.source}
          start={reader.sample ? 1 : lastPage(b.id)}
          onPage={reader.sample ? undefined : onPage}
          onClose={() => setReader(null)}
          mark={reader.sample ? undefined : email ?? undefined}
          end={reader.sample && !premium ? (
            <div className="sample-end">
              <p><b>{t('sampleEnd')}</b></p>
              <PaywallBody why="book" />
            </div>
          ) : reader.sample && hasFull(b) ? (
            <div className="sample-end">
              <p><b>{t('sampleEndPremium')}</b></p>
              <button className="btn" onClick={() => { setReader(null); readFull() }}>{t('bookRead')}</button>
            </div>
          ) : undefined}
        />
      )}
    </>
  )
}
