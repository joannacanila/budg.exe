export function WinBar({ title, right }) {
  return (
    <div className="wbar">
      <div className="wbar-title">{title}</div>
      {right && <div style={{ fontFamily: 'var(--vt)', fontSize: 15, color: 'var(--mid)' }}>{right}</div>}
      <div className="wctrls">
        <div className="wctrl">
          <svg viewBox="0 0 7 7" width="7" height="7"><rect x="0" y="3" width="7" height="1" fill="currentColor"/></svg>
        </div>
        <div className="wctrl">
          <svg viewBox="0 0 7 7" width="7" height="7"><rect x="0" y="0" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1"/></svg>
        </div>
        <div className="wctrl close">
          <svg viewBox="0 0 7 7" width="7" height="7">
            <line x1="0" y1="0" x2="7" y2="7" stroke="currentColor" strokeWidth="1.5"/>
            <line x1="7" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1.5"/>
          </svg>
        </div>
      </div>
    </div>
  )
}
