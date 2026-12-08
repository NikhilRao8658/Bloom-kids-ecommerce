import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import SmartImage from '../common/SmartImage'
import { categories } from '../../data/categories'
import { products } from '../../data/products'
import { cn } from '../../utils/format'

export default function ShopByCategory() {
  return (
    <section className="container-lb py-20 lg:py-28">
      <SectionHeading
        eyebrow="Shop by Category"
        title="Find Their Happy Style"
        subtitle="From first cuddles to big-kid adventures — curated wardrobes for every little personality."
        action={{ label: 'View all', to: '/shop' }}
      />
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
        {categories.map((c, i) => {
          const count = products.filter((p) => p.category === c.id).length
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.1 }}
            >
              <Link to={`/shop?category=${c.id}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/6]">
                <SmartImage src={c.image} alt={c.name} className="absolute inset-0" imgClassName="transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                <div className={cn('absolute inset-0 origin-bottom scale-y-0 opacity-40 mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100', c.tint)} />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white sm:p-6">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80 sm:text-[11px]">{count} styles</p>
                    <h3 className="mt-1 text-xl sm:text-3xl">{c.name}</h3>
                    <p className="mt-1 hidden max-h-0 overflow-hidden text-sm text-white/85 opacity-0 transition-all duration-500 group-hover:max-h-10 group-hover:opacity-100 sm:block">{c.blurb}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider sm:hidden">Explore <ArrowUpRight className="h-3 w-3" /></span>
                  </div>
                  <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink transition-all duration-500 group-hover:rotate-45 group-hover:bg-peach sm:grid" aria-hidden>
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <span className="sr-only">Explore {c.name}</span>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
