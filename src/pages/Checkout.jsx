import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import toast from 'react-hot-toast'
// eslint-disable-next-line no-unused-vars
import { Lock, Truck, Zap, Banknote, Smartphone, ShoppingBag, MapPin, Check } from 'lucide-react'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import FormField from '../components/common/FormField'
import DemoNotice from '../components/common/DemoNotice'
import EmptyState from '../components/common/EmptyState'
import OrderSummary from '../components/cart/OrderSummary'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { INDIAN_STATES } from '../data/indianStates'
import { EXPRESS_SHIPPING } from '../data/coupons'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatPrice, generateOrderNumber, isValidEmail, isValidPhone, isValidPincode, cn } from '../utils/format'

function Step({ n, title, children, delay = 0 }) {
  return (
    <motion.section initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }} className="card-lb p-6 sm:p-8">
      <h2 className="flex items-center gap-3 text-2xl">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-blush font-sans text-sm font-bold">{n}</span>
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </motion.section>
  )
}

function OptionCard({ checked, onChange, name, value, icon: Icon, title, text, right }) {
  return (
    <label className={cn('flex cursor-pointer items-center gap-4 rounded-2xl border-2 p-4 transition-all', checked ? 'border-ink bg-cream' : 'border-line hover:border-ink/30')}>
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span className={cn('grid h-5 w-5 shrink-0 place-items-center rounded-full border-2', checked ? 'border-ink bg-ink' : 'border-ink/30')}>
        {checked && <span className="h-2 w-2 rounded-full bg-white" />}
      </span>
      <Icon className="h-5 w-5 shrink-0 text-ink-soft" />
      <span className="flex-1">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="block text-xs text-muted">{text}</span>
      </span>
      {right && <span className="text-sm font-semibold">{right}</span>}
    </label>
  )
}

