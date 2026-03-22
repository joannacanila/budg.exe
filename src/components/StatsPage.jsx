import { useState } from 'react'
import { CHAR_MAP } from './PixelArt'
import { WinBar } from './WinBar'
import { pushNotif } from './Notif'
import { IcoStar, IcoFire, IcoTrophy, IcoCrown, IcoZen, IcoCal } from './PixelArt'

// inline coin/savings icon for savings achievement
function IcoSave2({ size = 20, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: active ? 'var(--g0)' : 'var(--mid)' }}>
      <rect x="1" y="5" width="6" height="5" fill="currentColor"/>
      <rect x="0" y="6" width="8" height="3" fill="currentColor"/>
      <rect x="6" y="2" width="5" height="5" fill="currentColor"/>
      <rect x="7" y="3" width="3" height="3" fill="var(--g4)"/>
      <rect x="8" y="3" width="1" height="3" fill="currentColor"/>
    </svg>
  )
}

const ACHS = [
  { id: 'a1', Ico: IcoStar, txt: 'First expense logged', fn: s => s.expenses.length >= 1 },
  { id: 'a2', Ico: IcoSave2, txt: 'Hit daily savings goal', fn: (s, saved) => saved >= s.savingsGoal && s.savingsGoal > 0 },
  { id: 'a3', Ico: IcoTrophy, txt: 'Spent under 50% of budget', fn: (s, saved, spent) => spent < s.budget * .5 && s.expenses.length > 0 },
  { id: 'a4', Ico: IcoFire, txt: '3-day logging streak', fn: s => s.history.length >= 3 },
  { id: 'a5', Ico: IcoCal, txt: 'Logged for 7 days', fn: s => s.history.length >= 7 },
  { id: 'a6', Ico: IcoZen, txt: 'Zero-overspend day', fn: (s, saved, spent) => spent <= s.budget && s.expenses.length > 0 },
  { id: 'a7', Ico: IcoStar, txt: 'Reached 100 XP', fn: s => s.xp >= 100 },
  { id: 'a8', Ico: IcoCrown, txt: 'Reached Level 5', fn: s => s.level >= 5 },
]

export function StatsPage({ S, spent, saved, onSaveSettings }) {
  const [newBudget, setNewBudget] = useState('')
  const [newSavings, setNewSavings] = useState('')
  const CharComp = CHAR_MAP[S.cls] || CHAR_MAP.Saver

  function handleSave() {
    const b = parseFloat(newBudget)
    const sg = parseFloat(newSavings)
    if (b && b > 0 || !isNaN(sg) && sg >= 0) {
      onSaveSettings(b && b > 0 ? b : S.budget, !isNaN(sg) && sg >= 0 ? sg : S.savingsGoal)
      pushNotif('Settings saved!', 'ok')
      setNewBudget(''); setNewSavings('')
    }
  }

  const topCat = (() => {
    const t = {}; S.expenses.forEach(e => { t[e.cat] = (t[e.cat] || 0) + e.amt })
    return Object.entries(t).sort((a, b) => b[1] - a[1])[0]?.[0] || null
  })()

  const insights = []
  if (spent > S.budget) insights.push({ t: `Over budget by ₱${(spent - S.budget).toFixed(2)} today.`, c: 'bd' })
  if (saved >= S.savingsGoal && S.savingsGoal > 0) insights.push({ t: `★ Savings goal achieved! ₱${S.savingsGoal} saved!`, c: 'gd' })
  if (topCat) insights.push({ t: `Top spend category: ${topCat}.`, c: '' })
  if (S.history.length >= 7) {
    const avg = S.history.slice(-7).reduce((a, d) => a + d.spent, 0) / 7
    insights.push({ t: `7-day avg: ₱${avg.toFixed(2)}/day`, c: '' })
  }
  if (S.level > 1) insights.push({ t: `LV.${S.level} hero! Total XP: ${S.xp}`, c: 'gd' })
  if (!insights.length) insights.push({ t: 'Log expenses to unlock insights.', c: '' })

  return (
    <div className="spg">
      <div className="two">
        {/* Achievements */}
        <div className="win">
          <WinBar title="ACHIEVEMENTS.EXE" />
          <div style={{ padding: 0 }}>
            {ACHS.map(a => {
              const unlocked = a.fn(S, saved, spent)
              const Ico = a.Ico
              return (
                <div key={a.id} className={`achi${unlocked ? ' ul' : ' lk'}`}>
                  <Ico size={20} active={unlocked} />
                  <span className="aitxt">{a.txt}</span>
                  {unlocked && <span className="aichk">✔</span>}
                </div>
              )
            })}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          {/* Profile */}
          <div className="win">
            <WinBar title="PROFILE.SYS" />
            <div className="wbody" style={{ textAlign: 'center' }}>
              <CharComp size={64} color="var(--g0)" />
              <div style={{ fontSize: 8, color: 'var(--hi)', letterSpacing: 2, marginTop: 6 }}>{S.name}</div>
              <div style={{ fontFamily: 'var(--vt)', fontSize: 22, color: 'var(--g0)', marginTop: 2 }}>{S.cls.toUpperCase()}</div>
              <div style={{ fontSize: 6, color: 'var(--mid)', marginTop: 2 }}>LV.{S.level} · {S.xp} XP</div>
              <hr className="pdiv" />
              <div className="fld">
                <label>[ NEW BUDGET ]</label>
                <input className="inp" type="number" placeholder={`Current: ₱${S.budget}`} value={newBudget} onChange={e => setNewBudget(e.target.value)} />
              </div>
              <div className="fld">
                <label>[ NEW SAVINGS GOAL ]</label>
                <input className="inp" type="number" placeholder={`Current: ₱${S.savingsGoal}`} value={newSavings} onChange={e => setNewSavings(e.target.value)} />
              </div>
              <button className="btn sm" onClick={handleSave}>[ SAVE SETTINGS ]</button>
            </div>
          </div>

          {/* Insights */}
          <div className="win">
            <WinBar title="INSIGHTS.TXT" />
            <div className="wbody">
              {insights.map((ins, i) => (
                <div key={i} className={`insr${ins.c ? ' ' + ins.c : ''}`}>{ins.t}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
