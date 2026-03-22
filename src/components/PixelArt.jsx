// All pixel art drawn as pure SVG rects — no emoji, no external images

export function CharSaver({ size = 80, color = 'var(--g0)' }) {
  return (
    <svg width={size} height={size * 1.33} viewBox="0 0 24 32" style={{ imageRendering: 'pixelated', color }}>
      <rect x="9" y="0" width="6" height="2" fill="currentColor"/>
      <rect x="8" y="2" width="8" height="6" fill="currentColor"/>
      <rect x="7" y="4" width="2" height="3" fill="currentColor"/>
      <rect x="15" y="4" width="2" height="3" fill="currentColor"/>
      <rect x="9" y="3" width="6" height="1" fill="var(--g3)"/>
      <rect x="10" y="5" width="2" height="2" fill="var(--g4)"/>
      <rect x="13" y="5" width="2" height="2" fill="var(--g4)"/>
      <rect x="7" y="8" width="10" height="8" fill="currentColor"/>
      <rect x="5" y="8" width="3" height="6" fill="currentColor"/>
      <rect x="16" y="8" width="3" height="6" fill="currentColor"/>
      <rect x="5" y="14" width="3" height="2" fill="var(--g2)"/>
      <rect x="16" y="14" width="3" height="2" fill="var(--g2)"/>
      <rect x="8" y="16" width="3" height="8" fill="currentColor"/>
      <rect x="13" y="16" width="3" height="8" fill="currentColor"/>
      <rect x="6" y="22" width="3" height="2" fill="var(--g2)"/>
      <rect x="15" y="22" width="3" height="2" fill="var(--g2)"/>
      <rect x="6" y="24" width="4" height="2" fill="currentColor"/>
      <rect x="14" y="24" width="4" height="2" fill="currentColor"/>
    </svg>
  )
}

export function CharSpender({ size = 80, color = 'var(--g0)' }) {
  return (
    <svg width={size} height={size * 1.33} viewBox="0 0 24 32" style={{ imageRendering: 'pixelated', color }}>
      <rect x="10" y="0" width="4" height="3" fill="currentColor"/>
      <rect x="8" y="3" width="8" height="5" fill="currentColor"/>
      <rect x="7" y="4" width="1" height="4" fill="currentColor"/>
      <rect x="16" y="4" width="1" height="4" fill="currentColor"/>
      <rect x="10" y="4" width="2" height="2" fill="var(--g4)"/>
      <rect x="13" y="4" width="2" height="2" fill="var(--g4)"/>
      <rect x="9" y="7" width="6" height="1" fill="var(--g4)"/>
      <rect x="7" y="8" width="10" height="8" fill="currentColor"/>
      <rect x="5" y="9" width="3" height="5" fill="currentColor"/>
      <rect x="16" y="9" width="5" height="2" fill="currentColor"/>
      <rect x="19" y="8" width="2" height="5" fill="var(--g2)"/>
      <rect x="8" y="16" width="3" height="9" fill="currentColor"/>
      <rect x="13" y="16" width="3" height="9" fill="currentColor"/>
      <rect x="7" y="23" width="4" height="2" fill="var(--g2)"/>
      <rect x="13" y="23" width="4" height="2" fill="var(--g2)"/>
    </svg>
  )
}

export function CharInvestor({ size = 80, color = 'var(--g0)' }) {
  return (
    <svg width={size} height={size * 1.33} viewBox="0 0 24 32" style={{ imageRendering: 'pixelated', color }}>
      <rect x="7" y="0" width="10" height="3" fill="currentColor"/>
      <rect x="9" y="3" width="6" height="5" fill="currentColor"/>
      <rect x="8" y="4" width="2" height="3" fill="var(--g4)"/>
      <rect x="14" y="4" width="2" height="3" fill="var(--g4)"/>
      <rect x="10" y="6" width="4" height="1" fill="var(--g4)"/>
      <rect x="7" y="8" width="10" height="8" fill="currentColor"/>
      <rect x="5" y="8" width="2" height="8" fill="var(--g2)"/>
      <rect x="5" y="16" width="2" height="10" fill="var(--g2)"/>
      <rect x="3" y="14" width="3" height="3" fill="currentColor"/>
      <rect x="17" y="8" width="2" height="8" fill="var(--g2)"/>
      <rect x="8" y="16" width="3" height="8" fill="currentColor"/>
      <rect x="13" y="16" width="3" height="8" fill="currentColor"/>
      <rect x="7" y="23" width="5" height="2" fill="var(--g2)"/>
      <rect x="12" y="23" width="5" height="2" fill="var(--g2)"/>
    </svg>
  )
}

