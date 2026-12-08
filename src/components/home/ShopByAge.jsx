import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import SmartImage from '../common/SmartImage'
import { ageCards } from '../../data/categories'
import { cn } from '../../utils/format'

export default function ShopByAge() {
  return (
    <section className="container-lb py-20 lg:py-28">
      <SectionHeading eyebrow="Shop by Age" title="Growing Up in Style" subtitle="Find the perfect fit for every stage — from tiny toes to big-kid adventures." align="center" />
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {ageCards.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
          >
            <Link
              to={`/shop?age=${a.id}`}
              className={cn('group relative flex flex-col overflow-hidden rounded-[999px_999px_32px_32px] p-3 pb-6 transition-transform duration-500 hover:-translate-y-2', a.bg)}
            >
              <div className="aspect-[3/4] overflow-hidden rounded-[999px_999px_24px_24px]">
                <SmartImage src={a.image} alt={`Kids aged ${a.label}`} className="h-full w-full" imgClassName="transition-transform duration-[1200ms] group-hover:scale-110" />
              </div>
              <div className="mt-5 text-center">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-ink-soft">{a.title}</p>
                <p className="mt-1 font-display text-2xl sm:text-3xl">{a.label}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink">
                  Shop now <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
