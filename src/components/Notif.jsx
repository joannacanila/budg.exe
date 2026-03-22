import { useState, useCallback, useEffect, useRef } from 'react'

let _push = null
export function pushNotif(msg, type = 'ok') {
  if (_push) _push(msg, type)
}

export function NotifStack() {
  const [notifs, setNotifs] = useState([])
  const id = useRef(0)

  useEffect(() => {
    _push = (msg, type) => {
      const nid = ++id.current
      setNotifs(prev => [...prev, { id: nid, msg, type }])
      setTimeout(() => setNotifs(prev => prev.filter(n => n.id !== nid)), 3500)
    }
    return () => { _push = null }
  }, [])

  return (
    <div className="nstack">
      {notifs.map(n => (
        <div key={n.id} className={`ntf${n.type === 'w' ? ' w' : n.type === 'd' ? ' d' : ''}`}>
          {n.msg}
        </div>
      ))}
    </div>
  )
}