export default function Checkout() {
  useDocumentTitle('Checkout')
  const navigate = useNavigate()
  const { items, totals, clearCart } = useCart()
  const { user, addresses, addOrder } = useAuth()
  const defaultAddr = user ? addresses.find((a) => a.isDefault) ?? addresses[0] : null

  const [form, setForm] = useState({
    email: user?.email ?? '',
    phone: defaultAddr?.phone ?? user?.phone ?? '',
    name: defaultAddr?.name ?? user?.name ?? '',
    line1: defaultAddr?.line1 ?? '',
    line2: defaultAddr?.line2 ?? '',
    city: defaultAddr?.city ?? '',
    state: defaultAddr?.state ?? '',
    pincode: defaultAddr?.pincode ?? '',
  })
  // eslint-disable-next-line no-unused-vars
  const [shippingMethod, setShippingMethod] = useState('standard')
  const [payment, setPayment] = useState('cod')
  const [errors, setErrors] = useState({})
  const [placing, setPlacing] = useState(false)

  if (items.length === 0 && !placing) {
    return <div className="container-lb"><EmptyState icon={ShoppingBag} title="Nothing to check out yet" text="Your bag is empty. Add a few favourites and come back here." action={{ to: '/shop', label: 'Go Shopping' }} /></div>
  }

  const shipping = shippingMethod === 'express' ? EXPRESS_SHIPPING : totals.shipping
  const total = totals.subtotal - totals.couponDiscount + shipping

  const set = (k) => (e) => {
    const v = ['phone', 'pincode'].includes(k) ? e.target.value.replace(/\D/g, '') : e.target.value
    setForm((f) => ({ ...f, [k]: v }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const applySaved = (a) => {
    setForm((f) => ({ ...f, name: a.name, phone: a.phone, line1: a.line1, line2: a.line2, city: a.city, state: a.state, pincode: a.pincode }))
    setErrors({})
  }

  const validate = () => {
    const er = {}
    if (!isValidEmail(form.email)) er.email = 'Enter a valid email address'
    if (!isValidPhone(form.phone)) er.phone = 'Enter a valid 10-digit mobile number'
    if (form.name.trim().length < 2) er.name = 'Enter the recipient’s full name'
    if (form.line1.trim().length < 5) er.line1 = 'Enter house number and street'
    if (form.city.trim().length < 2) er.city = 'Enter your city'
    if (!form.state) er.state = 'Select your state'
    if (!isValidPincode(form.pincode)) er.pincode = 'Enter a valid 6-digit pincode'
    return er
  }

  const placeOrder = async (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) {
      toast.error('Please check the highlighted fields')
      const first = document.getElementById(Object.keys(er)[0])
      first?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      first?.focus({ preventScroll: true })
      return
    }
    setPlacing(true)
    await new Promise((r) => setTimeout(r, 1400))
    const id = generateOrderNumber()
    const eta = new Date()
    eta.setDate(eta.getDate() + (shippingMethod === 'express' ? 2 : 5))
    addOrder({
      id,
      date: new Date().toISOString(),
      eta: eta.toISOString(),
      items: items.map(({ key, productId, slug, name, image, price, originalPrice, color, size, qty }) => ({ key, productId, slug, name, image, price, originalPrice, color, size, qty })),
      contact: { email: form.email, phone: form.phone },
      address: { name: form.name, line1: form.line1, line2: form.line2, city: form.city, state: form.state, pincode: form.pincode },
      shippingMethod,
      payment,
      totals: { subtotal: totals.subtotal, mrp: totals.mrp, couponDiscount: totals.couponDiscount, coupon: totals.coupon?.code ?? null, shipping, total },
      status: 'Confirmed',
    })
    clearCart()
    navigate(`/order-success/${id}`, { replace: true })
  }

  return (
    <div className="container-lb pt-8 lg:pt-12">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Bag', to: '/cart' }, { label: 'Checkout' }]} />
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-4xl font-medium sm:text-5xl">Checkout</h1>
        <p className="flex items-center gap-2 text-sm text-ink-soft"><Lock className="h-4 w-4" /> Demo checkout · no real payment</p>
      </div>
      {!user && (
        <p className="mt-4 text-sm text-ink-soft">Have an account? <Link to="/login" state={{ from: '/checkout' }} className="font-semibold text-ink underline underline-offset-4">Sign in</Link> for faster checkout.</p>
      )}

      <form onSubmit={placeOrder} noValidate className="mt-10 grid gap-8 lg:grid-cols-[1fr_420px] lg:gap-12">
        <div className="space-y-6">
          <Step n={1} title="Contact Information">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="email" label="Email" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} placeholder="you@example.com" />
              <FormField id="phone" label="Mobile number" type="tel" inputMode="numeric" maxLength={10} autoComplete="tel" value={form.phone} onChange={set('phone')} error={errors.phone} placeholder="10-digit mobile" hint="For delivery updates" />
            </div>
          </Step>

          <Step n={2} title="Delivery Address" delay={0.05}>
            {user && addresses.length > 0 && (
              <div className="mb-6 flex flex-wrap gap-3">
                {addresses.map((a) => {
                  const active = form.line1 === a.line1 && form.pincode === a.pincode
                  return (
                    <button type="button" key={a.id} onClick={() => applySaved(a)} className={cn('flex items-start gap-3 rounded-2xl border-2 p-4 text-left text-xs transition', active ? 'border-ink bg-cream' : 'border-line hover:border-ink/30')}>
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                      <span><strong className="block text-sm">{a.label}</strong>{a.line1}, {a.city} {a.pincode}</span>
                      {active && <Check className="h-4 w-4 text-sage-deep" />}
                    </button>
                  )
                })}
              </div>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="name" label="Full name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} className="sm:col-span-2" />
              <FormField id="line1" label="House no., building, street" autoComplete="address-line1" value={form.line1} onChange={set('line1')} error={errors.line1} className="sm:col-span-2" />
              <FormField id="line2" label="Area / landmark (optional)" autoComplete="address-line2" value={form.line2} onChange={set('line2')} className="sm:col-span-2" />
              <FormField id="state" label="State" as="select" autoComplete="address-level1" value={form.state} onChange={set('state')} error={errors.state}>
                <option value="">Select state</option>
                {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
              </FormField>
              <FormField id="city" label="City" autoComplete="address-level2" value={form.city} onChange={set('city')} error={errors.city} />
              <FormField id="pincode" label="Pincode" inputMode="numeric" maxLength={6} autoComplete="postal-code" value={form.pincode} onChange={set('pincode')} error={errors.pincode} />
            </div>
          </Step>

          {/* Shipping Method step hidden
          <Step n={3} title="Shipping Method" delay={0.1}>
            <div className="grid gap-3">
              <OptionCard name="ship" value="standard" checked={shippingMethod === 'standard'} onChange={() => setShippingMethod('standard')} icon={Truck} title="Standard Delivery" text="3–5 business days" right={totals.shipping === 0 ? 'FREE' : formatPrice(totals.shipping)} />
              <OptionCard name="ship" value="express" checked={shippingMethod === 'express'} onChange={() => setShippingMethod('express')} icon={Zap} title="Express Delivery" text="1–2 business days" right={formatPrice(EXPRESS_SHIPPING)} />
            </div>
          </Step>
          */}

          <Step n={3} title="Payment Method" delay={0.1}>
            <div className="grid gap-3">
              <OptionCard name="pay" value="cod" checked={payment === 'cod'} onChange={() => setPayment('cod')} icon={Banknote} title="Cash on Delivery" text="Pay in cash or UPI when your order arrives" />
              <OptionCard name="pay" value="online" checked={payment === 'online'} onChange={() => setPayment('online')} icon={Smartphone} title="Online Payment (demo)" text="UPI · Cards · Netbanking — simulated, nothing is charged" />
            </div>
            {payment === 'online' && (
              <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>
                <DemoNotice className="mt-4">Online payment is simulated for this demo. No card, UPI or bank details are requested, collected or stored — placing the order simply marks it as paid in this browser.</DemoNotice>
              </motion.div>
            )}
          </Step>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="card-lb mb-6 p-6">
            <p className="mb-4 text-sm font-semibold">{totals.count} {totals.count === 1 ? 'item' : 'items'} in your bag</p>
            <ul data-lenis-prevent className="thin-scrollbar max-h-64 space-y-4 overflow-y-auto pr-1">
              {items.map((it) => (
                <li key={it.key} className="flex items-center gap-3">
                  <div className="relative">
                    <img src={it.image} alt="" className="h-16 w-12 rounded-xl object-cover" />
                    <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] font-bold text-white">{it.qty}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{it.name}</p>
                    <p className="text-xs text-muted">{it.color} · {it.size}</p>
                  </div>
                  <span className="text-sm font-semibold">{formatPrice(it.price * it.qty)}</span>
                </li>
              ))}
            </ul>
          </div>
          <OrderSummary shippingOverride={shipping}>
            <Button type="submit" size="lg" className="mt-6 w-full" loading={placing}>
              {placing ? 'Placing order…' : `Place Order · ${formatPrice(total)}`}
            </Button>
            <p className="mt-3 text-center text-[11px] text-muted">By placing this demo order you agree that no real purchase is made.</p>
          </OrderSummary>
        </div>
      </form>
    </div>
  )
}
