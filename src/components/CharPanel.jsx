import { CHAR_MAP, SparkCross } from './PixelArt'
import { WinBar } from './WinBar'

function fmt(n) { return '₱' + n.toFixed(2) }
function fmtR(n) { return '₱' + Math.round(n) }

export function CharPanel({ S, spent, saved }) {
  const CharComp = CHAR_MAP[S.cls] || CHAR_MAP.Saver
  const remaining = S.budget - spent
  const hpPct = Math.max(0, Math.min(100, (remaining / S.budget) * 100))
  const spPct = S.savingsGoal > 0 ? Math.min(100, (saved / S.savingsGoal) * 100) : 0
  const xpPct = S.xp % 100
  const goalHit = saved >= S.savingsGoal && S.savingsGoal > 0

  const hpClass = hpPct < 25 ? 'sf crit' : hpPct < 50 ? 'sf warn' : 'sf ok'
  const remClass = 'brv' + (hpPct < 25 ? ' crit' : hpPct < 50 ? ' warn' : '')

  return (
    <div className="cpanel">
      {/* Character window */}
      <div className="win">
        <WinBar title={`${S.name}.EXE`} />
        <div className="cstage">
          <div className="dit-heavy" style={{ position: 'absolute', inset: 0, zIndex: 0 }} />
          {[
            { left: '10%', top: '12%', sd: '2.5s', sx: '6px', sy: '-10px', size: 12 },
            { right: '10%', top: '16%', sd: '3.3s', sx: '-7px', sy: '-8px', size: 12 },
            { left: '18%', bottom: '12%', sd: '2.1s', sx: '-5px', sy: '7px', size: 10 },
            { right: '16%', bottom: '8%', sd: '3s', sx: '8px', sy: '5px', size: 10 },
          ].map((p, i) => (
            <div key={i} className="char-sparkle" style={{
              left: p.left, right: p.right, top: p.top, bottom: p.bottom,
              '--sd': p.sd, '--sx': p.sx, '--sy': p.sy, zIndex: 2
            }}>
              <SparkCross size={p.size} color={i % 2 === 0 ? 'var(--g1)' : 'var(--g2)'} />
            </div>
          ))}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <CharComp size={80} color="var(--g0)" />
            <div className="cname">{S.name}</div>
            <div className="ccls">{S.cls.toUpperCase()}</div>
            <div className="clvl">LV.{S.level} · {S.xp} EXP</div>
          </div>
        </div>
        <div className="wbody" style={{ paddingTop: 8 }}>
          <div className="sbar">
            <div className="sl"><span>HP (BUDGET)</span><span>{fmtR(remaining)}/₱{S.budget}</span></div>
            <div className="st"><div className={hpClass} style={{ width: hpPct + '%' }} /></div>
          </div>
          <div className="sbar">
            <div className="sl"><span>SAVINGS SHIELD</span><span>{fmtR(saved)}/₱{S.savingsGoal}</span></div>
            <div className="st"><div className="sf" style={{ width: spPct + '%', background: 'var(--g2)' }} /></div>
          </div>
          <div className="sbar" style={{ marginBottom: 0 }}>
            <div className="sl"><span>XP</span><span>{S.xp % 100}/100</span></div>
            <div className="st"><div className="sf" style={{ width: xpPct + '%', background: 'var(--mid)' }} /></div>
          </div>
        </div>
      </div>

      {/* Budget display */}
      <div className="win">
        <WinBar title="BUDGET.SYS" />
        <div className="bigrem">
          <div className="brl">REMAINING TODAY</div>
          <div className={remClass}>{fmt(remaining)}</div>
          <div className="brof">of ₱{S.budget} daily budget</div>
          <div className="brsave">
            <div>
              <div className="bssl">SAVINGS</div>
              <div className="bssv">{fmtR(saved)} / ₱{S.savingsGoal}</div>
            </div>
            <div style={{ fontSize: 6, color: goalHit ? 'var(--g0)' : 'var(--mid)', letterSpacing: '.5px' }}>
              {goalHit ? '★ GOAL HIT!' : saved > 0 ? 'KEEP GOING' : 'START SAVING'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
