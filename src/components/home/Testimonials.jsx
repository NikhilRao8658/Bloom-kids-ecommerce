import { motion } from 'motion/react'
import { Quote } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import Stars from '../common/Stars'
import { testimonials } from '../../data/testimonials'
import { cn } from '../../utils/format'

const bgs = ['bg-blush', 'bg-white', 'bg-sage/60']

export default function Testimonials() {
  return (
    <section className="bg-cream-deep/60 py-20 lg:py-28">
      <div className="container-lb">
        <SectionHeading eyebrow="Happy Parents" title="Words from Our Little Bloom Family" align="center" />
        <div className="grid gap-6 md:grid-cols-3 md:items-start">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 50, rotate: i === 0 ? -2 : i === 2 ? 2 : 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className={cn('relative flex flex-col rounded-[32px] p-8 shadow-soft', bgs[i], i === 1 && 'md:mt-10')}
            >
              <Quote className="h-9 w-9 fill-peach/60 text-peach" aria-hidden />
              <Stars rating={t.rating} size={16} className="mt-5" />
              <blockquote className="mt-4 flex-1 font-display text-xl leading-relaxed text-ink">“{t.review}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-ink/10 pt-6">
                <img src={t.avatar} alt="" className="h-12 w-12 rounded-full object-cover ring-4 ring-white" loading="lazy" />
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-ink-soft">{t.location} · bought {t.product}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
