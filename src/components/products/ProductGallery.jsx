import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { cn } from '../../utils/format'

export default function ProductGallery({ images, name, badges }) {
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')
  const [loaded, setLoaded] = useState({})

  const go = (d) => setIndex((i) => (i + d + images.length) % images.length)

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {images.length > 1 && (
        <div className="no-scrollbar flex gap-3 overflow-x-auto md:w-20 md:flex-col md:overflow-visible">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setIndex(i)}
              aria-label={`View image ${i + 1} of ${images.length}`}
              aria-current={index === i}
              className={cn('relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-2xl transition-all duration-300', index === i ? 'ring-2 ring-ink ring-offset-2 ring-offset-cream' : 'opacity-60 hover:opacity-100')}
            >
              <img src={src.replace('w=900', 'w=200')} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}

      <div
        className="group relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden rounded-[32px] bg-cream-deep"
        onMouseEnter={() => setZoom(true)}
        onMouseLeave={() => setZoom(false)}
        onMouseMove={onMove}
      >
        {!loaded[index] && <div className="skeleton absolute inset-0" aria-hidden />}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.img
            key={images[index]}
            src={images[index]}
            alt={`${name} — image ${index + 1}`}
            onLoad={() => setLoaded((l) => ({ ...l, [index]: true }))}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div
          aria-hidden
          className={cn('pointer-events-none absolute inset-0 hidden bg-cover bg-no-repeat transition-opacity duration-300 md:block', zoom ? 'opacity-100' : 'opacity-0')}
          style={{ backgroundImage: `url(${images[index].replace('w=900', 'w=1600')})`, backgroundPosition: origin, backgroundSize: '220%' }}
        />
        <div className="absolute left-4 top-4 flex flex-col gap-2">{badges}</div>
        <span className="absolute bottom-4 right-4 hidden items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold opacity-100 transition-opacity group-hover:opacity-0 md:inline-flex">
          <ZoomIn className="h-3.5 w-3.5" /> Hover to zoom
        </span>
        {images.length > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-soft md:hidden"><ChevronLeft className="h-4 w-4" /></button>
            <button onClick={() => go(1)} aria-label="Next image" className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-soft md:hidden"><ChevronRight className="h-4 w-4" /></button>
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5 md:hidden">
              {images.map((_, i) => <span key={i} className={cn('h-1.5 rounded-full bg-white transition-all', i === index ? 'w-6' : 'w-1.5 opacity-60')} />)}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
