import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'

type Variant = 'info' | 'success' | 'error'
type Notice = { id: string; text: string; variant: Variant; leaving?: boolean }
type Ctx = {
  info: (text: string, ms?: number) => void
  success: (text: string, ms?: number) => void
  error: (text: string, ms?: number) => void
}

const ToastCtx = createContext<Ctx | null>(null)

const ToastContainer: React.FC<{ items: Notice[]; onClose: (id: string) => void }> = ({ items, onClose }) => {
  return (
    <div className="toast-container" role="region" aria-live="polite" aria-label="Notifications">
      {items.map(n => (
        <div
          key={n.id}
          className={`toast ${n.variant === 'info' ? 'toast--info' : ''} ${n.leaving ? 'toast--leaving' : ''}`}
          onAnimationEnd={() => n.leaving && onClose(n.id)}
        >
          <span className="toast__icon">
            {n.variant === 'info' ? 'ℹ️' : n.variant === 'success' ? '✅' : '⚠️'}
          </span>
          <span className="toast__text">{n.text}</span>
        </div>
      ))}
    </div>
  )
}

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<Notice[]>([])
  const timers = useRef<Record<string, number>>({})

  const spawn = useCallback((variant: Variant, text: string, ms = 2200) => {
    const id = crypto.randomUUID()
    setItems(prev => [...prev, { id, text, variant }])

   
    const t = window.setTimeout(() => {
      setItems(prev => prev.map(n => (n.id === id ? { ...n, leaving: true } : n)))
      timers.current[id] = window.setTimeout(() => {
        setItems(prev => prev.filter(n => n.id !== id))
        delete timers.current[id]
      }, 180) as unknown as number
    }, ms) as unknown as number

    timers.current[id] = t
  }, [])

  const onClose = useCallback((id: string) => {
   
    setItems(prev => prev.filter(n => n.id !== id))
    if (timers.current[id]) {
      window.clearTimeout(timers.current[id])
      delete timers.current[id]
    }
  }, [])

  const api = useMemo<Ctx>(() => ({
    info: (text, ms) => spawn('info', text, ms),
    success: (text, ms) => spawn('success', text, ms),
    error: (text, ms) => spawn('error', text, ms),
  }), [spawn])

  return (
    <ToastCtx.Provider value={api}>
      {children}
      <ToastContainer items={items} onClose={onClose} />
    </ToastCtx.Provider>
  )
}

export const useNotify = (): Ctx => {
  const ctx = useContext(ToastCtx)
  if (!ctx) throw new Error('useNotify must be used within NotificationProvider')
  return ctx
}
