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

  // clock ticker
  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' }))
    tick()
    const id = setInterval(tick, 10000)
    return () => clearInterval(id)
  }, [])

  const spent = getSpent()
  const saved = getSaved()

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
    pushNotif('★ LEVEL UP! Now LV.' + newLv, 'ok')
  }

  function handleNewDay() {
    if (!window.confirm('Archive today & start fresh?')) return
    newDay()
    pushNotif('New day started! Yesterday archived.', 'ok')
  }

  function handleReset() {
    if (!window.confirm('RESET ALL DATA? Cannot undo!')) return
    hardReset()
    pushNotif('Data reset.', 'w')
  }

  function handleStart(name, cls, budget, savingsGoal) {
    setup(name, cls, budget, savingsGoal)
    pushNotif('Welcome, ' + name + '! Adventure begins!', 'ok')
  }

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

      {/* Floating coin particles */}
      {coins.map(c => (
        <div
          key={c.id}
          className="coin-particle"
          style={{
            left: c.x,
            top: c.y,
            '--cx': c.cx + 'px',
            '--cy': c.cy + 'px',
            '--cd': c.cd + 's',
            animationDelay: c.delay + 's',
          }}
        >
          <CoinSvg size={8} />
        </div>
      ))}

      {/* Level up flash */}
      {lvlUp && (
        <div className="lvlup-overlay">
          <div className="lut">★ LEVEL UP! ★</div>
        </div>
      )}

      <div id="app-shell">
        {/* MENUBAR */}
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
                className={'mtab' + (page === p ? ' on' : '')}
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

        {/* PAGES */}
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

        {page === 'history' && (
          <HistoryPage S={S} spent={spent} saved={saved} />
        )}

        {page === 'stats' && (
          <StatsPage S={S} spent={spent} saved={saved} onSaveSettings={saveSettings} />
        )}
      </div>
    </>
  )
}
