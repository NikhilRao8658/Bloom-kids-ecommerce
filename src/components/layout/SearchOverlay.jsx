import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Search, X, ArrowRight, TrendingUp } from 'lucide-react'
import { useUI } from '../../context/UIContext'
import { useScrollLock } from '../../hooks/useScrollLock'
import { useEscape } from '../../hooks/useEscape'
import { searchProducts } from '../../utils/search'
import { categoryName } from '../../data/categories'
import { formatPrice } from '../../utils/format'

const POPULAR = ['Dress', 'Romper', 'Hoodie', 'Kurta', 'Denim', 'Tutu']

function SearchPanel({ onClose }) {
  const [q, setQ] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const results = useMemo(() => searchProducts(q).slice(0, 6), [q])
  useEffect(() => { inputRef.current?.focus() }, [])

  const submit = (e) => {
    e.preventDefault()
    if (!q.trim()) return
    onClose()
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      data-lenis-prevent
      initial={{ y: '-100%' }}
      animate={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="thin-scrollbar relative max-h-[90vh] overflow-y-auto rounded-b-[32px] bg-cream shadow-lift"
    >
      <div className="container-lb py-6 sm:py-10">
        <div className="flex items-center justify-between">
          <p className="eyebrow">Search LITTLE BLOOM</p>
          <button onClick={onClose} aria-label="Close search" className="grid h-10 w-10 place-items-center rounded-full transition duration-300 hover:rotate-90 hover:bg-ink/5"><X className="h-5 w-5" /></button>
        </div>
        <form onSubmit={submit} className="mt-4 flex items-center gap-3 border-b-2 border-ink pb-3">
          <Search className="h-6 w-6 shrink-0 text-ink-soft" aria-hidden />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search dresses, rompers, hoodies…"
            aria-label="Search products"
            className="w-full bg-transparent font-display text-2xl outline-none placeholder:text-muted/60 sm:text-4xl"
          />
          {q && <button type="submit" className="hidden shrink-0 items-center gap-1 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white sm:flex">See all <ArrowRight className="h-3.5 w-3.5" /></button>}
        </form>

        {!q && (
          <div className="mt-6">
            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted"><TrendingUp className="h-3.5 w-3.5" /> Popular searches</p>
            <div className="flex flex-wrap gap-2">
              {POPULAR.map((p) => (
                <button key={p} onClick={() => setQ(p)} className="rounded-full border border-line bg-white px-4 py-2 text-sm transition hover:border-ink">{p}</button>
              ))}
            </div>
          </div>
        )}

        {q && (
          <div className="mt-6" aria-live="polite">
            <p className="mb-4 text-sm text-ink-soft">{searchProducts(q).length} results for “{q}”</p>
            {results.length === 0 ? (
              <p className="py-6 text-ink-soft">No matches yet — try “dress”, “denim” or “baby”.</p>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((p, i) => (
                  <motion.li key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                    <Link to={`/product/${p.slug}`} onClick={onClose} className="group flex items-center gap-4 rounded-2xl bg-white p-3 transition hover:shadow-soft">
                      <img src={p.images[0].replace('w=900', 'w=200')} alt="" className="h-20 w-16 rounded-xl object-cover" loading="lazy" />
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-wider text-muted">{categoryName(p.category)}</p>
                        <p className="truncate text-sm font-medium group-hover:underline">{p.name}</p>
                        <p className="text-sm font-semibold">{formatPrice(p.discountPrice)}</p>
                      </div>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUI()
  const close = () => setSearchOpen(false)
  useScrollLock(searchOpen)
  useEscape(searchOpen, close)
  return (
    <AnimatePresence>
      {searchOpen && (
        <div className="fixed inset-0 z-[75]">
          <motion.div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <SearchPanel onClose={close} />
        </div>
      )}
    </AnimatePresence>
  )
}
