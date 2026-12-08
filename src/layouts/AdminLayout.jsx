import { useState } from 'react'
import { Link, NavLink, useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  LayoutDashboard, Shirt, FolderTree, ShoppingCart, Users, Boxes, TicketPercent, Image, MessageSquareHeart, Settings,
  Menu, X, ExternalLink, Bell, Search,
} from 'lucide-react'
import Logo from '../components/common/Logo'
import { AdminProvider, useAdmin } from '../context/AdminContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { cn } from '../utils/format'

const LINKS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: Shirt },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart, badge: 'orders' },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/inventory', label: 'Inventory', icon: Boxes, badge: 'stock' },
  { to: '/admin/coupons', label: 'Coupons', icon: TicketPercent },
  { to: '/admin/banners', label: 'Banners', icon: Image },
  { to: '/admin/reviews', label: 'Reviews', icon: MessageSquareHeart },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

function SidebarContent({ onNavigate }) {
  const { orders, products } = useAdmin()
  const badges = {
    orders: orders.filter((o) => o.status === 'Pending').length,
    stock: products.filter((p) => p.stock <= 10).length,
  }
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-6 py-6">
        <Logo />
      </div>
      <p className="px-6 pb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-muted">Admin Panel</p>
      <nav aria-label="Admin" className="flex-1 space-y-1 px-3">
        {LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            onClick={onNavigate}
            className={({ isActive }) => cn('relative flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors', isActive ? 'text-ink' : 'text-ink-soft hover:bg-white/70 hover:text-ink')}
          >
            {({ isActive }) => (
              <>
                {isActive && <motion.span layoutId="admin-active" className="absolute inset-0 rounded-2xl bg-white shadow-soft" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <l.icon className={cn('relative h-[18px] w-[18px]', isActive && 'text-peach-deep')} />
                <span className="relative flex-1">{l.label}</span>
                {l.badge && badges[l.badge] > 0 && <span className="relative rounded-full bg-peach px-2 py-0.5 text-[10px] font-bold text-ink">{badges[l.badge]}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="m-4 rounded-3xl bg-blush p-5">
        <p className="font-display text-lg leading-tight">Demo mode</p>
        <p className="mt-1 text-xs leading-relaxed text-ink-soft">Changes are saved in this browser only and are not synced to any server.</p>
        <Link to="/" className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold"><ExternalLink className="h-3.5 w-3.5" /> View storefront</Link>
      </div>
    </div>
  )
}

function AdminShell() {
  useDocumentTitle('Admin')
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const outlet = useOutlet()
  const current = LINKS.find((l) => (l.end ? location.pathname === l.to : location.pathname.startsWith(l.to)))

  return (
    <div className="min-h-screen bg-[#FBF5EE]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] border-r border-line bg-cream lg:block">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div className="absolute inset-0 bg-ink/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-y-0 left-0 w-[272px] overflow-y-auto bg-cream">
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="absolute right-3 top-6 grid h-9 w-9 place-items-center rounded-full hover:bg-ink/5"><X className="h-4 w-4" /></button>
              <SidebarContent onNavigate={() => setOpen(false)} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-30 flex h-[72px] items-center gap-3 border-b border-line bg-[#FBF5EE]/85 px-4 backdrop-blur-xl sm:px-8">
          <button onClick={() => setOpen(true)} aria-label="Open admin menu" className="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5 lg:hidden"><Menu className="h-5 w-5" /></button>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">Admin</p>
            <p className="font-display text-xl leading-none">{current?.label ?? 'Dashboard'}</p>
          </div>
          <div className="ml-auto hidden items-center gap-2 rounded-full border border-line bg-white px-4 py-2 md:flex">
            <Search className="h-4 w-4 text-muted" />
            <input aria-label="Search admin (demo)" placeholder="Search…" className="w-48 bg-transparent text-sm outline-none" />
          </div>
          <span className="ml-auto rounded-full bg-peach/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink md:ml-2">Demo</span>
          <button aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5">
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-peach-deep" />
          </button>
          <div className="grid h-10 w-10 place-items-center rounded-full bg-sage font-semibold" aria-label="Admin user">A</div>
        </header>
        <main className="min-w-0 overflow-x-clip px-4 py-8 sm:px-8">
          <AnimatePresence mode="wait">
            <motion.div key={location.pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35 }}>
              {outlet}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}

export default function AdminLayout() {
  return (
    <AdminProvider>
      <AdminShell />
    </AdminProvider>
  )
}
