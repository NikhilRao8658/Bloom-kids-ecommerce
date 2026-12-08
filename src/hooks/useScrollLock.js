import { useEffect } from 'react'
import { getLenis } from '../utils/lenis'

let locks = 0

export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return
    locks += 1
    const lenis = getLenis()
    lenis?.stop()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      locks -= 1
      if (locks === 0) {
        document.body.style.overflow = prev
        getLenis()?.start()
      }
    }
  }, [active])
}
