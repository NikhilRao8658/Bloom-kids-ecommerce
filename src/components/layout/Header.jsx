import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Search, User, Heart, ShoppingBag, Menu, ChevronDown, ArrowRight } from 'lucide-react'
import Logo from '../common/Logo'
import MobileMenu from './MobileMenu'
import { NAV } from './navConfig'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useAuth } from '../../context/AuthContext'
import { useUI } from '../../context/UIContext'
import { cn } from '../../utils/format'

function CountBadge({ count }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 0.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 18 }}
          className="absolute -right-0.5 -top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-peach-deep px-1 text-[10px] font-bold text-white"
        >
          {count > 99 ? '99+' : count}
        </motion.span>
      )}
    </AnimatePresence>
  )
}

function Dropdown({ item, onNavigate }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4"
    >
      <div className="flex gap-10 rounded-[28px] border border-line/80 bg-white p-7 shadow-lift">
        {item.columns.map((col) => (
          <div key={col.title} className="min-w-[170px]">
            <p className="eyebrow mb-4">{col.title}</p>
            <ul className="space-y-2.5">
              {col.links.map((l, i) => (
                <motion.li key={l.label} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i + 0.05 }}>
                  <Link to={l.to} onClick={onNavigate} className="group/link inline-flex items-center gap-1.5 text-[14px] text-ink-soft transition-colors hover:text-ink">
                    <span className="link-underline">{l.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
        {item.feature && (
          <Link to={item.feature.to} onClick={onNavigate} className="group/feat relative block h-[230px] w-[190px] overflow-hidden rounded-2xl">
            <img src={item.feature.image} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover/feat:scale-110" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 text-white">
              <p className="font-display text-lg">{item.feature.title}</p>
              <p className="flex items-center gap-1 text-xs opacity-90">{item.feature.text} <ArrowRight className="h-3 w-3 transition-transform group-hover/feat:translate-x-1" /></p>
            </div>
          </Link>
        )}
      </div>
    </motion.div>
  )
}

export default function Header() {
  const { pathname } = useLocation()
  const { totals, openCart } = useCart()
  const { count: wishCount } = useWishlist()
  const { user } = useAuth()
  const { setSearchOpen } = useUI()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    setHidden(y > 500 && y > prev + 4 && !openMenu)
    if (y < prev - 4) setHidden(false)
  })

  const isHome = pathname === '/'
  const solid = scrolled || !isHome

  const iconBtn = 'relative grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-ink/5'

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500',
          solid ? 'bg-cream/85 shadow-[0_8px_30px_-18px_rgba(41,41,41,0.25)] backdrop-blur-xl' : 'bg-transparent',
        )}
      >
        <div className="container-lb flex h-[72px] items-center justify-between gap-4 lg:h-20">
          <div className="flex items-center gap-2 lg:w-[220px]">
            <button className={cn(iconBtn, 'lg:hidden -ml-2')} aria-label="Open menu" onClick={() => setMobileOpen(true)}>
              <Menu className="h-5 w-5" />
            </button>
            <Logo />
          </div>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.columns && setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <NavLink
                    to={item.to}
                    end
                    onClick={() => setOpenMenu(null)}
                    onFocus={() => item.columns && setOpenMenu(item.label)}
                    className={({ isActive }) =>
                      cn(
                        'relative flex items-center gap-1 rounded-full px-4 py-2.5 text-[14px] font-medium transition-colors',
                        isActive && item.to === '/' ? 'text-ink' : 'text-ink-soft hover:text-ink',
                      )
                    }
                    aria-haspopup={item.columns ? 'true' : undefined}
                    aria-expanded={item.columns ? openMenu === item.label : undefined}
                  >
                    {item.label}
                    {item.columns && <ChevronDown className={cn('h-3.5 w-3.5 transition-transform duration-300', openMenu === item.label && 'rotate-180')} />}
                    {openMenu === item.label && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-blush/70" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                  </NavLink>
                  <AnimatePresence>
                    {openMenu === item.label && item.columns && <Dropdown item={item} onNavigate={() => setOpenMenu(null)} />}
                  </AnimatePresence>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-0.5 sm:gap-1 lg:w-[220px]">
            <button className={iconBtn} aria-label="Search products" onClick={() => setSearchOpen(true)}>
              <Search className="h-[19px] w-[19px]" />
            </button>
            <Link to={user ? '/account' : '/login'} className={cn(iconBtn, 'hidden sm:grid')} aria-label={user ? 'My account' : 'Sign in'}>
              <User className="h-[19px] w-[19px]" />
              {user && <span className="absolute bottom-2 right-2 h-2 w-2 rounded-full bg-sage-deep ring-2 ring-cream" />}
            </Link>
            <Link to="/wishlist" className={iconBtn} aria-label={`Wishlist, ${wishCount} items`}>
              <Heart className="h-[19px] w-[19px]" />
              <CountBadge count={wishCount} />
            </Link>
            <button className={iconBtn} aria-label={`Shopping bag, ${totals.count} items`} onClick={openCart}>
              <ShoppingBag className="h-[19px] w-[19px]" />
              <CountBadge count={totals.count} />
            </button>
          </div>
        </div>
      </motion.header>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
