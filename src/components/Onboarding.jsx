import { useState } from 'react'
import { CHAR_MAP, SparkCross } from './PixelArt'
import { WinBar } from './WinBar'

const CLASSES = [
  { id: 'Saver', label: 'SAVER', desc: 'Guard your coins' },
  { id: 'Spender', label: 'SPENDER', desc: 'Swipe & survive' },
  { id: 'Investor', label: 'INVESTOR', desc: 'Grow your gold' },
  { id: 'Hustler', label: 'HUSTLER', desc: 'Grind never stops' },
]

export function Onboarding({ onStart }) {
  const [cls, setCls] = useState('Saver')
  const [name, setName] = useState('')
  const [budget, setBudget] = useState('')
  const [savings, setSavings] = useState('')

  const CharComp = CHAR_MAP[cls]

  function handleStart() {
    const n = (name.trim().toUpperCase() || 'PLAYER').slice(0, 12)
    const b = parseFloat(budget) || 300
    const sg = parseFloat(savings) || 0
    if (!name.trim()) { alert('Enter your name!'); return }
    if (b < 1) { alert('Enter a valid budget!'); return }
    onStart(n, cls, b, sg)
  }

  return (
    <div className="ob-wrap">
      <div className="ob-logo">★ BUDG.EXE ★</div>
      <div className="ob-ver">BUDGET TRACKER RPG v3.0</div>

      <div className="ob-card win">
        <WinBar title="NEW_GAME.EXE — CHARACTER SELECT" />
        <div className="wbody">

          {/* Hero preview */}
          <div className="ob-hero dit-heavy" style={{ background: 'var(--g5)' }}>
            <div className="char-sparkle" style={{ left: '12%', top: '15%', '--sd': '2.3s', '--sx': '6px', '--sy': '-10px' }}>
              <SparkCross size={12} color="var(--g1)" />
            </div>
            <div className="char-sparkle" style={{ right: '12%', top: '20%', '--sd': '3.1s', '--sx': '-7px', '--sy': '-8px' }}>
              <SparkCross size={10} color="var(--g2)" />
            </div>
            <div className="char-sparkle" style={{ left: '22%', bottom: '12%', '--sd': '2.7s', '--sx': '-5px', '--sy': '7px' }}>
              <SparkCross size={10} color="var(--g1)" />
            </div>
            <div className="char-sparkle" style={{ right: '20%', bottom: '10%', '--sd': '1.9s', '--sx': '8px', '--sy': '6px' }}>
              <SparkCross size={8} color="var(--g2)" />
            </div>
            <CharComp size={72} color="var(--g1)" />
            <div style={{ fontFamily: 'var(--vt)', fontSize: 22, color: 'var(--g0)', letterSpacing: 3, marginTop: 6 }}>
              {cls.toUpperCase()}
            </div>
          </div>

          <hr className="pdiv" />
          <div className="sh">CHOOSE YOUR CLASS</div>

          <div className="cls-grid">
            {CLASSES.map(c => {
              const C = CHAR_MAP[c.id]
              return (
                <div
                  key={c.id}
                  className={`cls-opt${cls === c.id ? ' sel' : ''}`}
                  onClick={() => setCls(c.id)}
                >
                  <C size={36} color="var(--g1)" />
                  <span className="cn">{c.label}</span>
                  <span className="cd">{c.desc}</span>
                </div>
              )
            })}
          </div>

          <hr className="pdiv" />
          <div className="sh">REGISTER YOUR HERO</div>

          <div className="fld">
            <label>[ PLAYER NAME ]</label>
            <input className="inp" placeholder="e.g. ALEX" maxLength={12} value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="two">
            <div className="fld">
              <label>[ DAILY BUDGET ₱ ]</label>
              <input className="inp" type="number" placeholder="300" min="1" value={budget} onChange={e => setBudget(e.target.value)} />
            </div>
            <div className="fld">
              <label>[ SAVINGS GOAL ₱ ]</label>
              <input className="inp" type="number" placeholder="50" min="0" value={savings} onChange={e => setSavings(e.target.value)} />
            </div>
          </div>
          <button className="btn" onClick={handleStart}>[ ▶ START ADVENTURE ]</button>
        </div>
      </div>
    </div>
  )
}
