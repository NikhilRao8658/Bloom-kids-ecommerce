import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import { Leaf, Heart, Sparkles, Recycle, Truck, RotateCcw, Ruler } from 'lucide-react'
import Breadcrumb from '../components/common/Breadcrumb'
import Reveal from '../components/common/Reveal'
import Button from '../components/common/Button'
import SplitText from '../components/common/SplitText'
import { siteImages } from '../data/categories'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { getLenis } from '../utils/lenis'

const values = [
  { icon: Leaf, title: 'Kind Fabrics', text: 'Organic cotton, AZO-free dyes and soft finishes chosen for sensitive skin.' },
  { icon: Heart, title: 'Made with Love', text: 'Every print is drawn in our Bengaluru studio by parents, for parents.' },
  { icon: Sparkles, title: 'Built for Play', text: 'Reinforced knees, tag-free necks and snaps that little fingers can manage.' },
  { icon: Recycle, title: 'Grow & Pass On', text: 'Durable pieces designed to be handed down — and loved all over again.' },
]

const stats = [['25k+', 'Happy families'], ['120+', 'Original prints'], ['4.9★', 'Average rating'], ['100%', 'Cotton-rich basics']]

export default function About() {
  useDocumentTitle('Our Story')
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => {
      const el = document.querySelector(hash)
      if (!el) return
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(el, { offset: -100 })
      else el.scrollIntoView({ behavior: 'smooth' })
    }, 700)
    return () => clearTimeout(t)
  }, [hash])
  return (
    <div>
      <section className="container-lb pt-8 lg:pt-12">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Our Story' }]} />
        <div className="mt-8 grid items-end gap-10 lg:grid-cols-2">
          <h1 className="text-5xl font-medium leading-[1.02] sm:text-7xl">
            <SplitText text={'Little Moments.\nBig Memories.'} />
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="max-w-lg text-lg leading-relaxed text-ink-soft">
            LITTLE BLOOM began in 2019 with a simple wish: clothes that feel as good as they look, made for the messy, magical business of being little.
          </motion.p>
        </div>
        <Reveal className="mt-12 overflow-hidden rounded-[40px]" y={40}>
          <img src={siteImages.about1} alt="Children playing football together in a misty park" className="aspect-[16/8] w-full object-cover" />
        </Reveal>
      </section>

      <section className="container-lb grid grid-cols-2 gap-6 py-16 lg:grid-cols-4">
        {stats.map(([n, l], i) => (
          <Reveal key={l} delay={i * 0.08} className="rounded-3xl bg-white/70 p-6 text-center">
            <p className="font-display text-5xl">{n}</p>
            <p className="mt-1 text-sm text-ink-soft">{l}</p>
          </Reveal>
        ))}
      </section>

      <section className="container-lb grid items-center gap-12 py-10 lg:grid-cols-2">
        <Reveal className="overflow-hidden rounded-[36px]"><img src={siteImages.about2} alt="A boy laughing as he runs through a garden sprinkler" loading="lazy" className="aspect-[4/5] w-full object-cover" /></Reveal>
        <div>
          <Reveal><p className="eyebrow">What We Believe</p></Reveal>
          <Reveal delay={0.08}><h2 className="mt-4 text-4xl font-medium sm:text-5xl">Every childhood deserves comfort, colour and confidence.</h2></Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={0.1 + i * 0.06} className="rounded-3xl bg-white p-6 shadow-soft">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-blush"><v.icon className="h-5 w-5" /></span>
                <p className="mt-4 font-display text-xl">{v.title}</p>
                <p className="mt-1 text-sm text-ink-soft">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="care" className="container-lb scroll-mt-28 py-16">
        <div className="rounded-[40px] bg-sage/40 p-8 sm:p-12">
          <h2 className="text-3xl font-medium sm:text-4xl">Shipping, Returns & Sizing</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[[Truck, 'Shipping', 'Free standard shipping over ₹1,499 (₹99 below). Express 1–2 day delivery for ₹199 in metro cities.'], [RotateCcw, 'Returns', '15-day easy returns & exchanges on unworn items with tags. Free reverse pickup.'], [Ruler, 'Sizing', 'Our sizes follow age and height. Between sizes? Size up — open any product to view the size guide.']].map(([Icon, t, d]) => (
              <div key={t} className="rounded-3xl bg-white/80 p-6">
                <Icon className="h-6 w-6 text-peach-deep" />
                <p className="mt-3 font-display text-xl">{t}</p>
                <p className="mt-1 text-sm text-ink-soft">{d}</p>
              </div>
            ))}
          </div>
          <Button to="/shop" size="lg" className="mt-10">Shop the Collection</Button>
        </div>
      </section>
    </div>
  )
}
