import { useState } from 'react'
import { Modal } from './Modal'
import { useT } from '../hooks'
import { update, useData } from '../store'
import { iso } from '../dates'
import { TESTS, TEST, evalId, playerAge } from '../devtests'
import type { Eval, Player } from '../types'

/** Write one test's results for the whole group in one go (a "test day"). */
export function TestDay({ players, group, onClose }: { players: Player[]; group: string; onClose: () => void }) {
  const { t, L } = useT()
  const data = useData()
  const ages = players.map((p) => playerAge(p)).filter((a): a is number => a != null)
  const age = ages.length ? Math.min(...ages) : 10
  const ok = TESTS.filter((x) => x.minAge <= age)
  const other = TESTS.filter((x) => x.minAge > age)
  const [date, setDate] = useState(iso(new Date()))
  const [test, setTest] = useState(ok.find((x) => x.area !== 'body')?.id ?? 's10')
  const existing = (pid: string) => (data.evals ?? []).find((e) => e.id === evalId(pid, date))?.tests?.[test]
  const [vals, setVals] = useState<Record<string, string>>({})
  const def = TEST[test]
  const value = (pid: string) => vals[test + pid] ?? (existing(pid) != null ? String(existing(pid)) : '')

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    update((d) => {
      const evals = [...(d.evals ?? [])]
      for (const p of players) {
        const raw = vals[test + p.id]
        if (raw === undefined) continue
        const id = evalId(p.id, date)
        const i = evals.findIndex((x) => x.id === id)
        const cur: Eval = i >= 0 ? evals[i] : { id, pid: p.id, date }
        const tests = { ...(cur.tests ?? {}) }
        const n = Number(raw.replace(',', '.'))
        if (raw.trim() === '' || !isFinite(n)) delete tests[test]; else tests[test] = n
        const next = { ...cur, tests }
        if (i >= 0) evals[i] = next; else evals.push(next)
      }
      return { ...d, evals }
    })
    onClose()
  }
  return (
    <Modal title={`${t('testDay')} · ${group}`} onClose={onClose} sheet>
      <form className="form" onSubmit={save}>
        <label>{t('date')}<input type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></label>
        <label>{t('testName')}
          <select value={test} onChange={(e) => setTest(e.target.value)}>
            <optgroup label={t('forThisAge')}>{ok.map((x) => <option key={x.id} value={x.id}>{L(x.name)}</option>)}</optgroup>
            {other.length > 0 && <optgroup label={t('olderAge')}>{other.map((x) => <option key={x.id} value={x.id}>{L(x.name)} ({x.minAge}+)</option>)}</optgroup>}
          </select>
        </label>
        <p className="full muted test-how">{L(def.how)}</p>
        <div className="full td-list">
          {players.map((p) => (
            <label key={p.id} className="td-row">
              <span><b>{p.num}</b> {p.name}</span>
              <span className="td-in">
                <input type="number" inputMode="decimal" step={def.step} min={0} value={value(p.id)} onChange={(e) => setVals({ ...vals, [test + p.id]: e.target.value })} aria-label={`${p.name}: ${L(def.name)}`} />
                <small>{L(def.unit)}</small>
              </span>
            </label>
          ))}
        </div>
        <div className="row full">
          <button type="button" className="btn ghost" onClick={onClose}>{t('cancel')}</button>
          <button className="btn">{t('save')}</button>
        </div>
      </form>
    </Modal>
  )
}
