import { useState } from 'react'
import { motion } from 'motion/react'
import SectionHeading from '../common/SectionHeading'
import ProductGrid from '../products/ProductGrid'
import { newArrivals } from '../../data/products'
import { cn } from '../../utils/format'

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'Girls', label: 'Girls' },
  { id: 'Boys', label: 'Boys' },
  { id: 'baby', label: 'Baby' },
]

const matches = (p, tab) => {
  if (tab === 'all') return true
  if (tab === 'baby') return p.ageGroup === '0-2'
  return p.ageGroup !== '0-2' && (p.gender === tab || p.gender === 'Unisex')
}

export default function NewArrivals() {
  const [tab, setTab] = useState('all')
  const list = newArrivals.filter((p) => matches(p, tab)).slice(0, 8)
  return (
    <section className="bg-white/60 py-20 lg:py-28">
      <div className="container-lb">
        <SectionHeading
          eyebrow="Just Landed"
          title="Fresh Looks, Happy Moments"
          subtitle="Brand-new styles in soft fabrics and sunny colours, ready for the season’s best memories."
          action={{ label: 'Shop new arrivals', to: '/shop?new=1&sort=newest' }}
        />
        <div className="no-scrollbar -mt-4 mb-10 flex gap-2 overflow-x-auto" role="tablist" aria-label="Filter new arrivals">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn('relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors', tab === t.id ? 'text-white' : 'text-ink-soft hover:text-ink')}
            >
              {tab === t.id && <motion.span layoutId="na-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
        <ProductGrid key={tab} products={list} />
      </div>
    </section>
  )
}
