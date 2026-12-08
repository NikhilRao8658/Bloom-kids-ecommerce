import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { getProductById, getVariantStock } from '../data/products'
import { COUPONS, FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING } from '../data/coupons'
import { formatPrice } from '../utils/format'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('lb_cart', [])
  const [couponCode, setCouponCode] = useLocalStorage('lb_coupon', null)
  const [isOpen, setIsOpen] = useState(false)

  const addItem = useCallback((product, { color, size, qty = 1 }, { silent = false, openDrawer = true } = {}) => {
    if (!color || !size) {
      toast.error('Please select a colour and size first')
      return false
    }
    const maxStock = getVariantStock(product, color, size)
    if (maxStock <= 0) {
      toast.error('Sorry, that size is out of stock')
      return false
    }
    const key = `${product.id}-${color}-${size}`
    const existing = items.find((i) => i.key === key)
    if (existing && existing.qty >= maxStock) {
      toast(`Only ${maxStock} in stock — they’re all in your bag already`, { icon: "🧺" })
      return false
    }
    setItems((prev) => {
      const current = prev.find((i) => i.key === key)
      if (current) {
        return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, maxStock), maxStock } : i))
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.images[0],
          price: product.discountPrice,
          originalPrice: product.price,
          color,
          size,
          qty: Math.min(qty, maxStock),
          maxStock,
        },
      ]
    })
    if (!silent) toast.success(`${product.name.split(' ').slice(0, 3).join(' ')} added to bag`)
    if (openDrawer) setIsOpen(true)
    return true
  }, [items, setItems])

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((i) => i.key !== key))
  }, [setItems])

  const updateQty = useCallback((key, qty) => {
    setItems((prev) =>
      prev.map((i) => {
        if (i.key !== key) return i
        const product = getProductById(i.productId)
        const max = product ? getVariantStock(product, i.color, i.size) : i.maxStock
        if (qty > max) toast(`Only ${max} available in this size`, { icon: 'ℹ️', id: 'max-' + key })
        return { ...i, qty: Math.max(1, Math.min(qty, max)), maxStock: max }
      }),
    )
  }, [setItems])

  const clearCart = useCallback(() => {
    setItems([])
    setCouponCode(null)
  }, [setItems, setCouponCode])

  const totals = useMemo(() => {
    const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0)
    const mrp = items.reduce((a, i) => a + i.originalPrice * i.qty, 0)
    const count = items.reduce((a, i) => a + i.qty, 0)
    // Coupons & shipping charges are disabled — set to true to bring them back
    const ENABLE_COUPONS_AND_SHIPPING = false
    const coupon = ENABLE_COUPONS_AND_SHIPPING && couponCode ? COUPONS[couponCode] : null
    let couponDiscount = 0
    if (coupon && subtotal >= coupon.minOrder) {
      couponDiscount = coupon.type === 'percent' ? Math.round((subtotal * coupon.value) / 100) : coupon.value
    }
    const afterDiscount = Math.max(0, subtotal - couponDiscount)
    const shipping = !ENABLE_COUPONS_AND_SHIPPING || items.length === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING
    return {
      subtotal,
      mrp,
      savings: mrp - subtotal,
      count,
      coupon: coupon && subtotal >= coupon.minOrder ? coupon : null,
      couponDiscount,
      shipping,
      total: afterDiscount + shipping,
      freeShippingGap: ENABLE_COUPONS_AND_SHIPPING ? Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount) : 0,
    }
  }, [items, couponCode])

  const applyCoupon = useCallback((raw) => {
    const code = String(raw || '').trim().toUpperCase()
    const coupon = COUPONS[code]
    if (!code) return { ok: false, message: 'Enter a coupon code' }
    if (!coupon) return { ok: false, message: 'That code isn’t valid. Try WELCOME20' }
    if (totals.subtotal < coupon.minOrder) {
      return { ok: false, message: `Add ${formatPrice(coupon.minOrder - totals.subtotal)} more to use ${code}` }
    }
    setCouponCode(code)
    return { ok: true, message: `${code} applied — ${coupon.label}` }
  }, [setCouponCode, totals.subtotal])

  const removeCoupon = useCallback(() => setCouponCode(null), [setCouponCode])

  const value = useMemo(() => ({
    items, addItem, removeItem, updateQty, clearCart, totals, applyCoupon, removeCoupon,
    isOpen, openCart: () => setIsOpen(true), closeCart: () => setIsOpen(false),
  }), [items, addItem, removeItem, updateQty, clearCart, totals, applyCoupon, removeCoupon, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
