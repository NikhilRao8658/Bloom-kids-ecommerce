import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ShoppingBag, Trash2, ArrowLeft, ArrowRight, Heart, ShieldCheck } from 'lucide-react'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import QuantitySelector from '../components/common/QuantitySelector'
import EmptyState from '../components/common/EmptyState'
import OrderSummary from '../components/cart/OrderSummary'
import SectionHeading from '../components/common/SectionHeading'
import ProductGrid from '../components/products/ProductGrid'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { getProductById, bestSellers } from '../data/products'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatPrice } from '../utils/format'
import toast from 'react-hot-toast'

export default function Cart() {
  useDocumentTitle('Shopping Bag')
  const { items, updateQty, removeItem, totals } = useCart()
  const { has, toggle } = useWishlist()

  const saveForLater = (it) => {
    const p = getProductById(it.productId)
    if (p && !has(p.id)) toggle(p)
    else toast("Already in your wishlist", { icon: "💗" })
    removeItem(it.key)
  }

  if (items.length === 0) {
    return (
      <div className="container-lb pt-10">
        <EmptyState icon={ShoppingBag} title="Your bag is empty" text="Looks like you haven’t added anything yet. Let’s find something adorable!" action={{ to: '/shop', label: 'Continue Shopping' }} />
        <section className="mt-10">
          <SectionHeading eyebrow="Need inspiration?" title="Parents’ Favourites" />
          <ProductGrid products={bestSellers.slice(0, 4)} showRating />
        </section>
      </div>
    )
  }

  return (
    <div className="container-lb pt-8 lg:pt-12">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shopping Bag' }]} />
      <h1 className="mt-4 text-4xl font-medium sm:text-5xl">Shopping Bag <span className="font-sans text-xl text-muted">({totals.count} {totals.count === 1 ? 'item' : 'items'})</span></h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
        <div>
          <div className="hidden grid-cols-[1fr_140px_120px_100px] gap-4 border-b border-line pb-3 text-xs font-semibold uppercase tracking-wider text-muted md:grid">
            <span>Product</span><span>Quantity</span><span className="text-right">Unit price</span><span className="text-right">Total</span>
          </div>
          <ul className="divide-y divide-line">
            <AnimatePresence initial={false}>
              {items.map((it) => (
                <motion.li
                  key={it.key}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -60, transition: { duration: 0.3 } }}
                  className="grid grid-cols-[96px_1fr] gap-4 py-6 md:grid-cols-[1fr_140px_120px_100px] md:items-center"
                >
                  <div className="contents md:flex md:items-center md:gap-5">
                    <Link to={`/product/${it.slug}`} className="block overflow-hidden rounded-2xl">
                      <img src={it.image} alt={it.name} className="aspect-[3/4] w-24 object-cover transition-transform duration-500 hover:scale-105" />
                    </Link>
                    <div className="min-w-0">
                      <Link to={`/product/${it.slug}`} className="font-medium leading-snug hover:underline">{it.name}</Link>
                      <p className="mt-1 text-sm text-muted">Colour: {it.color} · Size: {it.size}</p>
                      <p className="mt-1 text-sm md:hidden"><strong>{formatPrice(it.price)}</strong> <span className="text-xs text-muted line-through">{formatPrice(it.originalPrice)}</span></p>
                      {it.qty >= it.maxStock && <p className="mt-1 text-xs font-medium text-peach-deep">Max available quantity reached</p>}
                      <div className="mt-3 flex items-center gap-4 text-xs font-semibold text-ink-soft">
                        <button onClick={() => removeItem(it.key)} className="inline-flex items-center gap-1.5 hover:text-rose-600"><Trash2 className="h-3.5 w-3.5" /> Remove</button>
                        <button onClick={() => saveForLater(it)} className="inline-flex items-center gap-1.5 hover:text-ink"><Heart className="h-3.5 w-3.5" /> Save for later</button>
                      </div>
                      <div className="mt-4 flex items-center justify-between md:hidden">
                        <QuantitySelector size="sm" value={it.qty} max={it.maxStock} onChange={(q) => updateQty(it.key, q)} />
                        <span className="font-semibold">{formatPrice(it.price * it.qty)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="hidden md:block"><QuantitySelector size="sm" value={it.qty} max={it.maxStock} onChange={(q) => updateQty(it.key, q)} /></div>
                  <div className="hidden text-right md:block">
                    <p className="text-sm font-medium">{formatPrice(it.price)}</p>
                    <p className="text-xs text-muted line-through">{formatPrice(it.originalPrice)}</p>
                  </div>
                  <p className="hidden text-right font-semibold md:block">{formatPrice(it.price * it.qty)}</p>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <Link to="/shop" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft className="h-4 w-4" /> <span className="link-underline">Continue Shopping</span></Link>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <OrderSummary>
            <Button to="/checkout" size="lg" className="mt-6 w-full">Proceed to Checkout <ArrowRight className="h-4 w-4" /></Button>
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted"><ShieldCheck className="h-4 w-4" /> Demo checkout — no payment is taken</p>
          </OrderSummary>
        </div>
      </div>
    </div>
  )
}
