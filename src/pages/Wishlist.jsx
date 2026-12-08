import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Heart, ShoppingBag, X } from 'lucide-react'
import Breadcrumb from '../components/common/Breadcrumb'
import EmptyState from '../components/common/EmptyState'
import SmartImage from '../components/common/SmartImage'
import Price from '../components/common/Price'
import Button from '../components/common/Button'
import { useWishlist } from '../context/WishlistContext'
import { useUI } from '../context/UIContext'
import { getProductById } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Wishlist() {
  useDocumentTitle('Wishlist')
  const { ids, remove } = useWishlist()
  const { setQuickAddProduct } = useUI()
  const items = ids.map(getProductById).filter(Boolean)

  return (
    <div className="container-lb pt-8 lg:pt-12">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]} />
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-4xl font-medium sm:text-5xl">My Wishlist <span className="font-sans text-xl text-muted">({items.length})</span></h1>
        {items.length > 0 && <p className="text-sm text-ink-soft">Saved in this browser · choose a size to move items to your bag</p>}
      </div>

      {items.length === 0 ? (
        <EmptyState icon={Heart} title="Your wishlist is waiting" text="Tap the heart on anything you love and it will be saved right here for later." action={{ to: '/shop', label: 'Discover Styles' }} />
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          <AnimatePresence>
            {items.map((p) => (
              <motion.li key={p.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4 }} className="group relative">
                <Link to={`/product/${p.slug}`} className="block overflow-hidden rounded-[22px]">
                  <SmartImage src={p.images[0]} alt={p.name} className="aspect-[3/4]" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                </Link>
                <button onClick={() => remove(p.id)} aria-label={`Remove ${p.name} from wishlist`} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm transition hover:rotate-90 hover:bg-white">
                  <X className="h-4 w-4" />
                </button>
                <div className="mt-4 px-1">
                  <Link to={`/product/${p.slug}`} className="text-[15px] font-medium hover:underline">{p.name}</Link>
                  <Price price={p.price} discountPrice={p.discountPrice} className="mt-1.5" />
                  <Button
                    size="sm"
                    variant={p.stock === 0 ? 'ghost' : 'primary'}
                    disabled={p.stock === 0}
                    className="mt-4 w-full"
                    onClick={() => setQuickAddProduct({ product: p, color: p.colors[0].name, fromWishlist: true })}
                  >
                    <ShoppingBag className="h-3.5 w-3.5" /> {p.stock === 0 ? 'Sold Out' : 'Move to Bag'}
                  </Button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  )
}
