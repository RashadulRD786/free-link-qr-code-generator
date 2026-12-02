import { useCallback, useRef, useState } from 'react'

export interface ToastMsg { id: number; text: string; kind: 'ok' | 'error' }

export function useToast() {
  const [toasts, setToasts] = useState<ToastMsg[]>([])
  const idRef = useRef(0)
  const push = useCallback((text: string, kind: 'ok' | 'error' = 'ok') => {
    const id = ++idRef.current
    setToasts((t) => [...t.slice(-2), { id, text, kind }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200)
  }, [])
  return { toasts, push }
}
