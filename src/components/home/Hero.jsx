import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import { ArrowRight, Star, Sparkles } from 'lucide-react'
import Button from '../common/Button'
import SplitText from '../common/SplitText'
import { BloomMark } from '../common/Logo'
import { siteImages } from '../../data/categories'

const EASE = [0.22, 1, 0.36, 1]

function Flower({ className, color = '#F5B99C' }) {
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden>
      <g transform="translate(30 30)">
        {[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} cy="-13" rx="8" ry="12" transform={`rotate(${r})`} fill={color} />)}
        <circle r="7" fill="#FFF8EF" />
      </g>
    </svg>
  )
}

function Squiggle({ className }) {
  return (
    <svg viewBox="0 0 120 30" className={className} fill="none" aria-hidden>
      <motion.path
        d="M2 15c10-14 20-14 30 0s20 14 30 0 20-14 30 0 16 12 26 2"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.9 }}
      />
    </svg>
  )
}

const AVATARS = ['1438761681033-6461ffad8d80', '1494790108377-be9c29b29330', '1500648767791-00dcc994a43e', '1508214751196-bcfd4ca60f91']

export default function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '14%'])
  const shapesY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60])

  return (
    <section ref={ref} className="relative overflow-hidden pb-16 pt-6 lg:pb-24 lg:pt-4">
      <div className="pointer-events-none absolute -left-40 top-10 h-[460px] w-[460px] rounded-full bg-blush/70 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[380px] w-[380px] rounded-full bg-sage/40 blur-3xl" aria-hidden />

      <div className="container-lb relative grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <motion.div style={{ y: textY }} className="relative z-10 order-2 lg:order-1">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-xs font-semibold tracking-wide text-ink-soft backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-peach-deep" /> New Season · Summer Edit 2026
          </motion.p>

          <h1 className="text-[3.3rem] font-medium leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[6rem] xl:text-[6.8rem]">
            <SplitText text={'Little Styles,\nBig Smiles!'} delay={0.25} />
          </h1>
          <Squiggle className="mt-3 h-6 w-36 text-peach lg:h-7 lg:w-44" />

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft sm:text-xl"
          >
            Discover adorable outfits made for every little adventure.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button to="/shop" size="lg">Shop Collection <ArrowRight className="h-4 w-4" /></Button>
            <Button to="/shop?new=1&sort=newest" size="lg" variant="outline">Explore New Arrivals</Button>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1.15 }} className="mt-10 flex items-center gap-5">
            <div className="flex -space-x-3">
              {AVATARS.map((id) => (
                <img key={id} src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=96&h=96&q=70`} alt="" className="h-10 w-10 rounded-full border-2 border-cream object-cover" />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-sm font-semibold"><Star className="h-4 w-4 fill-peach-deep text-peach-deep" /> 4.9/5</div>
              <p className="text-xs text-ink-soft">Loved by 25,000+ happy parents</p>
            </div>
          </motion.div>
        </motion.div>

        <div className="relative order-1 mx-auto w-full max-w-[560px] lg:order-2 lg:max-w-none">
          <motion.div
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: EASE }}
            className="relative aspect-[4/5] overflow-hidden rounded-b-[48px] rounded-t-[999px] bg-blush shadow-lift sm:aspect-[5/6] lg:aspect-[4/5]"
          >
            <motion.img
              style={{ y: imgY }}
              src={siteImages.hero}
              alt="Three happy children in colourful casual outfits sitting together and laughing"
              className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover object-center"
              fetchPriority="high"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -40, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.9 }}
            className="absolute -left-2 bottom-10 w-[140px] rounded-3xl bg-white p-2.5 shadow-lift sm:-left-10 sm:w-[190px]"
          >
            <div className="aspect-square overflow-hidden rounded-2xl">
              <img src={siteImages.heroInset} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="px-1.5 pb-1 pt-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-peach-deep">Trending</p>
              <p className="font-display text-sm leading-tight sm:text-base">Everyday Tees</p>
            </div>
          </motion.div>

          {/* 20% OFF badge hidden
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.1 }}
            className="absolute -right-1 top-14 grid h-24 w-24 place-items-center rounded-full bg-sage text-center shadow-soft sm:right-0 sm:h-28 sm:w-28"
          >
            <motion.div animate={reduce ? {} : { rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }} className="absolute inset-1.5">
              <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
                <defs><path id="heroCirclePath" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                <text fontSize="10.5" fontWeight="600" letterSpacing="3.2" fill="#292929"><textPath href="#heroCirclePath">SOFT · ORGANIC · PLAYFUL · </textPath></text>
              </svg>
            </motion.div>
            <span className="font-display text-xl font-semibold leading-none">20%<br /><span className="font-sans text-[10px] font-bold tracking-widest">OFF</span></span>
          </motion.div>
          */}

          <motion.div style={{ y: shapesY }} className="pointer-events-none absolute inset-0" aria-hidden>
            <Flower className="absolute -top-4 left-6 h-14 w-14 animate-float" />
            <Flower className="absolute -right-4 bottom-32 h-10 w-10 animate-float-slow" color="#F8DDE3" />
            <span className="absolute left-[-14px] top-1/3 h-6 w-6 rounded-full bg-peach animate-float-slow" />
            <span className="absolute -bottom-3 right-12 h-4 w-4 rounded-full bg-ink/80 animate-float" />
            <BloomMark className="absolute -bottom-6 left-1/3 h-12 w-12 animate-float-slow" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
