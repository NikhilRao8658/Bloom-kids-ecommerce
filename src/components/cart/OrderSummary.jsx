import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Tag, X, Truck } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { formatPrice, cn } from '../../utils/format'
import Button from '../common/Button'

export function CouponForm() {
  const { applyCoupon, removeCoupon, totals } = useCart()
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState(null)

  const submit = () => {
    const res = applyCoupon(code)
    setMsg(res)
    if (res.ok) setCode('')
  }

  if (totals.coupon) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center justify-between rounded-2xl border border-dashed border-sage-deep bg-sage/30 px-4 py-3">
        <p className="flex items-center gap-2 text-sm"><Tag className="h-4 w-4 text-sage-deep" /><strong>{totals.coupon.code}</strong> <span className="text-ink-soft">applied</span></p>
        <button onClick={() => { removeCoupon(); setMsg(null) }} aria-label="Remove coupon" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/70"><X className="h-4 w-4" /></button>
      </motion.div>
    )
  }

  return (
    <div>
      <label htmlFor="coupon" className="label-lb">Have a coupon?</label>
      <div className="flex gap-2">
        <input id="coupon" value={code} onChange={(e) => { setCode(e.target.value.toUpperCase()); setMsg(null) }} placeholder="Try WELCOME20" className={cn('input-lb uppercase', msg && !msg.ok && 'input-error')} aria-describedby="coupon-msg" onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); submit() } }} />
        <Button type="button" onClick={submit} variant="outline" className="shrink-0">Apply</Button>
      </div>
      <AnimatePresence>
        {msg && !msg.ok && (
          <motion.p id="coupon-msg" role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-2 text-xs font-medium text-rose-600">{msg.message}</motion.p>
        )}
      </AnimatePresence>
      <p className="mt-2 text-[11px] text-muted">Demo codes: WELCOME20 · BLOOM10 (₹1,500+) · FLAT300 (₹2,500+)</p>
    </div>
  )
}

export default function OrderSummary({ shippingOverride, children, showCoupon = false }) {
  const { totals } = useCart()
  const shipping = shippingOverride ?? totals.shipping
  const total = totals.subtotal - totals.couponDiscount + shipping
  return (
    <div className="card-lb p-6 sm:p-7">
      <h2 className="text-2xl">Order Summary</h2>
      {showCoupon && <div className="mt-5"><CouponForm /></div>}
      <dl className="mt-6 space-y-3 text-sm">
        <div className="flex justify-between"><dt className="text-ink-soft">Bag total (MRP)</dt><dd>{formatPrice(totals.mrp)}</dd></div>
        <div className="flex justify-between"><dt className="text-ink-soft">Product discount</dt><dd className="text-sage-deep">-{formatPrice(totals.savings)}</dd></div>
        <div className="flex justify-between"><dt className="text-ink-soft">Subtotal</dt><dd className="font-medium">{formatPrice(totals.subtotal)}</dd></div>
        {totals.couponDiscount > 0 && (
          <div className="flex justify-between"><dt className="text-ink-soft">Coupon ({totals.coupon.code})</dt><dd className="text-sage-deep">-{formatPrice(totals.couponDiscount)}</dd></div>
        )}
        {/* Shipping row hidden */}
        <div className="hidden justify-between"><dt className="text-ink-soft">Shipping</dt><dd>{shipping === 0 ? <span className="font-semibold text-sage-deep">FREE</span> : formatPrice(shipping)}</dd></div>
      </dl>
      {totals.freeShippingGap > 0 && shippingOverride == null && (
        <p className="mt-4 flex items-center gap-2 rounded-2xl bg-blush/60 px-4 py-3 text-xs"><Truck className="h-4 w-4 shrink-0" /> Add {formatPrice(totals.freeShippingGap)} more for free shipping</p>
      )}
      <div className="mt-6 flex items-baseline justify-between border-t border-line pt-5">
        <span className="font-semibold">Total</span>
        <span className="font-display text-3xl">{formatPrice(total)}</span>
      </div>
      {totals.savings + totals.couponDiscount > 0 && (
        <p className="mt-2 text-right text-xs font-semibold text-sage-deep">You save {formatPrice(totals.savings + totals.couponDiscount)} on this order 🎉</p>
      )}
      {children}
    </div>
  )
}
