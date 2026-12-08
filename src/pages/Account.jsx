import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import toast from 'react-hot-toast'
import { User, Package, Heart, MapPin, LogOut, ChevronRight, Plus, Pencil, Trash2, Star, LogIn } from 'lucide-react'
import Button from '../components/common/Button'
import FormField from '../components/common/FormField'
import Modal from '../components/common/Modal'
import DemoNotice from '../components/common/DemoNotice'
import EmptyState from '../components/common/EmptyState'
import ProductGrid from '../components/products/ProductGrid'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import { getProductById } from '../data/products'
import { INDIAN_STATES } from '../data/indianStates'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatDate, formatPrice, isValidEmail, isValidPhone, isValidPincode, cn } from '../utils/format'

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
]

const STATUS_STEPS = ['Confirmed', 'Packed', 'Shipped', 'Delivered']

function Profile() {
  const { user, updateProfile } = useAuth()
  const [form, setForm] = useState({ name: user.name, email: user.email, phone: user.phone ?? '' })
  const [errors, setErrors] = useState({})
  const save = (e) => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Enter your name'
    if (!isValidEmail(form.email)) er.email = 'Enter a valid email'
    if (form.phone && !isValidPhone(form.phone)) er.phone = 'Enter a valid 10-digit number'
    setErrors(er)
    if (Object.keys(er).length) return
    updateProfile(form)
    toast.success('Profile updated')
  }
  return (
    <form onSubmit={save} noValidate className="card-lb p-6 sm:p-8">
      <h2 className="text-2xl">Profile Information</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <FormField id="p-name" label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
        <FormField id="p-email" label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
        <FormField id="p-phone" label="Mobile" inputMode="numeric" maxLength={10} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })} error={errors.phone} />
        <FormField id="p-since" label="Member since" value={formatDate(user.joined ?? new Date().toISOString())} disabled />
      </div>
      <Button type="submit" className="mt-6">Save Changes</Button>
    </form>
  )
}

