import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

// DEMO ONLY: mock authentication. Nothing here is secure — accounts are kept
// in this browser's localStorage and passwords are never stored.
const AuthContext = createContext(null)

const DEMO_USER = { name: 'Demo Parent', email: 'demo@littlebloom.shop', phone: '9876543210' }

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('lb_user', null)
  const [accounts, setAccounts] = useLocalStorage('lb_accounts', [])
  const [orders, setOrders] = useLocalStorage('lb_orders', [])
  const [addresses, setAddresses] = useLocalStorage('lb_addresses', [
    { id: 'addr-1', label: 'Home', name: 'Demo Parent', line1: '12, Blossom Residency, 4th Cross', line2: 'Indiranagar', city: 'Bengaluru', state: 'Karnataka', pincode: '560038', phone: '9876543210', isDefault: true },
  ])

  const login = useCallback(async (email) => {
    await new Promise((r) => setTimeout(r, 700))
    const found = accounts.find((a) => a.email.toLowerCase() === email.toLowerCase())
    const next = found ?? { ...DEMO_USER, email, name: email.toLowerCase() === DEMO_USER.email ? DEMO_USER.name : email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) }
    setUser({ ...next, joined: next.joined ?? new Date().toISOString() })
    return next
  }, [accounts, setUser])

  const register = useCallback(async ({ name, email, phone }) => {
    await new Promise((r) => setTimeout(r, 800))
    if (accounts.some((a) => a.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists in this browser')
    }
    const account = { name, email, phone, joined: new Date().toISOString() }
    setAccounts((prev) => [...prev, account])
    setUser(account)
    return account
  }, [accounts, setAccounts, setUser])

  const logout = useCallback(() => setUser(null), [setUser])

  const updateProfile = useCallback((patch) => setUser((u) => ({ ...u, ...patch })), [setUser])

  const addOrder = useCallback((order) => setOrders((prev) => [order, ...prev]), [setOrders])

  const saveAddress = useCallback((addr) => {
    setAddresses((prev) => {
      const exists = prev.find((a) => a.id === addr.id)
      let next = exists ? prev.map((a) => (a.id === addr.id ? addr : a)) : [...prev, { ...addr, id: `addr-${Date.now()}` }]
      if (addr.isDefault) next = next.map((a) => ({ ...a, isDefault: a.id === addr.id || (!exists && a === next[next.length - 1]) }))
      return next
    })
  }, [setAddresses])

  const removeAddress = useCallback((id) => setAddresses((prev) => prev.filter((a) => a.id !== id)), [setAddresses])

  const value = useMemo(() => ({
    user, login, register, logout, updateProfile, orders, addOrder, addresses, saveAddress, removeAddress,
  }), [user, login, register, logout, updateProfile, orders, addOrder, addresses, saveAddress, removeAddress])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
