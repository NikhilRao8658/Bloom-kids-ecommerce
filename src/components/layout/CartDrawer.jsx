import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
// eslint-disable-next-line no-unused-vars
import { X, ShoppingBag, Truck, Trash2 } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useScrollLock } from '../../hooks/useScrollLock'
import { useEscape } from '../../hooks/useEscape'
import QuantitySelector from '../common/QuantitySelector'
import Button from '../common/Button'
import { formatPrice } from '../../utils/format'

export default function CartDrawer() {
  const { items, isOpen, closeCart, totals, updateQty, removeItem } = useCart()
  const navigate = useNavigate()
  useScrollLock(isOpen)
  useEscape(isOpen, closeCart)
  // eslint-disable-next-line no-unused-vars
  const progress = Math.min(100, ((totals.subtotal - totals.couponDiscount) / (totals.subtotal - totals.couponDiscount + totals.freeShippingGap || 1)) * 100)

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[78]">
          <motion.div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeCart} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-cream shadow-lift"
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="text-2xl">Your Bag <span className="font-sans text-base text-muted">({totals.count})</span></h2>
              <button onClick={closeCart} aria-label="Close bag" className="grid h-10 w-10 place-items-center rounded-full transition duration-300 hover:rotate-90 hover:bg-ink/5"><X className="h-5 w-5" /></button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="mb-6 grid h-24 w-24 place-items-center rounded-full bg-blush"><ShoppingBag className="h-10 w-10" strokeWidth={1.3} /></div>
                <h3 className="text-2xl">Your bag is feeling light</h3>
                <p className="mt-2 text-sm text-ink-soft">Fill it with something adorable — new arrivals are waiting.</p>
                <Button className="mt-6" onClick={() => { closeCart(); navigate('/shop') }}>Start Shopping</Button>
              </div>
            ) : (
              <>
                {/* Free-shipping progress hidden
                <div className="border-b border-line px-6 py-4">
                  <p className="flex items-center gap-2 text-xs font-medium text-ink-soft">
                    <Truck className="h-4 w-4 text-sage-deep" />
                    {totals.freeShippingGap > 0 ? <>You’re <strong className="text-ink">{formatPrice(totals.freeShippingGap)}</strong> away from free shipping</> : <strong className="text-ink">Yay! You’ve unlocked free shipping 🎉</strong>}
                  </p>
                  <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-line">
                    <motion.div className="h-full rounded-full bg-sage-deep" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
                  </div>
                </div>
                */}
                <ul data-lenis-prevent className="thin-scrollbar flex-1 divide-y divide-line overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {items.map((it) => (
                      <motion.li key={it.key} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60, height: 0 }} transition={{ duration: 0.35 }} className="flex gap-4 py-5">
                        <Link to={`/product/${it.slug}`} onClick={closeCart} className="shrink-0">
                          <img src={it.image} alt={it.name} className="h-28 w-[88px] rounded-2xl object-cover" />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex justify-between gap-2">
                            <Link to={`/product/${it.slug}`} onClick={closeCart} className="text-sm font-medium leading-snug hover:underline">{it.name}</Link>
                            <button onClick={() => removeItem(it.key)} aria-label={`Remove ${it.name}`} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition hover:bg-blush hover:text-ink"><Trash2 className="h-4 w-4" /></button>
                          </div>
                          <p className="mt-1 text-xs text-muted">{it.color} · {it.size}</p>
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <QuantitySelector size="sm" value={it.qty} max={it.maxStock} onChange={(q) => updateQty(it.key, q)} />
                            <span className="text-sm font-semibold">{formatPrice(it.price * it.qty)}</span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="border-t border-line bg-white/70 px-6 py-5">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between"><span className="text-ink-soft">Subtotal</span><span className="font-semibold">{formatPrice(totals.subtotal)}</span></div>
                    {totals.couponDiscount > 0 && <div className="flex justify-between text-sage-deep"><span>Coupon ({totals.coupon.code})</span><span>-{formatPrice(totals.couponDiscount)}</span></div>}
                    {/* <div className="flex justify-between"><span className="text-ink-soft">Shipping</span><span>{totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping)}</span></div> */}
                  </div>
                  <div className="mt-3 flex justify-between border-t border-line pt-3 text-base font-semibold"><span>Total</span><span>{formatPrice(totals.total)}</span></div>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <Button variant="outline" onClick={() => { closeCart(); navigate('/cart') }}>View Bag</Button>
                    <Button onClick={() => { closeCart(); navigate('/checkout') }}>Checkout</Button>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
