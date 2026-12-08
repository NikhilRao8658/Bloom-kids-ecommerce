import { createContext, useCallback, useContext, useMemo } from 'react'
import toast from 'react-hot-toast'
import { useLocalStorage } from '../hooks/useLocalStorage'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [ids, setIds] = useLocalStorage('lb_wishlist', [])

  const has = useCallback((id) => ids.includes(id), [ids])

  const toggle = useCallback((product) => {
    if (ids.includes(product.id)) {
      setIds((prev) => prev.filter((x) => x !== product.id))
      toast('Removed from wishlist', { icon: '🤍' })
    } else {
      setIds((prev) => [product.id, ...prev])
      toast('Saved to wishlist', { icon: '💗' })
    }
  }, [ids, setIds])

  const remove = useCallback((id) => setIds((prev) => prev.filter((x) => x !== id)), [setIds])

  const value = useMemo(() => ({ ids, has, toggle, remove, count: ids.length }), [ids, has, toggle, remove])
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export const useWishlist = () => useContext(WishlistContext)
