import { AnimatePresence, motion } from 'motion/react'
import { X, Sparkles } from 'lucide-react'
import { useLocalStorage } from '../../hooks/useLocalStorage'

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useLocalStorage('lb_announce_closed', false)
  return (
    <AnimatePresence initial={true}>
      {!dismissed && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative overflow-hidden bg-blush"
        >
          <div className="container-lb flex items-center justify-center gap-2 py-2.5 pr-10 text-center text-[12.5px] font-medium tracking-wide text-ink">
            <Sparkles className="hidden h-3.5 w-3.5 text-peach-deep sm:block" aria-hidden />
            <p>
              <span className="font-display italic">Little Styles, Big Smiles!</span>
              <span className="mx-1.5">Enjoy 20% OFF on your first order —</span>
              <span className="whitespace-nowrap">use code <strong className="rounded-md bg-white/70 px-1.5 py-0.5 font-bold tracking-wider">WELCOME20</strong></span>
            </p>
          </div>
          <button
            onClick={() => setDismissed(true)}
            aria-label="Close announcement"
            className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full transition hover:bg-white/60 sm:right-4"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
