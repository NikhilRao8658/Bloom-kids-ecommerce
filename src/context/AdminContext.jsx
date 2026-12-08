import { createContext, useCallback, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { products as catalogue } from '../data/products'
import { categories as baseCategories } from '../data/categories'
import { mockBanners, mockCoupons, mockCustomers, mockOrders, mockReviews } from '../data/adminData'
import { useAuth } from './AuthContext'

// DEMO ONLY: admin changes live in this browser's localStorage. Nothing is
// sent to or synced with a server, and the storefront catalogue is unaffected.
const AdminContext = createContext(null)

const toAdminProduct = (p) => ({
  id: p.id,
  name: p.name,
  category: p.category,
  price: p.price,
  discountPrice: p.discountPrice,
  stock: p.stock,
  image: p.images[0],
  sku: `LB${String(p.id).padStart(3, '0')}`,
  sold: p.sold,
  status: p.stock > 0 ? 'Active' : 'Out of stock',
})

const initialCategories = baseCategories.map((c, i) => ({ id: c.id, name: c.name, description: c.blurb, image: c.image, products: catalogue.filter((p) => p.category === c.id).length, visible: true, order: i + 1 }))

export function AdminProvider({ children }) {
  const { orders: userOrders } = useAuth()
  const [products, setProducts] = useLocalStorage('lb_admin_products', catalogue.map(toAdminProduct))
  const [categories, setCategories] = useLocalStorage('lb_admin_categories', initialCategories)
  const [orderStatus, setOrderStatus] = useLocalStorage('lb_admin_order_status', {})
  const [coupons, setCoupons] = useLocalStorage('lb_admin_coupons', mockCoupons)
  const [banners, setBanners] = useLocalStorage('lb_admin_banners', mockBanners)
  const [reviews, setReviews] = useLocalStorage('lb_admin_reviews', mockReviews)

  const orders = useMemo(() => {
    const fromStore = userOrders.map((o) => ({
      id: o.id,
      customer: o.address.name,
      email: o.contact.email,
      city: o.address.city,
      date: o.date,
      items: o.items.map((i) => ({ name: i.name, image: i.image, qty: i.qty, price: i.price, size: i.size, color: i.color })),
      total: o.totals.total,
      payment: o.payment === 'cod' ? 'Cash on Delivery' : 'Online (demo)',
      status: 'Pending',
      isStorefront: true,
    }))
    return [...fromStore, ...mockOrders].map((o) => ({ ...o, status: orderStatus[o.id] ?? o.status }))
  }, [userOrders, orderStatus])

  const saveProduct = useCallback((p) => {
    setProducts((prev) => {
      const status = Number(p.stock) > 0 ? 'Active' : 'Out of stock'
      if (p.id) return prev.map((x) => (x.id === p.id ? { ...x, ...p, status } : x))
      const id = Math.max(0, ...prev.map((x) => x.id)) + 1
      return [{ ...p, id, sku: `LB${String(id).padStart(3, '0')}`, sold: 0, status }, ...prev]
    })
  }, [setProducts])

  const deleteProduct = useCallback((id) => setProducts((prev) => prev.filter((p) => p.id !== id)), [setProducts])
  const updateStock = useCallback((id, stock) => setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, stock), status: stock > 0 ? 'Active' : 'Out of stock' } : p))), [setProducts])
  const setStatus = useCallback((id, status) => setOrderStatus((prev) => ({ ...prev, [id]: status })), [setOrderStatus])

  const addCategory = useCallback((c) => setCategories((prev) => [...prev, { ...c, id: c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString(36), products: 0, visible: true, order: prev.length + 1 }]), [setCategories])
  const toggleCategory = useCallback((id) => setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, visible: !c.visible } : c))), [setCategories])
  const deleteCategory = useCallback((id) => setCategories((prev) => prev.filter((c) => c.id !== id)), [setCategories])

  const resetDemo = useCallback(() => {
    setProducts(catalogue.map(toAdminProduct))
    setCategories(initialCategories)
    setOrderStatus({})
    setCoupons(mockCoupons)
    setBanners(mockBanners)
    setReviews(mockReviews)
  }, [setProducts, setCategories, setOrderStatus, setCoupons, setBanners, setReviews])

  const value = useMemo(() => ({
    products, saveProduct, deleteProduct, updateStock,
    categories, addCategory, toggleCategory, deleteCategory,
    orders, setStatus,
    customers: mockCustomers,
    coupons, setCoupons, banners, setBanners, reviews, setReviews,
    resetDemo,
  }), [products, saveProduct, deleteProduct, updateStock, categories, addCategory, toggleCategory, deleteCategory, orders, setStatus, coupons, setCoupons, banners, setBanners, reviews, setReviews, resetDemo])

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}

export const useAdmin = () => useContext(AdminContext)
