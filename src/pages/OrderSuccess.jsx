import { useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { MapPin, Package, Truck, CreditCard, ShoppingBag } from 'lucide-react'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import DemoNotice from '../components/common/DemoNotice'
import { useAuth } from '../context/AuthContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatDate, formatPrice } from '../utils/format'

const CONFETTI = ['#F8DDE3', '#F5B99C', '#B8D8C0', '#E8936E', '#7FB08C', '#EFC1CC']

function SuccessBurst() {
  const reduce = useReducedMotion()
  return (
    <div className="relative mx-auto grid h-36 w-36 place-items-center">
      {!reduce && Array.from({ length: 18 }, (_, i) => {
        const angle = (i / 18) * Math.PI * 2
        const dist = 90 + (i % 3) * 22
        return (
          <motion.span
            key={i}
            className="absolute h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: CONFETTI[i % CONFETTI.length], borderRadius: i % 2 ? '999px' : '3px' }}
            initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
            animate={{ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, opacity: [0, 1, 0], scale: [0, 1.2, 0.6], rotate: 180 }}
            transition={{ duration: 1.4, delay: 0.55, ease: 'easeOut' }}
          />
        )
      })}
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 16 }} className="absolute inset-0 rounded-full bg-sage/60" />
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.12 }} className="absolute inset-4 rounded-full bg-sage-deep" />
      <svg viewBox="0 0 52 52" className="relative h-14 w-14" aria-hidden>
        <motion.path d="M14 27 l8 8 l17 -18" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }} />
      </svg>
    </div>
  )
}

export default function OrderSuccess() {
  useDocumentTitle('Order Confirmed')
  const { orderId } = useParams()
  const { orders, user } = useAuth()
  const order = orders.find((o) => o.id === orderId)

  if (!order) {
    return <div className="container-lb"><EmptyState icon={Package} title="Order not found" text="We couldn’t find this demo order in this browser." action={{ to: '/shop', label: 'Continue Shopping' }} /></div>
  }

  const a = order.address
  return (
    <div className="container-lb max-w-4xl pt-12 lg:pt-16">
      <div className="text-center">
        <SuccessBurst />
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="eyebrow mt-8">Order Confirmed</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.7 }} className="mt-3 text-4xl font-medium sm:text-6xl">Thank you, {a.name.split(' ')[0]}!</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mx-auto mt-4 max-w-lg text-ink-soft">
          Your little treasures are being lovingly packed. A confirmation would be sent to <strong className="text-ink">{order.contact.email}</strong>.
        </motion.p>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1 }} className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-full bg-white px-6 py-3 text-sm shadow-soft">
          <span>Order <strong className="tracking-wider">#{order.id}</strong></span>
          <span className="text-ink-soft">Placed {formatDate(order.date)}</span>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 0.7 }} className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="card-lb p-6">
          <MapPin className="h-5 w-5 text-peach-deep" />
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Delivering to</p>
          <p className="mt-2 text-sm leading-relaxed"><strong>{a.name}</strong><br />{a.line1}{a.line2 && <>, {a.line2}</>}<br />{a.city}, {a.state} {a.pincode}<br />{order.contact.phone}</p>
        </div>
        <div className="card-lb p-6">
          <Truck className="h-5 w-5 text-peach-deep" />
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Estimated delivery</p>
          <p className="mt-2 font-display text-2xl">{formatDate(order.eta, { weekday: 'short', day: 'numeric', month: 'short' })}</p>
          <p className="text-sm text-ink-soft">{order.shippingMethod === 'express' ? 'Express' : 'Standard'} shipping</p>
        </div>
        <div className="card-lb p-6">
          <CreditCard className="h-5 w-5 text-peach-deep" />
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">Payment</p>
          <p className="mt-2 font-display text-2xl">{order.payment === 'cod' ? 'Cash on Delivery' : 'Paid Online'}</p>
          <p className="text-sm text-ink-soft">{order.payment === 'cod' ? `Pay ${formatPrice(order.totals.total)} on delivery` : 'Simulated demo payment'}</p>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.7 }} className="card-lb mt-6 p-6 sm:p-8">
        <h2 className="text-2xl">Order Summary</h2>
        <ul className="mt-6 divide-y divide-line">
          {order.items.map((it) => (
            <li key={it.key} className="flex items-center gap-4 py-4">
              <img src={it.image} alt="" className="h-20 w-16 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="text-sm font-medium">{it.name}</p>
                <p className="text-xs text-muted">{it.color} · {it.size} · Qty {it.qty}</p>
              </div>
              <p className="text-sm font-semibold">{formatPrice(it.price * it.qty)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between"><dt className="text-ink-soft">Subtotal</dt><dd>{formatPrice(order.totals.subtotal)}</dd></div>
          {order.totals.couponDiscount > 0 && <div className="flex justify-between"><dt className="text-ink-soft">Coupon ({order.totals.coupon})</dt><dd className="text-sage-deep">-{formatPrice(order.totals.couponDiscount)}</dd></div>}
          <div className="flex justify-between"><dt className="text-ink-soft">Shipping</dt><dd>{order.totals.shipping === 0 ? 'FREE' : formatPrice(order.totals.shipping)}</dd></div>
          <div className="flex justify-between border-t border-line pt-3 text-base font-semibold"><dt>Total</dt><dd>{formatPrice(order.totals.total)}</dd></div>
        </dl>
      </motion.div>

      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <Button to="/shop" size="lg"><ShoppingBag className="h-4 w-4" /> Continue Shopping</Button>
        <Button to={user ? '/account?tab=orders' : '/login'} state={user ? undefined : { from: '/account?tab=orders' }} size="lg" variant="outline"><Package className="h-4 w-4" /> My Orders</Button>
      </div>
      <DemoNotice className="mx-auto mt-8 max-w-xl">This is a demo order stored only in your browser. Nothing will be shipped and no payment has been taken.</DemoNotice>
    </div>
  )
}
