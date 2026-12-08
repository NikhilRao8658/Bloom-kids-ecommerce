import { createContext, useContext, useMemo, useState } from 'react'

const UIContext = createContext(null)

export function UIProvider({ children }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [quickAddProduct, setQuickAddProduct] = useState(null)
  const value = useMemo(() => ({ searchOpen, setSearchOpen, quickAddProduct, setQuickAddProduct }), [searchOpen, quickAddProduct])
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export const useUI = () => useContext(UIContext)
