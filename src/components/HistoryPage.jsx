import { CAT_ICONS } from './PixelArt'
import { WinBar } from './WinBar'

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
function fmt(n) { return '₱' + n.toFixed(2) }

export function HistoryPage({ S, spent, saved }) {
  const todayIdx = new Date().getDay()
  const cols = []
  for (let i = 6; i >= 0; i--) {
    const d = (todayIdx - i + 7) % 7
    const isToday = i === 0
    let sp = isToday ? spent : 0
    if (!isToday) { const h = S.history[S.history.length - i]; if (h) sp = h.spent }
    cols.push({ label: DAYS[d], sp, isToday })
  }
  const maxSp = Math.max(...cols.map(c => c.sp), 1)

  // category breakdown
  const allExp = [...S.expenses, ...S.history.flatMap(d => d.expenses || [])]
  const tots = {}
  allExp.forEach(e => { tots[e.cat] = (tots[e.cat] || 0) + e.amt })
  const total = Object.values(tots).reduce((a, b) => a + b, 0)

  const wkDays = S.history.slice(-6)
  const wkSpent = wkDays.reduce((a, d) => a + d.spent, 0) + spent
  const wkSaved = wkDays.reduce((a, d) => a + d.saved, 0) + saved
  const mthDays = S.history.slice(-29)
  const mthSpent = mthDays.reduce((a, d) => a + d.spent, 0) + spent
  const mthSaved = mthDays.reduce((a, d) => a + d.saved, 0) + saved

  return (
    <div className="hpg">
      <div className="win">
        <WinBar title="WEEKLY_REPORT.EXE" />
        <div className="wbody">
          <div className="sh">THIS WEEK</div>
          <div className="barchart">
            {cols.map((c, i) => {
              const h = Math.round((c.sp / maxSp) * 58)
              return (
                <div key={i} className="bcol">
                  <div className={`bbar${c.isToday ? ' td' : ''}`} style={{ height: Math.max(2, h) }} />
                  <div className="blbl">{c.label}</div>
                </div>
              )
            })}
          </div>
          <hr className="pdiv" />
          <div className="scg" style={{ gridTemplateColumns: '1fr 1fr 1fr 1fr' }}>
            <div className="sc"><div className="scl">WK SPENT</div><div className="scv r">{fmt(wkSpent)}</div></div>
            <div className="sc"><div className="scl">WK SAVED</div><div className="scv g">{fmt(wkSaved)}</div></div>
            <div className="sc"><div className="scl">MTH SPENT</div><div className="scv r">{fmt(mthSpent)}</div></div>
            <div className="sc"><div className="scl">MTH SAVED</div><div className="scv g">{fmt(mthSaved)}</div></div>
          </div>
        </div>
      </div>

      <div className="htwo">
        <div className="win">
          <WinBar title="CATEGORY_BREAKDOWN" />
          <div className="wbody">
            {total === 0
              ? <div className="eempty">[ NO DATA ]</div>
              : Object.entries(tots).sort((a, b) => b[1] - a[1]).map(([cat, a]) => {
                const p = Math.round((a / total) * 100)
                const Ico = CAT_ICONS[cat] || CAT_ICONS.Other
                return (
                  <div key={cat} className="cbar">
                    <Ico size={18} />
                    <span className="cbrn">{cat.slice(0, 7).toUpperCase()}</span>
                    <div className="cbrt"><div className="cbrf" style={{ width: p + '%' }} /></div>
                    <span className="cbrp">{p}%</span>
                  </div>
                )
              })
            }
          </div>
        </div>

        <div className="win">
          <WinBar title="PAST_DAYS.LOG" />
          <div className="elist" style={{ maxHeight: 300 }}>
            {S.expenses.length > 0 && (
              <>
                <div className="pdhdr">▶ TODAY</div>
                {[...S.expenses].reverse().map(e => {
                  const Ico = CAT_ICONS[e.cat] || CAT_ICONS.Other
                  return (
                    <div key={e.id} className="erow">
                      <Ico size={18} /><span className="ename">{e.name}</span>
                      <span className="etime">{e.time}</span><span className="eamt">-{fmt(e.amt)}</span>
                    </div>
                  )
                })}
                <div className="pdft">SPENT:{fmt(spent)} | SAVED:{fmt(saved)}</div>
              </>
            )}
            {[...S.history].reverse().map((day, i) => (
              <div key={i}>
                <div className="pdhdr">{day.date}</div>
                {day.expenses?.length > 0
                  ? [...day.expenses].reverse().map((e, j) => {
                    const Ico = CAT_ICONS[e.cat] || CAT_ICONS.Other
                    return (
                      <div key={j} className="erow">
                        <Ico size={18} /><span className="ename">{e.name}</span>
                        <span className="etime">{e.time}</span><span className="eamt">-{fmt(e.amt)}</span>
                      </div>
                    )
                  })
                  : <div className="eempty" style={{ padding: 8 }}>[ No expenses ]</div>
                }
                <div className="pdft">SPENT:{fmt(day.spent)} | SAVED:{fmt(day.saved)}</div>
              </div>
            ))}
            {S.expenses.length === 0 && S.history.length === 0 &&
              <div className="eempty">[ NO HISTORY ]</div>
            }
          </div>
        </div>
      </div>
    </div>
  )
}