export function CharHustler({ size = 80, color = 'var(--g0)' }) {
  return (
    <svg width={size} height={size * 1.33} viewBox="0 0 24 32" style={{ imageRendering: 'pixelated', color }}>
      <rect x="9" y="1" width="6" height="2" fill="currentColor"/>
      <rect x="8" y="3" width="8" height="5" fill="currentColor"/>
      <rect x="7" y="4" width="1" height="4" fill="currentColor"/>
      <rect x="16" y="4" width="1" height="4" fill="currentColor"/>
      <rect x="10" y="4" width="2" height="2" fill="var(--g4)"/>
      <rect x="13" y="4" width="2" height="2" fill="var(--g4)"/>
      <rect x="9" y="6" width="6" height="1" fill="currentColor"/>
      <rect x="7" y="8" width="10" height="8" fill="currentColor"/>
      <rect x="5" y="8" width="3" height="7" fill="currentColor"/>
      <rect x="16" y="8" width="3" height="7" fill="currentColor"/>
      <rect x="4" y="10" width="2" height="2" fill="var(--g2)"/>
      <rect x="18" y="10" width="2" height="2" fill="var(--g2)"/>
      <rect x="8" y="16" width="3" height="9" fill="currentColor"/>
      <rect x="13" y="16" width="3" height="9" fill="currentColor"/>
      <rect x="6" y="22" width="5" height="3" fill="var(--g2)"/>
      <rect x="13" y="22" width="5" height="3" fill="var(--g2)"/>
    </svg>
  )
}

export function SparkCross({ size = 12, color = 'var(--g1)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 10 10" style={{ color }}>
      <rect x="4" y="0" width="2" height="10" fill="currentColor"/>
      <rect x="0" y="4" width="10" height="2" fill="currentColor"/>
    </svg>
  )
}

export function CoinSvg({ size = 8, color = 'var(--g1)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 8 8" style={{ imageRendering: 'pixelated', color }}>
      <rect x="2" y="0" width="4" height="1" fill="currentColor"/>
      <rect x="1" y="1" width="6" height="1" fill="currentColor"/>
      <rect x="0" y="2" width="8" height="4" fill="currentColor"/>
      <rect x="1" y="6" width="6" height="1" fill="currentColor"/>
      <rect x="2" y="7" width="4" height="1" fill="currentColor"/>
      <rect x="3" y="3" width="2" height="2" fill="var(--g4)"/>
    </svg>
  )
}

// Category icons
export function IcoFood({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: 'var(--g1)' }}>
      <rect x="2" y="5" width="8" height="5" fill="currentColor"/>
      <rect x="1" y="6" width="10" height="3" fill="currentColor"/>
      <rect x="3" y="4" width="6" height="2" fill="currentColor"/>
      <rect x="5" y="2" width="2" height="3" fill="currentColor"/>
    </svg>
  )
}
export function IcoRide({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: 'var(--g1)' }}>
      <rect x="2" y="4" width="8" height="5" fill="currentColor"/>
      <rect x="1" y="6" width="10" height="2" fill="currentColor"/>
      <rect x="3" y="3" width="6" height="2" fill="currentColor"/>
      <rect x="4" y="2" width="4" height="2" fill="currentColor"/>
      <rect x="2" y="9" width="2" height="2" fill="currentColor"/>
      <rect x="8" y="9" width="2" height="2" fill="currentColor"/>
      <rect x="3" y="5" width="2" height="2" fill="var(--g4)"/>
      <rect x="7" y="5" width="2" height="2" fill="var(--g4)"/>
    </svg>
  )
}
export function IcoShop({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: 'var(--g1)' }}>
      <rect x="1" y="5" width="10" height="6" fill="currentColor"/>
      <rect x="0" y="3" width="12" height="3" fill="currentColor"/>
      <rect x="4" y="7" width="4" height="4" fill="var(--g4)"/>
      <rect x="4" y="1" width="1" height="4" fill="currentColor"/>
      <rect x="7" y="1" width="1" height="4" fill="currentColor"/>
    </svg>
  )
}
export function IcoBills({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: 'var(--g1)' }}>
      <rect x="1" y="1" width="10" height="10" fill="currentColor"/>
      <rect x="2" y="2" width="8" height="8" fill="var(--g4)"/>
      <rect x="3" y="4" width="6" height="1" fill="currentColor"/>
      <rect x="3" y="6" width="4" height="1" fill="currentColor"/>
      <rect x="3" y="8" width="5" height="1" fill="currentColor"/>
      <rect x="4" y="2" width="4" height="1" fill="currentColor"/>
    </svg>
  )
}
export function IcoFun({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: 'var(--g1)' }}>
      <rect x="0" y="4" width="12" height="6" fill="currentColor"/>
      <rect x="2" y="4" width="3" height="3" fill="var(--g4)"/>
      <rect x="9" y="5" width="2" height="1" fill="var(--g4)"/>
      <rect x="8" y="6" width="1" height="2" fill="var(--g4)"/>
      <rect x="10" y="6" width="1" height="2" fill="var(--g4)"/>
      <rect x="3" y="1" width="2" height="3" fill="currentColor"/>
      <rect x="7" y="1" width="2" height="3" fill="currentColor"/>
    </svg>
  )
}
export function IcoHealth({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: 'var(--g1)' }}>
      <rect x="4" y="1" width="4" height="10" fill="currentColor"/>
      <rect x="1" y="4" width="10" height="4" fill="currentColor"/>
    </svg>
  )
}
export function IcoSave({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: 'var(--g1)' }}>
      <rect x="1" y="5" width="6" height="5" fill="currentColor"/>
      <rect x="0" y="6" width="8" height="3" fill="currentColor"/>
      <rect x="6" y="2" width="5" height="5" fill="currentColor"/>
      <rect x="7" y="3" width="3" height="3" fill="var(--g4)"/>
      <rect x="8" y="3" width="1" height="3" fill="currentColor"/>
    </svg>
  )
}
export function IcoOther({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: 'var(--g1)' }}>
      <rect x="2" y="2" width="3" height="3" fill="currentColor"/>
      <rect x="7" y="2" width="3" height="3" fill="currentColor"/>
      <rect x="2" y="7" width="3" height="3" fill="currentColor"/>
      <rect x="7" y="7" width="3" height="3" fill="currentColor"/>
    </svg>
  )
}

