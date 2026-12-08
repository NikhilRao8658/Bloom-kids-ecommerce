import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Truck, RotateCcw, ShieldCheck, Leaf } from 'lucide-react'
import Logo from '../common/Logo'
// eslint-disable-next-line no-unused-vars
import { InstagramIcon, FacebookIcon, PinterestIcon, YoutubeIcon, PaymentBadges } from '../common/BrandIcons'

// eslint-disable-next-line no-unused-vars
const perks = [
  { icon: Truck, title: 'Free Shipping', text: 'On orders above ₹1,499' },
  { icon: RotateCcw, title: 'Easy Returns', text: '15-day hassle-free returns' },
  { icon: Leaf, title: 'Kind Fabrics', text: 'Skin-safe & breathable' },
  { icon: ShieldCheck, title: 'Secure Checkout', text: 'COD & online (demo)' },
]

const cols = [
  { title: 'Quick Links', links: [['Home', '/'], ['Our Story', '/about'], ['New Arrivals', '/shop?new=1&sort=newest'], ['Best Sellers', '/shop?sort=best']] }, // Admin link hidden for demo — add back: ['Admin Demo', '/admin']
  { title: 'Shop', links: [['Baby Boys', '/shop?category=baby-boys'], ['Baby Girls', '/shop?category=baby-girls'], ['Boys Wear', '/shop?category=boys'], ['Girls Wear', '/shop?category=girls'], ['Ethnic Wear', '/shop?category=ethnic'], ['Accessories', '/shop?category=accessories']] },
  { title: 'Customer Care', links: [['My Account', '/account'], ['Track Order', '/account?tab=orders'], ['Wishlist', '/wishlist'], ['Shipping & Returns', '/about#care'], ['Size Guide', '/about#care']] },
]

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-white/80">
      {/* Perks strip hidden
      <div className="border-b border-white/10">
        <div className="container-lb grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10"><Icon className="h-5 w-5 text-peach" /></span>
              <div>
                <p className="text-sm font-semibold text-white">{title}</p>
                <p className="text-xs text-white/60">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      */}

      <div className="container-lb grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
        <div className="col-span-2 lg:col-span-1">
          <div className="[&_*]:!text-white"><Logo /></div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
            Premium, playful clothing for little ones aged 0–12. Thoughtfully designed, softly made and ready for every adventure.
          </p>
          <ul className="mt-6 flex gap-2" aria-label="Social media">
            {[[InstagramIcon, 'Instagram'], [FacebookIcon, 'Facebook'], [PinterestIcon, 'Pinterest'], [YoutubeIcon, 'YouTube']].map(([Icon, label]) => (
              <li key={label}>
                <a href="#" onClick={(e) => e.preventDefault()} aria-label={`LITTLE BLOOM on ${label} (demo link)`} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:-translate-y-0.5 hover:border-peach hover:bg-peach hover:text-ink">
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-white">{c.title}</p>
            <ul className="space-y-3 text-sm">
              {c.links.map(([label, to]) => (
                <li key={label}><Link to={to} className="link-underline text-white/65 transition hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div className="col-span-2 lg:col-span-1">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-white">Get in Touch</p>
          <ul className="space-y-3.5 text-sm text-white/65">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-peach" /> 123 Sample Street, Demo City, India</li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-peach" /> +91 80 4000 2026</li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-peach" /> hello@littlebloom.shop</li>
          </ul>
          <p className="mt-6 text-xs text-white/45">Mon–Sat · 10am – 7pm IST</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-lb flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} LITTLE BLOOM. All rights reserved. Demo storefront — no real orders are processed.</p>
          {/* <PaymentBadges /> */}
        </div>
      </div>
    </footer>
  )
}
