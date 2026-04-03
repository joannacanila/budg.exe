import { useState } from 'react'
import { CHAR_MAP, SparkCross } from './PixelArt'
import { WinBar } from './WinBar'
import { pushNotif } from './Notif' // Switch to your custom notification system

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
    const n = name.trim().toUpperCase();
    const b = parseFloat(budget);
    const sg = parseFloat(savings) || 0;

    // Validation 1: Empty Fields
    if (!n) { 
      pushNotif('REGISTER YOUR HERO NAME!', 'w'); 
      return; 
    }

    // Validation 2: Logical Budget Bounds
    if (isNaN(b) || b < 1) { 
      pushNotif('INVALID BUDGET! ENTER A POSITIVE AMOUNT.', 'w'); 
      return; 
    }

    // Validation 3: The "Impossible Quest" Check
    if (sg > b) {
      pushNotif('SAVINGS GOAL CANNOT EXCEED BUDGET!', 'd');
      return;
    }

    // Sanitize final name string for RPG display
    const finalName = n.replace(/[^A-Z0-9 ]/g, '').slice(0, 12);

    onStart(finalName, cls, b, sg);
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
            {/* Sparkle effects */}
            {[
              { left: '12%', top: '15%', d: '2.3s', x: '6px', y: '-10px', s: 12 },
              { right: '12%', top: '20%', d: '3.1s', x: '-7px', y: '-8px', s: 10 },
              { left: '22%', bottom: '12%', d: '2.7s', x: '-5px', y: '7px', s: 10 },
              { right: '20%', bottom: '10%', d: '1.9s', x: '8px', y: '6px', s: 8 }
            ].map((sp, i) => (
              <div key={i} className="char-sparkle" style={{ 
                left: sp.left, right: sp.right, top: sp.top, bottom: sp.bottom, 
                '--sd': sp.d, '--sx': sp.x, '--sy': sp.y 
              }}>
                <SparkCross size={sp.s} color="var(--g1)" />
              </div>
            ))}
            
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
            <input 
              className="inp" 
              placeholder="e.g. ALEX" 
              maxLength={12} 
              value={name} 
              onChange={e => setName(e.target.value)} 
            />
          </div>
          <div className="two">
            <div className="fld">
              <label>[ DAILY BUDGET ₱ ]</label>
              <input 
                className="inp" 
                type="number" 
                inputMode="decimal"
                placeholder="300" 
                value={budget} 
                onChange={e => setBudget(e.target.value)} 
              />
            </div>
            <div className="fld">
              <label>[ SAVINGS GOAL ₱ ]</label>
              <input 
                className="inp" 
                type="number" 
                inputMode="decimal"
                placeholder="50" 
                value={savings} 
                onChange={e => setSavings(e.target.value)} 
              />
            </div>
          </div>
          <button className="btn" onClick={handleStart}>[ ▶ START ADVENTURE ]</button>
        </div>
      </div>
    </div>
  )
}