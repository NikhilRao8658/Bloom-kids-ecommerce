import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Check } from 'lucide-react'
import { categories, collections } from '../../data/categories'
import { AGE_GROUPS, ALL_SIZES, COLORS, products } from '../../data/products'
import { formatPrice, cn } from '../../utils/format'

export const PRICE_MIN = 0
export const PRICE_MAX = 3000

function Section({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-line py-5">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="flex w-full items-center justify-between text-left text-xs font-bold uppercase tracking-[0.18em]">
        {title}
        <ChevronDown className={cn('h-4 w-4 transition-transform duration-300', open && 'rotate-180')} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
            <div className="pt-4">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function CheckRow({ checked, onChange, label, count }) {
  return (
    <label className="group flex cursor-pointer items-center gap-3 py-1.5 text-sm">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className={cn('grid h-[18px] w-[18px] place-items-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-peach', checked ? 'border-ink bg-ink text-white' : 'border-ink/25 bg-white group-hover:border-ink')}>
        {checked && <Check className="h-3 w-3" strokeWidth={3} />}
      </span>
      <span className={cn('flex-1', checked ? 'font-medium text-ink' : 'text-ink-soft')}>{label}</span>
      {count != null && <span className="text-xs text-muted">{count}</span>}
    </label>
  )
}

const usedSizes = ALL_SIZES.filter((s) => products.some((p) => p.sizes.includes(s)))
const usedColors = Object.keys(COLORS).filter((c) => products.some((p) => p.colors.some((x) => x.name === c)))

export default function Filters({ filters, toggle, setValue }) {
  const count = (key, val) => products.filter((p) => (key === 'category' ? p.category === val : key === 'gender' ? p.gender === val : key === 'age' ? p.ageGroup === val : key === 'collection' ? p.collection === val : false)).length
  return (
    <div>
      <Section title="Category">
        {categories.map((c) => (
          <CheckRow key={c.id} label={c.name} count={count('category', c.id)} checked={filters.category.includes(c.id)} onChange={() => toggle('category', c.id)} />
        ))}
      </Section>
      <Section title="Gender">
        {['Girls', 'Boys', 'Unisex'].map((g) => (
          <CheckRow key={g} label={g} count={count('gender', g)} checked={filters.gender.includes(g)} onChange={() => toggle('gender', g)} />
        ))}
      </Section>
      <Section title="Age">
        {AGE_GROUPS.map((a) => (
          <CheckRow key={a.id} label={a.label} count={count('age', a.id)} checked={filters.age.includes(a.id)} onChange={() => toggle('age', a.id)} />
        ))}
      </Section>
      <Section title="Size">
        <div className="flex flex-wrap gap-2">
          {usedSizes.map((s) => {
            const active = filters.size.includes(s)
            return (
              <button key={s} type="button" aria-pressed={active} onClick={() => toggle('size', s)} className={cn('rounded-full border px-3 py-1.5 text-xs font-medium transition', active ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink')}>
                {s}
              </button>
            )
          })}
        </div>
      </Section>
      <Section title="Colour">
        <div className="grid grid-cols-5 gap-3">
          {usedColors.map((c) => {
            const active = filters.color.includes(c)
            return (
              <button key={c} type="button" aria-pressed={active} aria-label={c} title={c} onClick={() => toggle('color', c)} className="flex flex-col items-center gap-1">
                <span className={cn('grid h-8 w-8 place-items-center rounded-full border border-ink/10 ring-offset-2 ring-offset-cream transition', active && 'ring-2 ring-ink')} style={{ backgroundColor: COLORS[c] }}>
                  {active && <Check className={cn('h-3.5 w-3.5', ['Navy', 'Charcoal', 'Red', 'Denim', 'Olive'].includes(c) ? 'text-white' : 'text-ink')} strokeWidth={3} />}
                </span>
                <span className="text-[10px] text-muted">{c}</span>
              </button>
            )
          })}
        </div>
      </Section>
      <Section title="Price">
        <PriceRange min={filters.min} max={filters.max} onChange={(min, max) => setValue({ min, max })} />
      </Section>
      <Section title="Collection" defaultOpen={false}>
        {collections.map((c) => (
          <CheckRow key={c.id} label={c.name} count={count('collection', c.id)} checked={filters.collection.includes(c.id)} onChange={() => toggle('collection', c.id)} />
        ))}
      </Section>
      <Section title="Availability">
        <label className="flex cursor-pointer items-center justify-between gap-3 text-sm text-ink-soft">
          In stock only
          <input type="checkbox" className="peer sr-only" checked={filters.inStock} onChange={() => setValue({ stock: filters.inStock ? null : 'in' })} />
          <span className={cn('relative h-6 w-11 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-peach', filters.inStock ? 'bg-sage-deep' : 'bg-ink/15')}>
            <motion.span layout className={cn('absolute top-1 h-4 w-4 rounded-full bg-white shadow', filters.inStock ? 'right-1' : 'left-1')} />
          </span>
        </label>
      </Section>
    </div>
  )
}

function PriceRange({ min, max, onChange }) {
  const lo = min ?? PRICE_MIN
  const hi = max ?? PRICE_MAX
  const pct = (v) => ((v - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100
  const thumb = 'pointer-events-none absolute inset-0 h-1.5 w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-ink [&::-webkit-slider-thumb]:bg-white [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-ink [&::-moz-range-thumb]:bg-white'
  return (
    <div className="px-1">
      <div className="relative mt-2 h-1.5 rounded-full bg-line">
        <div className="absolute h-full rounded-full bg-ink" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }} />
        <input type="range" aria-label="Minimum price" min={PRICE_MIN} max={PRICE_MAX} step={100} value={lo} onChange={(e) => onChange(Math.min(Number(e.target.value), hi - 100) || null, max)} className={thumb} />
        <input type="range" aria-label="Maximum price" min={PRICE_MIN} max={PRICE_MAX} step={100} value={hi} onChange={(e) => { const v = Math.max(Number(e.target.value), lo + 100); onChange(min, v >= PRICE_MAX ? null : v) }} className={thumb} />
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="rounded-full border border-line bg-white px-3 py-1">{formatPrice(lo)}</span>
        <span className="text-muted">to</span>
        <span className="rounded-full border border-line bg-white px-3 py-1">{hi >= PRICE_MAX ? `${formatPrice(PRICE_MAX)}+` : formatPrice(hi)}</span>
      </div>
    </div>
  )
}
