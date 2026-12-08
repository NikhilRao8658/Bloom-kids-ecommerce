import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { SlidersHorizontal, X, ChevronDown, SearchX } from 'lucide-react'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import ProductGrid from '../components/products/ProductGrid'
import Filters from '../components/products/Filters'
import { products, AGE_GROUPS } from '../data/products'
import { categoryName, collectionName, collections } from '../data/categories'
import { matchesQuery } from '../utils/search'
import { useScrollLock } from '../hooks/useScrollLock'
import { useEscape } from '../hooks/useEscape'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatPrice, cn } from '../utils/format'

const PAGE_SIZE = 12
const LIST_KEYS = ['category', 'gender', 'age', 'size', 'color', 'collection']
const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'best', label: 'Best Selling' },
]

function readFilters(params) {
  const list = (k) => (params.get(k) ? params.get(k).split(',').filter(Boolean) : [])
  const num = (k) => (params.get(k) ? Number(params.get(k)) : null)
  return {
    q: params.get('q') ?? '',
    category: list('category'),
    gender: list('gender'),
    age: list('age'),
    size: list('size'),
    color: list('color'),
    collection: list('collection'),
    min: num('min'),
    max: num('max'),
    inStock: params.get('stock') === 'in',
    isNew: params.get('new') === '1',
    sort: params.get('sort') ?? 'featured',
  }
}

function applyFilters(f) {
  let list = products.filter((p) => {
    if (f.q && !matchesQuery(p, f.q)) return false
    if (f.category.length && !f.category.includes(p.category)) return false
    if (f.gender.length && !f.gender.includes(p.gender)) return false
    if (f.age.length && !f.age.includes(p.ageGroup)) return false
    if (f.size.length && !p.sizes.some((s) => f.size.includes(s))) return false
    if (f.color.length && !p.colors.some((c) => f.color.includes(c.name))) return false
    if (f.collection.length && !f.collection.includes(p.collection)) return false
    if (f.min != null && p.discountPrice < f.min) return false
    if (f.max != null && p.discountPrice > f.max) return false
    if (f.inStock && p.stock === 0) return false
    if (f.isNew && !p.isNew) return false
    return true
  })
  const sorters = {
    newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    'price-asc': (a, b) => a.discountPrice - b.discountPrice,
    'price-desc': (a, b) => b.discountPrice - a.discountPrice,
    best: (a, b) => b.sold - a.sold,
    featured: (a, b) => Number(b.isBestSeller) + Number(b.isNew) - (Number(a.isBestSeller) + Number(a.isNew)) || b.rating - a.rating,
  }
  list = [...list].sort(sorters[f.sort] ?? sorters.featured)
  // keep sold-out items at the end
  return [...list.filter((p) => p.stock > 0), ...list.filter((p) => p.stock === 0)]
}

