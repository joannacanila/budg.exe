import { useState, useEffect, useRef } from 'react'
import { useStore } from './hooks/useStore'
import { Onboarding } from './components/Onboarding'
import { CharPanel } from './components/CharPanel'
import { ExpensePanel } from './components/ExpensePanel'
import { HistoryPage } from './components/HistoryPage'
import { StatsPage } from './components/StatsPage'
import { NotifStack, pushNotif } from './components/Notif'
import { CoinSvg } from './components/PixelArt'

export default function App() {
  const {
    S, getSpent, getSaved,
    addExpense, deleteExpense,
    newDay, hardReset, saveSettings,
    setup, selectCat,
  } = useStore()

  const [page, setPage] = useState('today')
  const [clock, setClock] = useState('')
  const [coins, setCoins] = useState([])
  const [lvlUp, setLvlUp] = useState(false)
  const coinId = useRef(0)

  // Clock ticker
  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }))
    tick()
    const id = setInterval(tick, 10000)
    return () => clearInterval(id)
  }, [])

  const spent = getSpent()
  const saved = getSaved()

  // Visual Effects: Coin Particles
  function handleCoinBurst(x, y) {
    const newCoins = Array.from({ length: 7 }, (_, i) => ({
      id: ++coinId.current,
      x,
      y,
      cx: (Math.random() - 0.5) * 80,
      cy: -20 - Math.random() * 55,
      cd: 0.5 + Math.random() * 0.5,
      delay: i * 0.05,
    }))
    setCoins(prev => [...prev, ...newCoins])
    setTimeout(() => {
      const ids = new Set(newCoins.map(c => c.id))
      setCoins(prev => prev.filter(c => !ids.has(c.id)))
    }, 1200)
  }

  function handleLevelUp(newLv) {
    setLvlUp(true)
    setTimeout(() => setLvlUp(false), 1900)
    pushNotif(`★ LEVEL UP! Now LV.${newLv}`, 'ok')
  }

  // SECURITY AUDIT FIX: Archive Confirmation Logic
  function handleNewDay() {
    if (!window.confirm('Archive today and start a fresh quest?')) return
    newDay()
    pushNotif('New day started! Records archived.', 'ok')
  }

  // SECURITY AUDIT FIX: High-Risk Action Guard (Hard Reset)
  function handleReset() {
    const confirmText = window.prompt('To RESET ALL DATA, type "RESET" below:')
    if (confirmText !== 'RESET') {
      return pushNotif('Reset cancelled.', 'i')
    }
    hardReset()
    pushNotif('System wiped. Restarting...', 'w')
  }

  // SECURITY AUDIT FIX: Input Validation for Onboarding
  function handleStart(name, cls, budget, savingsGoal) {
    // Prevent empty names or malicious scripts
    const cleanName = name.trim().substring(0, 15)
    
    // Financial Logic Guard: Prevent negative or non-numeric values
    const b = parseFloat(budget)
    const s = parseFloat(savingsGoal)

    if (!cleanName) return pushNotif('A hero needs a name!', 'w')
    if (isNaN(b) || b < 0 || isNaN(s) || s < 0) {
      return pushNotif('Invalid gold amounts! Positive numbers only.', 'w')
    }

    setup(cleanName, cls, b, s)
    pushNotif(`Welcome, ${cleanName}! Your adventure begins!`, 'ok')
  }

  // Initial Onboarding View
  if (!S.name) {
    return (
      <>
        <div className="crt-scan" />
        <div className="crt-vign" />
        <div className="crt-flicker" />
        <NotifStack />
        <Onboarding onStart={handleStart} />
      </>
    )
  }

  return (
    <>
      <div className="crt-scan" />
      <div className="crt-vign" />
      <div className="crt-flicker" />
      <NotifStack />

      {/* Particle System */}
      {coins.map(c => (
        <div
          key={c.id}
          className="coin-particle"
          style={{
            left: c.x,
            top: c.y,
            '--cx': `${c.cx}px`,
            '--cy': `${c.cy}px`,
            '--cd': `${c.cd}s`,
            animationDelay: `${c.delay}s`,
          }}
        >
          <CoinSvg size={8} />
        </div>
      ))}

      {/* Level Up UI */}
      {lvlUp && (
        <div className="lvlup-overlay">
          <div className="lut">★ LEVEL UP! ★</div>
        </div>
      )}

      <div id="app-shell">
        <div className="mbar">
          <div className="mbar-logo">
            <div className="logo-icon">
              {Array.from({ length: 9 }, (_, i) => <span key={i} />)}
            </div>
            BUDG.EXE
          </div>
          <div className="mbar-tabs">
            {['today', 'history', 'stats'].map(p => (
              <button
                key={p}
                className={`mtab ${page === p ? 'on' : ''}`}
                onClick={() => setPage(p)}
              >
                {p.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="mbar-right">
            <span className="mbar-clock">{clock}</span>
            <button className="msr" onClick={handleNewDay}>NEW DAY</button>
            <button className="msr" onClick={handleReset}>RESET</button>
          </div>
        </div>

        {/* Content Area */}
        <main>
          {page === 'today' && (
            <div className="desk">
              <CharPanel S={S} spent={spent} saved={saved} />
              <ExpensePanel
                S={S}
                spent={spent}
                saved={saved}
                onAdd={addExpense}
                onDelete={deleteExpense}
                onSelectCat={selectCat}
                onCoinBurst={handleCoinBurst}
                onLevelUp={handleLevelUp}
              />
            </div>
          )}

          {page === 'history' && <HistoryPage S={S} spent={spent} saved={saved} />}
          {page === 'stats' && <StatsPage S={S} spent={spent} saved={saved} onSaveSettings={saveSettings} />}
        </main>
      </div>
    </>
  )
}