function OrderDetails({ order }) {
  const step = Math.max(0, STATUS_STEPS.indexOf(order.status))
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span>Placed {formatDate(order.date)}</span>
        <span className="rounded-full bg-sage/50 px-3 py-1 text-xs font-semibold">{STATUS_STEPS[step]}</span>
      </div>
      <ol className="mb-8 grid grid-cols-4 gap-2">
        {STATUS_STEPS.map((s, i) => (
          <li key={s} className="text-center">
            <div className={cn('mx-auto mb-2 h-1.5 rounded-full', i <= step ? 'bg-sage-deep' : 'bg-line')} />
            <span className={cn('text-[11px] font-semibold', i <= step ? 'text-ink' : 'text-muted')}>{s}</span>
          </li>
        ))}
      </ol>
      <ul className="divide-y divide-line">
        {order.items.map((it) => (
          <li key={it.key} className="flex items-center gap-4 py-3">
            <img src={it.image} alt="" className="h-16 w-12 rounded-xl object-cover" />
            <div className="flex-1 text-sm"><p className="font-medium">{it.name}</p><p className="text-xs text-muted">{it.color} · {it.size} · Qty {it.qty}</p></div>
            <span className="text-sm font-semibold">{formatPrice(it.price * it.qty)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 grid gap-4 rounded-2xl bg-white p-5 text-sm sm:grid-cols-2">
        <div><p className="label-lb">Delivery address</p><p>{order.address.name}<br />{order.address.line1}<br />{order.address.city}, {order.address.state} {order.address.pincode}</p></div>
        <div><p className="label-lb">Payment</p><p>{order.payment === 'cod' ? 'Cash on Delivery' : 'Online (demo)'}</p><p className="mt-3 font-display text-2xl">{formatPrice(order.totals.total)}</p></div>
      </div>
    </div>
  )
}

function Orders() {
  const { orders } = useAuth()
  const [open, setOpen] = useState(null)
  if (!orders.length) return <EmptyState icon={Package} title="No orders yet" text="When you place a demo order it will appear here with tracking details." action={{ to: '/shop', label: 'Start Shopping' }} />
  return (
    <div className="space-y-4">
      {orders.map((o, i) => (
        <motion.button
          key={o.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => setOpen(o)}
          className="card-lb flex w-full flex-wrap items-center gap-4 p-5 text-left transition hover:shadow-lift"
        >
          <div className="flex -space-x-4">
            {o.items.slice(0, 3).map((it) => <img key={it.key} src={it.image} alt="" className="h-16 w-12 rounded-xl border-2 border-white object-cover" />)}
          </div>
          <div className="min-w-[160px] flex-1">
            <p className="font-semibold tracking-wide">#{o.id}</p>
            <p className="text-xs text-muted">{formatDate(o.date)} · {o.items.reduce((a, it) => a + it.qty, 0)} items</p>
          </div>
          <span className="rounded-full bg-sage/50 px-3 py-1 text-xs font-semibold">{o.status}</span>
          <span className="font-display text-xl">{formatPrice(o.totals.total)}</span>
          <ChevronRight className="h-5 w-5 text-muted" />
        </motion.button>
      ))}
      <Modal open={!!open} onClose={() => setOpen(null)} title={open ? `Order #${open.id}` : ''} size="lg">
        {open && <OrderDetails order={open} />}
      </Modal>
    </div>
  )
}

function WishlistTab() {
  const { ids } = useWishlist()
  const items = ids.map(getProductById).filter(Boolean)
  if (!items.length) return <EmptyState icon={Heart} title="No favourites saved" text="Tap the heart on any product to save it here." action={{ to: '/shop', label: 'Browse Styles' }} />
  return <ProductGrid products={items} className="lg:grid-cols-3" />
}

const EMPTY_ADDR = { label: 'Home', name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '', isDefault: false }

function Addresses() {
  const { addresses, saveAddress, removeAddress } = useAuth()
  const [editing, setEditing] = useState(null)
  const [errors, setErrors] = useState({})
  const set = (k) => (e) => setEditing((a) => ({ ...a, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  const save = (e) => {
    e.preventDefault()
    const er = {}
    if (editing.name.trim().length < 2) er.name = 'Required'
    if (!isValidPhone(editing.phone)) er.phone = 'Invalid mobile'
    if (editing.line1.trim().length < 5) er.line1 = 'Required'
    if (!editing.city.trim()) er.city = 'Required'
    if (!editing.state) er.state = 'Required'
    if (!isValidPincode(editing.pincode)) er.pincode = 'Invalid pincode'
    setErrors(er)
    if (Object.keys(er).length) return
    saveAddress(editing)
    setEditing(null)
    toast.success('Address saved')
  }
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <AnimatePresence>
          {addresses.map((a) => (
            <motion.div key={a.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card-lb relative p-6">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-blush px-3 py-1 text-xs font-bold uppercase tracking-wider">{a.label}</span>
                {a.isDefault && <span className="flex items-center gap-1 text-xs font-semibold text-sage-deep"><Star className="h-3 w-3 fill-current" /> Default</span>}
              </div>
              <p className="mt-4 text-sm leading-relaxed"><strong>{a.name}</strong><br />{a.line1}{a.line2 && `, ${a.line2}`}<br />{a.city}, {a.state} {a.pincode}<br />{a.phone}</p>
              <div className="mt-5 flex gap-4 text-xs font-semibold">
                <button onClick={() => { setErrors({}); setEditing(a) }} className="inline-flex items-center gap-1.5 hover:text-peach-deep"><Pencil className="h-3.5 w-3.5" /> Edit</button>
                <button onClick={() => { removeAddress(a.id); toast('Address removed') }} className="inline-flex items-center gap-1.5 hover:text-rose-600"><Trash2 className="h-3.5 w-3.5" /> Delete</button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <button onClick={() => { setErrors({}); setEditing({ ...EMPTY_ADDR }) }} className="flex min-h-[200px] flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-line text-sm font-semibold text-ink-soft transition hover:border-ink hover:text-ink">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-blush"><Plus className="h-5 w-5" /></span>
          Add new address
        </button>
      </div>
      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.id ? 'Edit Address' : 'New Address'} size="lg">
        {editing && (
          <form onSubmit={save} noValidate className="grid gap-4 sm:grid-cols-2">
            <FormField id="a-label" label="Label" as="select" value={editing.label} onChange={set('label')}>
              {['Home', 'Work', 'Grandparents', 'Other'].map((l) => <option key={l}>{l}</option>)}
            </FormField>
            <FormField id="a-name" label="Full name" value={editing.name} onChange={set('name')} error={errors.name} />
            <FormField id="a-line1" label="House no., street" value={editing.line1} onChange={set('line1')} error={errors.line1} className="sm:col-span-2" />
            <FormField id="a-line2" label="Area / landmark" value={editing.line2} onChange={set('line2')} className="sm:col-span-2" />
            <FormField id="a-city" label="City" value={editing.city} onChange={set('city')} error={errors.city} />
            <FormField id="a-state" label="State" as="select" value={editing.state} onChange={set('state')} error={errors.state}>
              <option value="">Select state</option>
              {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
            </FormField>
            <FormField id="a-pin" label="Pincode" inputMode="numeric" maxLength={6} value={editing.pincode} onChange={(e) => setEditing({ ...editing, pincode: e.target.value.replace(/\D/g, '') })} error={errors.pincode} />
            <FormField id="a-phone" label="Mobile" inputMode="numeric" maxLength={10} value={editing.phone} onChange={(e) => setEditing({ ...editing, phone: e.target.value.replace(/\D/g, '') })} error={errors.phone} />
            <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" checked={editing.isDefault} onChange={set('isDefault')} className="h-4 w-4 accent-ink" /> Make this my default address</label>
            <Button type="submit" className="sm:col-span-2">Save Address</Button>
          </form>
        )}
      </Modal>
    </div>
  )
}

export default function Account() {
  useDocumentTitle('My Account')
  const { user, logout, login, orders } = useAuth()
  const { count } = useWishlist()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const tab = TABS.some((t) => t.id === params.get('tab')) ? params.get('tab') : 'profile'

  if (!user) {
    return (
      <div className="container-lb">
        <EmptyState icon={LogIn} title="Sign in to your account" text="View orders, saved addresses and your wishlist. Use any email — this is a demo account area." action={{ to: '/login', label: 'Sign In' }} />
        <div className="-mt-8 text-center">
          <button onClick={async () => { await login('demo@littlebloom.shop'); toast.success('Signed in with the demo account') }} className="text-sm font-semibold text-peach-deep underline-offset-4 hover:underline">or continue with the demo account →</button>
        </div>
      </div>
    )
  }

  const doLogout = () => {
    logout()
    toast('Signed out. See you soon!', { icon: '👋' })
    navigate('/')
  }

  return (
    <div className="container-lb pt-8 lg:pt-12">
      <div className="relative overflow-hidden rounded-[36px] bg-blush p-8 sm:p-10">
        <span className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-peach/40" aria-hidden />
        <div className="relative flex flex-wrap items-center gap-6">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-white font-display text-3xl">{user.name.charAt(0)}</div>
          <div className="flex-1">
            <p className="eyebrow">My Account</p>
            <h1 className="mt-1 text-3xl font-medium sm:text-4xl">Hello, {user.name.split(' ')[0]}!</h1>
            <p className="text-sm text-ink-soft">{user.email}</p>
          </div>
          <div className="flex gap-6 text-center">
            <div><p className="font-display text-3xl">{orders.length}</p><p className="text-xs text-ink-soft">Orders</p></div>
            <div><p className="font-display text-3xl">{count}</p><p className="text-xs text-ink-soft">Wishlist</p></div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[260px_1fr]">
        <nav aria-label="Account sections" className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setParams({ tab: t.id })}
              aria-current={tab === t.id ? 'page' : undefined}
              className={cn('relative flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition', tab === t.id ? 'text-white' : 'text-ink-soft hover:bg-white')}
            >
              {tab === t.id && <motion.span layoutId="acct-tab" className="absolute inset-0 rounded-2xl bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <t.icon className="relative h-4 w-4" /> <span className="relative">{t.label}</span>
            </button>
          ))}
          <button onClick={doLogout} className="flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-rose-600 transition hover:bg-rose-50">
            <LogOut className="h-4 w-4" /> Logout
          </button>
          <DemoNotice className="mt-4 hidden lg:flex">Demo account — profile, orders and addresses are stored only in this browser.</DemoNotice>
        </nav>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
            {tab === 'profile' && <Profile />}
            {tab === 'orders' && <Orders />}
            {tab === 'wishlist' && <WishlistTab />}
            {tab === 'addresses' && <Addresses />}
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-10 text-center text-xs text-muted lg:hidden">Demo account — data is stored only in this browser. <Link to="/admin" className="hidden underline">Admin demo</Link></p>
    </div>
  )
}
