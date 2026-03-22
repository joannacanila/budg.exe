import { useState, useRef } from 'react'
import { CAT_ICONS } from './PixelArt'
import { WinBar } from './WinBar'
import { pushNotif } from './Notif'

const CATS = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Savings', 'Other']
const CAT_SHORT = {
  Food: 'FOOD', Transport: 'RIDE', Shopping: 'SHOP', Bills: 'BILLS',
  Entertainment: 'FUN', Health: 'HEALTH', Savings: 'SAVE', Other: 'OTHER'
}

function fmt(n) { return '₱' + n.toFixed(2) }

export function ExpensePanel({ S, spent, saved, onAdd, onDelete, onSelectCat, onCoinBurst, onLevelUp }) {
  const [name, setName] = useState('')
  const [amt, setAmt] = useState('')
  const addBtnRef = useRef(null)

  function handleAdd() {
    const n = name.trim()
    const a = parseFloat(amt)
    if (!n) { pushNotif('Enter item name!', 'w'); return }
    if (!a || a <= 0) { pushNotif('Enter valid amount!', 'w'); return }

    const remaining = S.budget - spent
    const oldLevel = S.level

    if (a > remaining) {
      pushNotif('⚠ OVER BUDGET by ₱' + Math.abs(remaining - a).toFixed(2) + '!', 'd')
      const shell = document.getElementById('app-shell')
      if (shell) {
        shell.classList.remove('shake')
        void shell.offsetWidth
        shell.classList.add('shake')
        setTimeout(() => shell.classList.remove('shake'), 400)
      }
    } else if (S.savingsGoal > 0 && (remaining - a) < S.savingsGoal) {
      pushNotif('⚠ SAVINGS GOAL at risk!', 'w')
    }

    if (addBtnRef.current) {
      const rect = addBtnRef.current.getBoundingClientRect()
      onCoinBurst(rect.left + rect.width / 2, rect.top)
    }

    onAdd({ name: n, amt: a, cat: S.selectedCat })

    const xpGain = Math.floor(a / 10) + 5
    const newXp = S.xp + xpGain
    const newLevel = Math.floor(newXp / 100) + 1
    if (newLevel > oldLevel) onLevelUp(newLevel)

    setName('')
    setAmt('')
  }

  function handleKey(e) { if (e.key === 'Enter') handleAdd() }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
      <div className="win">
        <WinBar title="ADD_EXPENSE.EXE" />
        <div className="wbody">
          <div className="sh">CATEGORY</div>
          <div className="catg">
            {CATS.map(cat => {
              const Ico = CAT_ICONS[cat]
              return (
                <div key={cat} className={'copt' + (S.selectedCat === cat ? ' sel' : '')} onClick={() => onSelectCat(cat)}>
                  <Ico size={18} />
                  <span className="cl">{CAT_SHORT[cat]}</span>
                </div>
              )
            })}
          </div>
          <div className="two">
            <div className="fld">
              <label>[ ITEM NAME ]</label>
              <input className="inp" placeholder="e.g. Jollibee" maxLength={22} value={name} onChange={e => setName(e.target.value)} onKeyDown={handleKey} />
            </div>
            <div className="fld">
              <label>[ AMOUNT ₱ ]</label>
              <input className="inp" type="number" placeholder="0.00" min="0.01" step="0.01" value={amt} onChange={e => setAmt(e.target.value)} onKeyDown={handleKey} />
            </div>
          </div>
          <button className="btn" ref={addBtnRef} onClick={handleAdd}>[ ＋ LOG EXPENSE ]</button>
        </div>
      </div>

      <div className="win">
        <WinBar title="EXPENSE_LOG.TXT" right={S.expenses.length + ' items'} />
        <div className="elist">
          {S.expenses.length === 0
            ? <div className="eempty">[ NO ENTRIES YET ]<br />Log an expense to earn XP</div>
            : [...S.expenses].reverse().map(e => {
                const Ico = CAT_ICONS[e.cat] || CAT_ICONS.Other
                return (
                  <div key={e.id} className="erow">
                    <Ico size={18} />
                    <span className="ename">{e.name}</span>
                    <span className="etime">{e.time}</span>
                    <span className="eamt">-{fmt(e.amt)}</span>
                    <span className="edel" onClick={() => onDelete(e.id)}>✕</span>
                  </div>
                )
              })
          }
        </div>
      </div>

      <div className="win">
        <WinBar title="DAILY_STATS.EXE" />
        <div className="wbody">
          <div className="scg">
            <div className="sc"><div className="scl">TOTAL SPENT</div><div className="scv r">{fmt(spent)}</div></div>
            <div className="sc"><div className="scl">SAVED TODAY</div><div className="scv g">{fmt(saved)}</div></div>
            <div className="sc"><div className="scl">TRANSACTIONS</div><div className="scv">{S.expenses.length}</div></div>
            <div className="sc"><div className="scl">AVG EXPENSE</div><div className="scv">{fmt(S.expenses.length ? spent / S.expenses.length : 0)}</div></div>
          </div>
        </div>
      </div>
    </div>
  )
}
