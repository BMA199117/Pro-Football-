/*
 * Kutubxona: the list of books from the server (table books), kept on the device so the shelf
 * shows offline too. Covers and sample pages are public pictures. The full book is never handed out
 * as a file: each page is a picture in a private bucket, and the server gives Premium coaches (and
 * admins) short-lived links to a few pages at a time, which the app's reader draws on screen.
 */
import { useSyncExternalStore } from 'react'
import { supabase } from '../sync'

export type BookLang = 'uz' | 'ru'
export interface Book {
  id: string
  title: string
  author: string
  lang: BookLang
  description: string
  cover_url: string | null
  sample_pages: string[]
  file_path: string | null
  /** folder of the full book's page pictures in bucket book-full ({id}/{full_version}/{n}.jpg) */
  full_version: string | null
  pages: number | null
  published: boolean
  rights_confirmed: boolean
  sort: number
  created_at: string
}

const KEY = 'pf-books-v1'
const read = (): Book[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') as Book[] } catch { return [] } }
let books: Book[] = read()
let loaded = false
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())
const subscribe = (l: () => void) => { listeners.add(l); start(); return () => { listeners.delete(l) } }

export const sortBooks = (l: Book[]) => [...l].sort((a, b) => a.sort - b.sort || b.created_at.localeCompare(a.created_at))

/** Published books for coaches (an admin also sees drafts here; the shelf filters them out). */
export async function refreshBooks(): Promise<void> {
  if (!supabase) return
  const { data, error } = await supabase.from('books').select('*')
  if (error || !data) return
  books = sortBooks(data as Book[])
  loaded = true
  try { localStorage.setItem(KEY, JSON.stringify(books)) } catch { /* full: fine, it is only a cache */ }
  emit()
}

let started = false
function start() {
  if (started || !supabase) return
  started = true
  refreshBooks()
  supabase.channel('books').on('postgres_changes', { event: '*', schema: 'public', table: 'books' }, () => refreshBooks()).subscribe()
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshBooks() })
}

export function useBooks(): { books: Book[]; loaded: boolean } {
  const list = useSyncExternalStore(subscribe, () => books)
  return { books: list, loaded: loaded || list.length > 0 || !supabase }
}

export const hasFull = (b: Book) => !!b.full_version && !!b.pages
export const fullPagePath = (id: string, version: string, n: number) => `${id}/${version}/${n}.jpg`

/** Links (valid 10 minutes) to pages from..to of the full book. null = no right to read it, or no internet. */
export async function fullPageUrls(b: Book, from: number, to: number): Promise<string[] | null> {
  if (!supabase || !hasFull(b)) return null
  const paths: string[] = []
  for (let n = from; n <= Math.min(to, b.pages!); n++) paths.push(fullPagePath(b.id, b.full_version!, n))
  const { data, error } = await supabase.storage.from('book-full').createSignedUrls(paths, 600)
  if (error || !data || data.some((d) => !d.signedUrl)) return null
  return data.map((d) => d.signedUrl as string)
}

/* ---------- where the coach stopped reading ---------- */
const PKEY = 'pf-book-page'
export function lastPage(id: string): number {
  try { return (JSON.parse(localStorage.getItem(PKEY) || '{}') as Record<string, number>)[id] || 1 } catch { return 1 }
}
export function rememberPage(id: string, page: number) {
  try {
    const m = JSON.parse(localStorage.getItem(PKEY) || '{}') as Record<string, number>
    m[id] = page
    localStorage.setItem(PKEY, JSON.stringify(m))
  } catch { /* ignore */ }
}
