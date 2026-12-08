import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { ArrowRight, Leaf, Heart, Smile } from 'lucide-react'
import Button from '../common/Button'
import Reveal from '../common/Reveal'
import { siteImages } from '../../data/categories'

const values = [
  [Leaf, 'Organic & kind fabrics'],
  [Heart, 'Designed with love'],
  [Smile, 'Made for real play'],
]

export default function BrandStory() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60])
  return (
    <section ref={ref} className="container-lb py-20 lg:py-32">
      <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="relative mr-4 sm:mr-8">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[40px]" y={40}>
            <img src={siteImages.story} alt="A little girl whispering a secret to her brother" loading="lazy" className="h-full w-full object-cover" />
          </Reveal>
          <motion.div style={{ y }} className="absolute -bottom-10 -right-4 w-[44%] overflow-hidden rounded-[28px] border-[6px] border-cream shadow-lift sm:-right-8">
            <img src={siteImages.storyInset} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </motion.div>
          <div className="absolute -left-3 top-10 rounded-2xl bg-white px-5 py-4 shadow-soft animate-float-slow">
            <p className="font-display text-3xl">Since 2019</p>
            <p className="text-xs text-ink-soft">Dressing little dreamers</p>
          </div>
        </div>
        <div>
          <Reveal><p className="eyebrow">Our Story</p></Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl">
              Little Moments. <br /><em className="font-normal text-peach-deep">Big Memories.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              At LITTLE BLOOM, we believe every childhood deserves comfort, color and confidence. Our thoughtfully selected collections bring together playful designs and everyday comfort for your little ones.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {values.map(([Icon, t]) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl bg-white/70 p-3.5 text-sm font-medium">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush"><Icon className="h-4 w-4" /></span>{t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.3}>
            <Button to="/about" size="lg" variant="outline" className="mt-10">Explore Our Story <ArrowRight className="h-4 w-4" /></Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
