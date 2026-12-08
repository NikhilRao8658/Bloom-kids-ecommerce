import { memo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ShoppingBag, Plus } from 'lucide-react'
import SmartImage from '../common/SmartImage'
import Stars from '../common/Stars'
import Price from '../common/Price'
import WishlistButton from './WishlistButton'
// eslint-disable-next-line no-unused-vars
import ColorSwatches from './ColorSwatches'
import { useUI } from '../../context/UIContext'
import { discountPercent } from '../../data/products'
import { cn } from '../../utils/format'

function ProductCard({ product, showRating = false, index = 0 }) {
  const { setQuickAddProduct } = useUI()
  // eslint-disable-next-line no-unused-vars
  const [color, setColor] = useState(product.colors[0].name)
  const off = discountPercent(product)
  const soldOut = product.stock === 0
  const secondary = product.images[1]

  const openQuickAdd = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setQuickAddProduct({ product, color })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.07 }}
      className="group relative"
    >
      <Link to={`/product/${product.slug}`} className="block" aria-label={product.name}>
        <div className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-cream-deep">
          <SmartImage
            src={product.images[0]}
            alt={product.name}
            className="absolute inset-0"
            imgClassName={cn('transition-all duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]', secondary && 'group-hover:opacity-0')}
          />
          {secondary && (
            <SmartImage
              src={secondary}
              alt=""
              aria-hidden
              className="absolute inset-0 !bg-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              imgClassName="scale-[1.07] transition-transform duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-100"
            />
          )}

          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.isNew && <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-ink shadow-sm">New</span>}
            {off > 0 && !soldOut && <span className="rounded-full bg-peach px-2.5 py-1 text-[10px] font-bold tracking-wider text-ink">-{off}%</span>}
            {soldOut && <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">Sold out</span>}
          </div>

          <WishlistButton product={product} className="absolute right-3 top-3 shadow-sm" />

          {!soldOut && (
            <>
              <button
                type="button"
                onClick={openQuickAdd}
                className="absolute inset-x-3 bottom-3 hidden translate-y-[130%] items-center justify-center gap-2 rounded-full bg-white/95 py-3 text-xs font-bold uppercase tracking-[0.16em] text-ink opacity-0 shadow-soft backdrop-blur transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:bg-ink hover:text-white group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100 md:flex"
              >
                <ShoppingBag className="h-4 w-4" /> Quick Add
              </button>
              <button
                type="button"
                onClick={openQuickAdd}
                aria-label={`Quick add ${product.name}`}
                className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-soft md:hidden"
              >
                <Plus className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </Link>

      <div className="mt-4 space-y-2 px-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-sans text-[15px] font-medium leading-snug text-ink">
            <Link to={`/product/${product.slug}`} className="link-underline">{product.name}</Link>
          </h3>
        </div>
        {showRating && <Stars rating={product.rating} count={product.reviewsCount} size={13} />}
        <Price price={product.price} discountPrice={product.discountPrice} />
        {/* <ColorSwatches colors={product.colors} selected={color} onSelect={setColor} /> */}
      </div>
    </motion.article>
  )
}

export default memo(ProductCard)
