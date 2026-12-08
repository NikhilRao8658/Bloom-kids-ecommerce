import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'

export function useRecentlyViewed() {
  const [ids, setIds] = useLocalStorage('lb_recent', [])
  const track = useCallback((id) => {
    setIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 10))
  }, [setIds])
  return { ids, track }
}
