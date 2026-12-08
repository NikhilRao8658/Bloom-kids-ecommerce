import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Button from '../common/Button'
import Reveal from '../common/Reveal'
import { siteImages } from '../../data/categories'

export default function PromoBanner() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%'])
  return (
    <section ref={ref} className="container-lb py-10 lg:py-16">
      <div className="relative overflow-hidden rounded-[36px] bg-blush lg:rounded-[48px]">
        <div className="grid items-stretch lg:grid-cols-2">
          <div className="relative z-10 flex flex-col justify-center px-7 py-14 sm:px-12 lg:px-16 lg:py-24">
            <span className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-peach/40" aria-hidden />
            <span className="pointer-events-none absolute right-10 top-10 h-5 w-5 rounded-full bg-sage animate-float" aria-hidden />
            <Reveal className="relative"><p className="eyebrow">The Adventure Edit</p></Reveal>
            <Reveal delay={0.08} className="relative">
              <h2 className="mt-4 text-4xl font-medium leading-[1.05] sm:text-5xl lg:text-6xl">Made for Little <em className="font-normal text-peach-deep">Adventures</em></h2>
            </Reveal>
            <Reveal delay={0.16} className="relative">
              <p className="mt-5 max-w-md text-lg text-ink-soft">Comfortable, playful and adorable styles for every day.</p>
            </Reveal>
            <Reveal delay={0.24} className="relative">
              <Button to="/shop?collection=summer-edit" size="lg" className="mt-8">Explore Collection <ArrowRight className="h-4 w-4" /></Button>
            </Reveal>
          </div>
          <div className="relative min-h-[360px] overflow-hidden lg:min-h-[560px]">
            <motion.img
              style={{ y }}
              src={siteImages.promo}
              alt="Two sisters in cosy dresses reading together in a sunlit meadow"
              loading="lazy"
              className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-blush via-transparent to-transparent lg:bg-gradient-to-r lg:from-blush/90" />
          </div>
        </div>
      </div>
    </section>
  )
}
