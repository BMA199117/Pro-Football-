import { useEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { Modal, ConfirmButton } from './Modal'
import { Ic } from './Icon'
import { useT } from '../hooks'
import { update, useData } from '../store'
import { iso, parse, uid } from '../dates'
import { attStats } from '../attendance'
import { MARK_AREAS, MARK_LABEL, TESTS, TEST, areaAvg, bandOf, cooperGrade, evalId, evalsOf, fmt, itemsFor, lastMarked, playerAge, testSeries, testsFor, trend, type TestDef } from '../devtests'
import { Avatar } from './Avatar'
import { pdfName, sheetToPdf } from '../pdf'
import { hasPremium, useAccess } from '../premium/access'
import { PaywallModal } from '../premium/Locked'
import type { Eval, Player } from '../types'

/** One player's development card: attendance, marks by area, test progress, coach's comments; PDF for parents. */
export function PlayerCard({ player: p, onClose, onEdit }: { player: Player; onClose: () => void; onEdit: () => void }) {
  const { t, L, months } = useT()
  const data = useData()
  const access = useAccess()
  const [form, setForm] = useState<Eval | 'new' | null>(null)
  const [pdf, setPdf] = useState(false)
  const [pay, setPay] = useState(false)
  const list = evalsOf(data.evals, p.id)
  const marked = lastMarked(list)
  const prevMarked = marked ? lastMarked(list.filter((e) => e.date < marked.date)) : undefined
  const all = attStats(data.sessions, p.id)
  const month = attStats(data.sessions, p.id, iso(new Date(Date.now() - 30 * 864e5)))
  const age = playerAge(p)
  const tests = TESTS.filter((x) => testSeries(list, x.id).length > 0)
  const note = [...list].reverse().find((e) => e.note?.trim())
  const dateText = (s: string) => { const d = parse(s); return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}` }

  const report = () => (hasPremium(access) ? setPdf(true) : setPay(true))

  return (
    <Modal title={p.name} onClose={onClose} sheet footer={
      <div className="row">
        <button className="btn ghost" onClick={report} disabled={pdf}>{pdf ? '⏳ ' + t('pdfMaking') : <><Ic n="file" />{t('parentReport')}{!hasPremium(access) && <Ic n="lock" />}</>}</button>
        <button className="btn" onClick={() => setForm('new')}>+ {t('newEval')}</button>
      </div>
    }>
      <div className="pc">
        <div className="pc-top">
          <Avatar p={p} size={76} />
          <div>
            <p className="pc-meta"><b>№{p.num}</b> · {t(('pos_' + p.pos) as 'pos_GK')}{p.pos2 && <> / {t(('pos_' + p.pos2) as 'pos_GK')}</>}</p>
            <p className="pc-meta">{p.group}{age != null && <> · {age} {t('years')}</>}{p.foot && <> · {t(p.foot === 'R' ? 'footR' : p.foot === 'L' ? 'footL' : 'footB')}</>}</p>
            <p className="pc-meta muted">{t('ageStage')}: {L(bandOf(age).name)}</p>
          </div>
          <button className="btn ghost small" onClick={onEdit}><Ic n="edit" />{t('editProfile')}</button>
        </div>
        {p.medical && <p className="pc-med" role="note"><b>{t('medical')}:</b> {p.medical}</p>}
        <Profile p={p} list={list} />
        <Goals p={p} />

        <section className="pc-sec">
          <h3>{t('attendance')}</h3>
          {all.total === 0 ? <p className="muted">{t('noAttYet')}</p> : (
            <div className="pc-stats">
              <Stat big={`${all.pct}%`} label={t('attAll')} sub={`${all.came} / ${all.total}`} />
              <Stat big={month.total ? `${month.pct}%` : '—'} label={t('att30')} sub={month.total ? `${month.came} / ${month.total}` : ''} />
              <Stat big={String(all.late)} label={t('late')} />
              <Stat big={String(all.excused)} label={t('excused')} />
              <Stat big={String(all.missed)} label={t('why_no')} />
            </div>
          )}
        </section>

        <section className="pc-sec">
          <h3>{t('marks')}{marked && <small className="muted"> · {dateText(marked.date)}</small>}</h3>
          {!marked ? <p className="muted">{t('noMarksYet')}</p> : <AreaBars cur={marked} prev={prevMarked} />}
          {marked && (
            <details className="pc-more">
              <summary>{t('markDetails')}</summary>
              {MARK_AREAS.map((a) => (
                <div key={a.id} className="pc-items">
                  <b>{L(a.name)}</b>
                  {a.items.map((i) => { const v = marked.marks?.[a.id + '.' + i.id]; return v ? <p key={i.id}><span>{L(i.name)}</span><span className="stars" title={L(MARK_LABEL[v - 1])}>{'★'.repeat(v)}<i>{'★'.repeat(5 - v)}</i></span></p> : null })}
                </div>
              ))}
            </details>
          )}
        </section>

        <section className="pc-sec">
          <h3>{t('tests')}</h3>
          {tests.length === 0 ? <p className="muted">{t('noTestsYet')}</p> : <>
            <div className="pc-tests">{tests.map((x) => <TestTile key={x.id} test={x} list={list} age={age} />)}</div>
            <p className="muted small-note">{t('chartUp')}</p>
          </>}
        </section>

        {note && (
          <section className="pc-sec">
            <h3>{t('coachNote')}<small className="muted"> · {dateText(note.date)}</small></h3>
            <p className="pc-note">{note.note}</p>
          </section>
        )}

        <Awards p={p} />

        {list.length > 0 && (
          <section className="pc-sec">
            <h3>{t('evalHistory')}</h3>
            <ul className="pc-hist">
              {[...list].reverse().map((e) => (
                <li key={e.id}>
                  <button className="link" onClick={() => setForm(e)}>{dateText(e.date)}</button>
                  <span className="muted">
                    {e.marks && Object.keys(e.marks).length > 0 && <>{t('marks')} · </>}
                    {Object.keys(e.tests ?? {}).map((k) => TEST[k] ? L(TEST[k].name) : k).join(', ')}
                    {e.note ? ' · ✎' : ''}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      {form && <EvalForm player={p} ev={form === 'new' ? undefined : form} onClose={() => setForm(null)} />}
      {pay && <PaywallModal why="generic" title={t('parentReport')} onClose={() => setPay(false)} />}
      {pdf && <ReportPdf player={p} onDone={() => setPdf(false)} />}
    </Modal>
  )
}

function Stat({ big, label, sub }: { big: string; label: string; sub?: string }) {
  return <div className="pc-stat"><b>{big}</b><span>{label}</span>{sub && <small>{sub}</small>}</div>
}

/** One bar per area (average of its 1–5 marks); a tick shows the previous assessment. */
function AreaBars({ cur, prev }: { cur: Eval; prev?: Eval }) {
  const { L, t } = useT()
  return (
    <div className="area-bars">
      {MARK_AREAS.map((a) => {
        const v = areaAvg(cur, a.id), pv = areaAvg(prev, a.id)
        return (
          <div key={a.id} className="ab-row" title={pv != null && v != null ? `${t('before')}: ${pv.toFixed(1)} → ${v.toFixed(1)}` : undefined}>
            <span className="ab-name">{L(a.name)}</span>
            <span className="ab-track">
              {v != null && <i style={{ width: `${(v / 5) * 100}%` }} />}
              {pv != null && <em style={{ left: `calc(${(pv / 5) * 100}% - 1px)` }} />}
            </span>
            <span className="ab-val num">{v == null ? '—' : v.toFixed(1)}</span>
          </div>
        )
      })}
      {prev && <p className="muted small-note"><em className="ab-key" /> {t('prevEval')}</p>}
    </div>
  )
}

/** Latest result, change from the first one and a small line chart (up = better). */
function TestTile({ test: x, list, age }: { test: TestDef; list: Eval[]; age: number | null }) {
  const { L, t, months } = useT()
  const s = testSeries(list, x.id)
  const cur = s[s.length - 1].v
  const first = s[0].v
  const tr = trend(x, s.length > 1 ? s[s.length - 2].v : undefined, cur)
  const diff = cur - first
  return (
    <div className="tt">
      <p className="tt-name">{L(x.name)}</p>
      <p className="tt-val"><b>{fmt(cur, x.step)}</b> {L(x.unit)}{tr !== 0 && <span className={tr > 0 ? 'up' : 'down'}>{tr > 0 ? ' ▲' : ' ▼'}</span>}</p>
      {s.length > 1 && <p className="tt-sub muted">{t('sinceFirst')}: {diff > 0 ? '+' : ''}{fmt(diff, x.step)} {L(x.unit)}</p>}
      {x.id === 'cooper' && age != null && age >= 15 && <p className="tt-sub muted">FIFA: {L(cooperGrade(cur))}</p>}
      {s.length > 1 && <Spark points={s} better={x.better} label={(i) => { const d = parse(s[i].date); return `${d.getDate()} ${months[d.getMonth()]}: ${fmt(s[i].v, x.step)} ${L(x.unit)}` }} />}
    </div>
  )
}

function Spark({ points, better, label }: { points: { v: number }[]; better: TestDef['better']; label: (i: number) => string }) {
  const W = 160, H = 46, P = 6
  const vs = points.map((p) => p.v)
  const lo = Math.min(...vs), hi = Math.max(...vs)
  const span = hi - lo || 1
  const xy = points.map((p, i) => {
    const x = P + (i / (points.length - 1)) * (W - 2 * P)
    let k = (p.v - lo) / span
    if (better === 'low') k = 1 - k
    return [x, H - P - k * (H - 2 * P)] as const
  })
  return (
    <svg className="spark" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={points.map((_, i) => label(i)).join('; ')}>
      <line x1={P} x2={W - P} y1={H - P} y2={H - P} className="sp-base" />
      <polyline points={xy.map((q) => q.join(',')).join(' ')} className="sp-line" />
      {xy.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.5} className="sp-dot"><title>{label(i)}</title></circle>)}
    </svg>
  )
}

/* ---------- add / edit an assessment ---------- */
function EvalForm({ player: p, ev, onClose }: { player: Player; ev?: Eval; onClose: () => void }) {
  const { t, L } = useT()
  const age = playerAge(p)
  const [date, setDate] = useState(ev?.date ?? iso(new Date()))
  const [marks, setMarks] = useState<Record<string, number>>(ev?.marks ?? {})
  const [tests, setTests] = useState<Record<string, string>>(Object.fromEntries(Object.entries(ev?.tests ?? {}).map(([k, v]) => [k, String(v)])))
  const [note, setNote] = useState(ev?.note ?? '')
  const band = bandOf(age)
  const ok = testsFor(age)

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    const nt: Record<string, number> = {}
    for (const [k, raw] of Object.entries(tests)) { const n = Number(raw.replace(',', '.')); if (raw.trim() !== '' && isFinite(n)) nt[k] = n }
    update((d) => {
      let evals = [...(d.evals ?? [])]
      const id = evalId(p.id, date)
      if (ev && ev.id !== id) evals = evals.filter((x) => x.id !== ev.id) // the date was changed
      const old = evals.find((x) => x.id === id)
      const next: Eval = { id, pid: p.id, date, tests: { ...(ev ? {} : old?.tests ?? {}), ...nt }, marks: { ...(ev ? {} : old?.marks ?? {}), ...marks } }
      const n = note.trim() || (!ev ? old?.note : undefined)
      if (n) next.note = n
      return { ...d, evals: old ? evals.map((x) => (x.id === id ? next : x)) : [...evals, next] }
    })
    onClose()
  }
  const remove = () => { if (ev) update((d) => ({ ...d, evals: (d.evals ?? []).filter((x) => x.id !== ev.id) })); onClose() }
  const testInput = (x: TestDef) => (
    <label key={x.id} className="ev-test" title={L(x.how)}>
      <span>{L(x.name)}</span>
      <span className="td-in"><input type="number" inputMode="decimal" step={x.step} min={0} value={tests[x.id] ?? ''} onChange={(e) => setTests({ ...tests, [x.id]: e.target.value })} /><small>{L(x.unit)}</small></span>
    </label>
  )
  return (
    <Modal title={`${p.name} · ${ev ? t('edit') : t('newEval')}`} onClose={onClose} sheet>
      <form className="form ev-form" onSubmit={save}>
        <label>{t('date')}<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
        <div className="full">
          <h3 className="ev-h">{t('marks')}</h3>
          <p className="test-how"><b>{t('ageStage')}: {L(band.name)}.</b> {L(band.focus)}</p>
          <p className="muted small-note">{t('marksHint')}</p>
          {MARK_AREAS.map((a) => (
            <fieldset key={a.id} className="ev-area">
              <legend>{L(a.name)}</legend>
              {itemsFor(a.items, age).map((i) => {
                const k = a.id + '.' + i.id, v = marks[k] ?? 0
                return (
                  <div key={i.id} className="ev-item">
                    <span>{L(i.name)}</span>
                    <span className="star-pick" role="radiogroup" aria-label={L(i.name)}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button type="button" key={n} role="radio" aria-checked={v === n} className={n <= v ? 'on' : ''} title={`${n} · ${L(MARK_LABEL[n - 1])}`}
                          onClick={() => setMarks((m) => { const c = { ...m }; if (c[k] === n) delete c[k]; else c[k] = n; return c })}>★</button>
                      ))}
                    </span>
                  </div>
                )
              })}
            </fieldset>
          ))}
        </div>
        <div className="full">
          <h3 className="ev-h">{t('tests')}</h3>
          <div className="ev-tests">{ok.map(testInput)}</div>
          <p className="muted small-note">{t('testsByAge')}</p>
        </div>
        <label className="full">{t('coachNote')}<textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t('notePh')} /></label>
        <div className="row full">
          {ev && <ConfirmButton label={t('del')} confirmLabel={t('yes')} onConfirm={remove} />}
          <button type="button" className="btn ghost" onClick={onClose}>{t('cancel')}</button>
          <button className="btn">{t('save')}</button>
        </div>
      </form>
    </Modal>
  )
}

/* ---------- PDF for parents ---------- */
function ReportPdf({ player, onDone }: { player: Player; onDone: () => void }) {
  const { t } = useT()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let live = true
    const go = async () => {
      try { if (ref.current) await sheetToPdf(ref.current, pdfName(`${player.name}-${iso(new Date())}`), `📄 ${t('devCard')} · ${player.name}`) }
      catch { /* nothing to do: the coach can press again */ }
      finally { if (live) onDone() }
    }
    void go()
    return () => { live = false }
  }, [])
  return createPortal(<ReportSheet player={player} sheetRef={ref} />, document.body)
}

function ReportSheet({ player: p, sheetRef }: { player: Player; sheetRef: RefObject<HTMLDivElement | null> }) {
  const { t, L, months } = useT()
  const data = useData()
  const list = evalsOf(data.evals, p.id)
  const marked = lastMarked(list)
  const all = attStats(data.sessions, p.id)
  const month = attStats(data.sessions, p.id, iso(new Date(Date.now() - 30 * 864e5)))
  const age = playerAge(p)
  const tests = TESTS.filter((x) => testSeries(list, x.id).length > 0)
  const note = [...list].reverse().find((e) => e.note?.trim())
  const dt = (s: string) => { const d = parse(s); return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}` }
  return (
    <div className="print-sheet pdf-render rep" ref={sheetRef}>
      <header className="ps-head rep-head">
        {p.photo && <img className="rep-photo" src={p.photo} alt="" />}
        <div className="ps-small">Pro Football · {t('devCard')}</div>
        <h1>{p.name}</h1>
        <table className="ks-meta"><tbody>
          <tr><th>{t('group')}</th><td>{p.group}</td><th>{t('pos')}</th><td>{t(('pos_' + p.pos) as 'pos_GK')} · №{p.num}</td></tr>
          <tr><th>{t('age')}</th><td>{age ?? '—'}{p.birth ? ` (${dt(p.birth)})` : ''}</td><th>{t('foot')}</th><td>{p.foot ? t(p.foot === 'R' ? 'footR' : p.foot === 'L' ? 'footL' : 'footB') : '—'}</td></tr>
          <tr><th>{t('ageStage')}</th><td>{L(bandOf(age).name)}</td><th>{t('date')}</th><td>{dt(iso(new Date()))}</td></tr>
        </tbody></table>
      </header>
      {(p.goals ?? []).length > 0 && (
        <section>
          <h2>{t('goals')}</h2>
          <ul className="rep-goals">{p.goals!.map((g) => <li key={g.id}>{g.done ? '✓' : '○'} {g.text}</li>)}</ul>
        </section>
      )}
      {(p.awards ?? []).length > 0 && (
        <section>
          <h2>{t('awards')}</h2>
          <ul className="rep-goals">{p.awards!.map((a) => <li key={a.id}>🏅 {a.text} <span className="ps-small">({dt(a.date)})</span></li>)}</ul>
        </section>
      )}
      <section>
        <h2>{t('attendance')}</h2>
        {all.total === 0 ? <p className="ps-small">—</p> : (
          <table className="ks-meta"><tbody>
            <tr><th>{t('attAll')}</th><td>{all.pct}% ({all.came} / {all.total})</td><th>{t('att30')}</th><td>{month.total ? `${month.pct}% (${month.came} / ${month.total})` : '—'}</td></tr>
            <tr><th>{t('late')}</th><td>{all.late}</td><th>{t('excused')} / {t('why_no')}</th><td>{all.excused} / {all.missed}</td></tr>
          </tbody></table>
        )}
      </section>
      {marked && (
        <section>
          <h2>{t('marks')} · {dt(marked.date)}</h2>
          <table className="rep-marks"><tbody>
            {MARK_AREAS.map((a) => {
              const v = areaAvg(marked, a.id)
              return (
                <tr key={a.id}>
                  <th>{L(a.name)}</th>
                  <td className="rep-bar"><span><i style={{ width: `${((v ?? 0) / 5) * 100}%` }} /></span></td>
                  <td>{v == null ? '—' : `${v.toFixed(1)} / 5`}</td>
                  <td className="ps-small">{a.items.map((i) => { const m = marked.marks?.[a.id + '.' + i.id]; return m ? `${L(i.name)}: ${m}` : null }).filter(Boolean).join(' · ')}</td>
                </tr>
              )
            })}
          </tbody></table>
          <p className="ps-small">1 — {L(MARK_LABEL[0])}, 2 — {L(MARK_LABEL[1])}, 3 — {L(MARK_LABEL[2])}, 4 — {L(MARK_LABEL[3])}, 5 — {L(MARK_LABEL[4])}</p>
        </section>
      )}
      {tests.length > 0 && (
        <section>
          <h2>{t('tests')}</h2>
          <table className="rep-tests">
            <thead><tr><th>{t('testName')}</th><th>{t('firstRes')}</th><th>{t('lastRes')}</th><th>{t('change')}</th></tr></thead>
            <tbody>
              {tests.map((x) => {
                const s = testSeries(list, x.id), a = s[0], b = s[s.length - 1]
                const tr = trend(x, s.length > 1 ? a.v : undefined, b.v)
                return (
                  <tr key={x.id}>
                    <td>{L(x.name)}</td>
                    <td>{fmt(a.v, x.step)} {L(x.unit)} <span className="ps-small">({dt(a.date)})</span></td>
                    <td>{fmt(b.v, x.step)} {L(x.unit)} <span className="ps-small">({dt(b.date)})</span></td>
                    <td>{s.length > 1 ? `${b.v - a.v > 0 ? '+' : ''}${fmt(b.v - a.v, x.step)} ${tr > 0 ? '▲ ' + t('better') : tr < 0 ? '▼ ' + t('worse') : ''}` : '—'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </section>
      )}
      {note && <section><h2>{t('coachNote')}</h2><p>{note.note}</p></section>}
      <p className="ps-foot">{t('repFoot')}</p>
    </div>
  )
}

/* ---------- profile details, goals, awards ---------- */
function Profile({ p, list }: { p: Player; list: Eval[] }) {
  const { t, months } = useT()
  const dt = (s: string) => { const d = parse(s); return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}` }
  const h = testSeries(list, 'h'), w = testSeries(list, 'w')
  // growth speed (cm per year) from the first and last height at least 2 months apart
  let growth: number | null = null
  if (h.length > 1) {
    const days = (parse(h[h.length - 1].date).getTime() - parse(h[0].date).getTime()) / 864e5
    if (days >= 60) growth = ((h[h.length - 1].v - h[0].v) / days) * 365
  }
  const years = p.joined ? Math.max(0, Math.floor((Date.now() - parse(p.joined).getTime()) / (365.25 * 864e5))) : null
  const tel = (v: string) => { const n = v.replace(/[^+\d]/g, ''); return n.length >= 7 ? <a href={`tel:${n}`}>{v}</a> : v }
  const rows: [string, React.ReactNode][] = []
  if (p.birth) rows.push([t('birthDate'), dt(p.birth)])
  else if (p.born) rows.push([t('bornYear'), p.born])
  if (h.length) rows.push([t('heightNow'), `${fmt(h[h.length - 1].v, 0.5)} ${t('cm')}${growth != null ? ` · ${t('growth')}: ${growth > 0 ? '+' : ''}${growth.toFixed(1)} ${t('cmYear')}` : ''}`])
  if (w.length) rows.push([t('weightNow'), `${fmt(w[w.length - 1].v, 0.1)} ${t('kg')}`])
  if (p.joined) rows.push([t('joined'), `${dt(p.joined)}${years ? ` · ${years} ${t('yearsInTeam')}` : ''}`])
  if (p.school) rows.push([t('school'), p.school])
  if (p.phone) rows.push([t('playerPhone'), tel(p.phone)])
  if (p.parentName || p.parentPhone) rows.push([t('parentsL'), <>{p.parentName}{p.parentName && p.parentPhone ? ', ' : ''}{p.parentPhone && tel(p.parentPhone)}</>])
  else if (p.parent) rows.push([t('parentsL'), p.parent])
  if (p.emergency) rows.push([t('emergency'), p.emergency])
  if (p.note) rows.push([t('aboutPlayer'), p.note])
  return (
    <section className="pc-sec">
      <h3>{t('profileInfo')}</h3>
      {rows.length === 0 ? <p className="muted">{t('profileEmpty')}</p> : (
        <dl className="pc-dl">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      )}
      {growth != null && growth >= 7 && <p className="muted small-note">{t('growthNote')}</p>}
    </section>
  )
}

function Goals({ p }: { p: Player }) {
  const { t } = useT()
  const [text, setText] = useState('')
  const goals = p.goals ?? []
  const put = (g: NonNullable<Player['goals']>) => update((d) => ({ ...d, players: d.players.map((x) => (x.id === p.id ? { ...x, goals: g } : x)) }))
  const add = (e: React.FormEvent) => { e.preventDefault(); if (!text.trim()) return; put([...goals, { id: uid(), text: text.trim(), date: iso(new Date()) }]); setText('') }
  const done = goals.filter((g) => g.done).length
  return (
    <section className="pc-sec">
      <h3>{t('goals')}{goals.length > 0 && <small className="muted"> · {done} / {goals.length}</small>}</h3>
      {goals.length > 0 && <div className="bar goal-bar"><i style={{ width: `${(done / goals.length) * 100}%`, background: 'var(--ok)' }} /></div>}
      <ul className="pc-goals">
        {goals.map((g) => (
          <li key={g.id} className={g.done ? 'done' : ''}>
            <label><input type="checkbox" checked={!!g.done} onChange={() => put(goals.map((x) => (x.id === g.id ? { ...x, done: !x.done } : x)))} /> <span>{g.text}</span></label>
            <button className="icon-x" aria-label={t('del')} onClick={() => put(goals.filter((x) => x.id !== g.id))}>×</button>
          </li>
        ))}
      </ul>
      <form className="pc-add" onSubmit={add}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t('goalPh')} aria-label={t('goals')} />
        <button className="btn small" disabled={!text.trim()}>+</button>
      </form>
    </section>
  )
}

function Awards({ p }: { p: Player }) {
  const { t, months } = useT()
  const [text, setText] = useState('')
  const [date, setDate] = useState(iso(new Date()))
  const awards = [...(p.awards ?? [])].sort((a, b) => b.date.localeCompare(a.date))
  const put = (a: NonNullable<Player['awards']>) => update((d) => ({ ...d, players: d.players.map((x) => (x.id === p.id ? { ...x, awards: a } : x)) }))
  const add = (e: React.FormEvent) => { e.preventDefault(); if (!text.trim()) return; put([...awards, { id: uid(), text: text.trim(), date }]); setText('') }
  const dt = (s: string) => { const d = parse(s); return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}` }
  return (
    <section className="pc-sec">
      <h3>{t('awards')}</h3>
      {awards.length > 0 && (
        <ul className="pc-goals">
          {awards.map((a) => (
            <li key={a.id}><span>🏅 {a.text} <small className="muted">· {dt(a.date)}</small></span><button className="icon-x" aria-label={t('del')} onClick={() => put(awards.filter((x) => x.id !== a.id))}>×</button></li>
          ))}
        </ul>
      )}
      <form className="pc-add" onSubmit={add}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder={t('awardPh')} aria-label={t('awards')} />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label={t('date')} />
        <button className="btn small" disabled={!text.trim()}>+</button>
      </form>
    </section>
  )
}