function pageTitle(f) {
  if (f.q) return `Results for “${f.q}”`
  if (f.isNew) return 'New Arrivals'
  if (f.collection.length === 1) return collectionName(f.collection[0])
  if (f.category.length === 2 && f.category.every((c) => c.startsWith('baby'))) return 'Baby Collection'
  if (f.category.length === 1) return categoryName(f.category[0])
  if (f.age.length === 1) return `Ages ${AGE_GROUPS.find((a) => a.id === f.age[0])?.label ?? f.age[0]}`
  if (f.sort === 'best') return 'Best Sellers'
  return 'Shop All'
}

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const filters = useMemo(() => readFilters(params), [params])
  const results = useMemo(() => applyFilters(filters), [filters])
  const [visible, setVisible] = useState({ key: '', count: PAGE_SIZE })
  const [drawer, setDrawer] = useState(false)
  const [loading, setLoading] = useState(true)
  const title = pageTitle(filters)
  useDocumentTitle(title)
  useScrollLock(drawer)
  useEscape(drawer, () => setDrawer(false))

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 450)
    return () => clearTimeout(t)
  }, [])

  const filterKey = params.toString()
  const shown = visible.key === filterKey ? visible.count : PAGE_SIZE

  const update = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => {
      if (v == null || v === '' || (Array.isArray(v) && v.length === 0)) next.delete(k)
      else next.set(k, Array.isArray(v) ? v.join(',') : String(v))
    })
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const toggle = (key, value) => {
    const cur = filters[key]
    update({ [key]: cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value] })
  }

  const chips = [
    ...(filters.q ? [{ key: 'q', label: `“${filters.q}”`, remove: () => update({ q: null }) }] : []),
    ...(filters.isNew ? [{ key: 'new', label: 'New arrivals', remove: () => update({ new: null }) }] : []),
    ...LIST_KEYS.flatMap((k) =>
      filters[k].map((v) => ({
        key: `${k}-${v}`,
        label: k === 'category' ? categoryName(v) : k === 'collection' ? collectionName(v) : k === 'age' ? `${v} yrs` : v,
        remove: () => toggle(k, v),
      })),
    ),
    ...(filters.min != null || filters.max != null
      ? [{ key: 'price', label: `${formatPrice(filters.min ?? 0)} – ${filters.max ? formatPrice(filters.max) : 'any'}`, remove: () => update({ min: null, max: null }) }]
      : []),
    ...(filters.inStock ? [{ key: 'stock', label: 'In stock', remove: () => update({ stock: null }) }] : []),
  ]

  const clearAll = () => setParams(filters.sort !== 'featured' ? { sort: filters.sort } : {}, { replace: true })

  const heading = collections.find((c) => filters.collection.length === 1 && c.id === filters.collection[0])

  return (
    <div>
      <section className="relative overflow-hidden bg-blush/60">
        <span className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-peach/40 blur-2xl" aria-hidden />
        <span className="pointer-events-none absolute bottom-[-60px] left-1/3 h-40 w-40 rounded-full bg-sage/50 blur-2xl" aria-hidden />
        <div className="container-lb relative py-12 lg:py-16">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shop', to: '/shop' }, ...(title !== 'Shop All' ? [{ label: title }] : [])]} />
          <motion.h1 key={title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mt-4 text-4xl font-medium sm:text-6xl">
            {title}
          </motion.h1>
          <p className="mt-3 text-ink-soft">
            {heading ? heading.blurb + ' · ' : ''}
            <span className="font-semibold text-ink">{results.length}</span> {results.length === 1 ? 'product' : 'products'}
          </p>
        </div>
      </section>

      <div className="container-lb py-10 lg:py-14">
        <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-12">
          <aside className="hidden lg:block" aria-label="Product filters">
            <div className="sticky top-28">
              <div className="flex items-center justify-between pb-2">
                <p className="font-display text-xl">Filters</p>
                {chips.length > 0 && <button onClick={clearAll} className="text-xs font-semibold uppercase tracking-wider text-peach-deep hover:text-ink">Clear all</button>}
              </div>
              <div data-lenis-prevent className="thin-scrollbar max-h-[calc(100vh-160px)] overflow-y-auto pr-2">
                <Filters filters={filters} toggle={toggle} setValue={update} />
              </div>
            </div>
          </aside>

          <div>
            <div className="mb-6 flex items-center justify-between gap-3">
              <button onClick={() => setDrawer(true)} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 text-sm font-semibold lg:hidden">
                <SlidersHorizontal className="h-4 w-4" /> Filters {chips.length > 0 && <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] text-white">{chips.length}</span>}
              </button>
              <p className="hidden text-sm text-ink-soft lg:block">Showing <strong className="text-ink">{Math.min(shown, results.length)}</strong> of {results.length}</p>
              <label className="relative inline-flex items-center">
                <span className="sr-only">Sort by</span>
                <select
                  value={filters.sort}
                  onChange={(e) => update({ sort: e.target.value === 'featured' ? null : e.target.value })}
                  className="appearance-none rounded-full border border-line bg-white py-3 pl-5 pr-11 text-sm font-semibold outline-none transition focus:border-peach"
                >
                  {SORTS.map((s) => <option key={s.id} value={s.id}>Sort: {s.label}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 h-4 w-4" />
              </label>
            </div>

            <AnimatePresence>
              {chips.length > 0 && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-8 overflow-hidden">
                  <div className="flex flex-wrap items-center gap-2">
                    <AnimatePresence initial={false}>
                      {chips.map((c) => (
                        <motion.button
                          layout
                          key={c.key}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          onClick={c.remove}
                          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-ink/80"
                          aria-label={`Remove filter ${c.label}`}
                        >
                          {c.label} <X className="h-3 w-3" />
                        </motion.button>
                      ))}
                    </AnimatePresence>
                    <button onClick={clearAll} className="ml-1 text-xs font-semibold uppercase tracking-wider text-ink-soft underline-offset-4 hover:text-ink hover:underline">Clear all</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {loading ? (
              <ProductGrid loading skeletonCount={6} className="lg:grid-cols-3" />
            ) : results.length === 0 ? (
              <div className="flex flex-col items-center rounded-[32px] bg-white/70 px-6 py-20 text-center">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-blush"><SearchX className="h-8 w-8" strokeWidth={1.4} /></div>
                <h2 className="mt-6 text-3xl">No little treasures found</h2>
                <p className="mt-2 max-w-sm text-ink-soft">Try removing a filter or two — there’s plenty more to discover.</p>
                <Button onClick={clearAll} className="mt-6">Clear all filters</Button>
              </div>
            ) : (
              <>
                <ProductGrid key={filterKey} products={results.slice(0, shown)} className="lg:grid-cols-3" showRating={filters.sort === 'best'} />
                {shown < results.length && (
                  <div className="mt-14 flex flex-col items-center gap-4">
                    <p className="text-sm text-ink-soft">You’ve viewed {shown} of {results.length} products</p>
                    <div className="h-1 w-48 overflow-hidden rounded-full bg-line">
                      <div className="h-full rounded-full bg-ink transition-all duration-500" style={{ width: `${(shown / results.length) * 100}%` }} />
                    </div>
                    <Button variant="outline" onClick={() => setVisible({ key: filterKey, count: shown + PAGE_SIZE })}>Load More</Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {drawer && (
          <div className="fixed inset-0 z-[78] lg:hidden">
            <motion.div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-[32px] bg-cream"
            >
              <div className="flex items-center justify-between border-b border-line px-6 py-4">
                <p className="font-display text-2xl">Filters</p>
                <button onClick={() => setDrawer(false)} aria-label="Close filters" className="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5"><X className="h-5 w-5" /></button>
              </div>
              <div data-lenis-prevent className="flex-1 overflow-y-auto px-6">
                <Filters filters={filters} toggle={toggle} setValue={update} />
              </div>
              <div className={cn('grid grid-cols-2 gap-3 border-t border-line px-6 py-4')}>
                <Button variant="outline" onClick={clearAll}>Clear all</Button>
                <Button onClick={() => setDrawer(false)}>Show {results.length}</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
