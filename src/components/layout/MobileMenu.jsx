import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X, ChevronDown, User, Heart, Package, LayoutDashboard } from 'lucide-react'
import Logo from '../common/Logo'
import { NAV } from './navConfig'
import { useScrollLock } from '../../hooks/useScrollLock'
import { useEscape } from '../../hooks/useEscape'
import { useAuth } from '../../context/AuthContext'
import { cn } from '../../utils/format'

export default function MobileMenu({ open, onClose }) {
  useScrollLock(open)
  useEscape(open, onClose)
  const [expanded, setExpanded] = useState(null)
  const { user } = useAuth()

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <motion.div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            data-lenis-prevent
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="thin-scrollbar absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-cream"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Logo />
              <button onClick={onClose} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5"><X className="h-5 w-5" /></button>
            </div>
            <motion.nav
              aria-label="Mobile"
              className="flex-1 px-5 py-4"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }}
            >
              {NAV.map((item) => (
                <motion.div key={item.label} variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }} className="border-b border-line/70">
                  {item.columns ? (
                    <>
                      <button
                        onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                        aria-expanded={expanded === item.label}
                        className="flex w-full items-center justify-between py-4 font-display text-2xl"
                      >
                        {item.label}
                        <ChevronDown className={cn('h-5 w-5 transition-transform duration-300', expanded === item.label && 'rotate-180')} />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded === item.label && (
                          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                            <div className="space-y-4 pb-5">
                              {item.columns.map((col) => (
                                <div key={col.title}>
                                  <p className="eyebrow mb-2">{col.title}</p>
                                  <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
                                    {col.links.map((l) => (
                                      <li key={l.label}><Link to={l.to} onClick={onClose} className="text-sm text-ink-soft hover:text-ink">{l.label}</Link></li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link to={item.to} onClick={onClose} className="block py-4 font-display text-2xl">{item.label}</Link>
                  )}
                </motion.div>
              ))}
            </motion.nav>
            <div className="space-y-1 border-t border-line bg-blush/40 px-5 py-5 text-sm">
              <Link to={user ? '/account' : '/login'} onClick={onClose} className="flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-white/60"><User className="h-4 w-4" /> {user ? `Hi, ${user.name.split(' ')[0]}` : 'Sign in / Register'}</Link>
              <Link to="/wishlist" onClick={onClose} className="flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-white/60"><Heart className="h-4 w-4" /> Wishlist</Link>
              <Link to="/account?tab=orders" onClick={onClose} className="flex items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-white/60"><Package className="h-4 w-4" /> My Orders</Link>
              {/* Admin link hidden for demo */}
              <Link to="/admin" onClick={onClose} className="hidden items-center gap-3 rounded-xl px-2 py-2.5 hover:bg-white/60"><LayoutDashboard className="h-4 w-4" /> Admin Demo</Link>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