// Achievement icons
export function IcoStar({ size = 20, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: active ? 'var(--g0)' : 'var(--mid)' }}>
      <rect x="5" y="0" width="2" height="3" fill="currentColor"/>
      <rect x="3" y="3" width="6" height="2" fill="currentColor"/>
      <rect x="1" y="4" width="10" height="3" fill="currentColor"/>
      <rect x="2" y="7" width="8" height="2" fill="currentColor"/>
      <rect x="1" y="9" width="4" height="2" fill="currentColor"/>
      <rect x="7" y="9" width="4" height="2" fill="currentColor"/>
    </svg>
  )
}
export function IcoFire({ size = 20, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: active ? 'var(--g0)' : 'var(--mid)' }}>
      <rect x="5" y="0" width="2" height="2" fill="currentColor"/>
      <rect x="4" y="2" width="4" height="2" fill="currentColor"/>
      <rect x="3" y="3" width="6" height="4" fill="currentColor"/>
      <rect x="2" y="5" width="8" height="5" fill="currentColor"/>
      <rect x="3" y="10" width="6" height="2" fill="currentColor"/>
      <rect x="5" y="5" width="2" height="3" fill="var(--g4)"/>
    </svg>
  )
}
export function IcoTrophy({ size = 20, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: active ? 'var(--g0)' : 'var(--mid)' }}>
      <rect x="2" y="1" width="8" height="6" fill="currentColor"/>
      <rect x="1" y="2" width="10" height="4" fill="currentColor"/>
      <rect x="0" y="3" width="2" height="2" fill="currentColor"/>
      <rect x="10" y="3" width="2" height="2" fill="currentColor"/>
      <rect x="5" y="7" width="2" height="3" fill="currentColor"/>
      <rect x="3" y="10" width="6" height="2" fill="currentColor"/>
      <rect x="5" y="3" width="2" height="2" fill="var(--g4)"/>
    </svg>
  )
}
export function IcoCrown({ size = 20, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: active ? 'var(--g0)' : 'var(--mid)' }}>
      <rect x="0" y="3" width="2" height="7" fill="currentColor"/>
      <rect x="10" y="3" width="2" height="7" fill="currentColor"/>
      <rect x="5" y="1" width="2" height="4" fill="currentColor"/>
      <rect x="2" y="3" width="8" height="7" fill="currentColor"/>
      <rect x="1" y="8" width="10" height="2" fill="currentColor"/>
    </svg>
  )
}
export function IcoZen({ size = 20, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: active ? 'var(--g0)' : 'var(--mid)' }}>
      <rect x="2" y="2" width="8" height="8" fill="currentColor"/>
      <rect x="4" y="4" width="2" height="2" fill="var(--g4)"/>
      <rect x="7" y="4" width="2" height="2" fill="var(--g4)"/>
      <rect x="4" y="7" width="4" height="1" fill="var(--g4)"/>
      <rect x="3" y="8" width="6" height="2" fill="currentColor"/>
      <rect x="4" y="10" width="4" height="2" fill="currentColor"/>
    </svg>
  )
}
export function IcoCal({ size = 20, active }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" style={{ imageRendering: 'pixelated', color: active ? 'var(--g0)' : 'var(--mid)' }}>
      <rect x="1" y="2" width="10" height="9" fill="currentColor"/>
      <rect x="2" y="3" width="8" height="7" fill="var(--g4)"/>
      <rect x="0" y="2" width="12" height="3" fill="currentColor"/>
      <rect x="3" y="1" width="2" height="3" fill="currentColor"/>
      <rect x="7" y="1" width="2" height="3" fill="currentColor"/>
      <rect x="3" y="7" width="2" height="2" fill="currentColor"/>
      <rect x="7" y="7" width="2" height="2" fill="currentColor"/>
    </svg>
  )
}

export const CHAR_MAP = {
  Saver: CharSaver,
  Spender: CharSpender,
  Investor: CharInvestor,
  Hustler: CharHustler,
}

export const CAT_ICONS = {
  Food: IcoFood,
  Transport: IcoRide,
  Shopping: IcoShop,
  Bills: IcoBills,
  Entertainment: IcoFun,
  Health: IcoHealth,
  Savings: IcoSave,
  Other: IcoOther,
}
