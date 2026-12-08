import { AnimatePresence, motion } from 'motion/react'
import { Heart } from 'lucide-react'
import { useWishlist } from '../../context/WishlistContext'
import { cn } from '../../utils/format'

export default function WishlistButton({ product, className, size = 'md' }) {
  const { has, toggle } = useWishlist()
  const active = has(product.id)
  const dim = size === 'lg' ? 'h-14 w-14' : 'h-10 w-10'
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.85 }}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggle(product)
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      className={cn(/\babsolute\b/.test(className ?? '') ? '' : 'relative', 'grid place-items-center rounded-full bg-white/90 backdrop-blur transition-colors hover:bg-white', dim, className)}
    >
      <motion.span key={String(active)} initial={{ scale: active ? 0.4 : 1 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 14 }}>
        <Heart className={cn(size === 'lg' ? 'h-5 w-5' : 'h-[18px] w-[18px]', 'transition-colors', active ? 'fill-[#E86A86] text-[#E86A86]' : 'text-ink')} strokeWidth={1.8} />
      </motion.span>
      <AnimatePresence>
        {active && (
          <motion.span
            key="burst"
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#E86A86]"
            initial={{ scale: 0.6, opacity: 0.9 }}
            animate={{ scale: 1.6, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  )
}
