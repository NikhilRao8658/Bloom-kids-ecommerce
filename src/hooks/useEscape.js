import { useEffect } from 'react'

export function useEscape(active, onEscape) {
  useEffect(() => {
    if (!active) return
    const h = (e) => e.key === 'Escape' && onEscape()
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [active, onEscape])
}
