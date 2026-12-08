import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
// eslint-disable-next-line no-unused-vars
import { ShoppingBag, Zap, Truck, RotateCcw, ShieldCheck, Ruler, MapPin, CheckCircle2, XCircle, Package } from 'lucide-react'
import Breadcrumb from '../components/common/Breadcrumb'
import Button from '../components/common/Button'
import Stars from '../components/common/Stars'
import Price from '../components/common/Price'
import Accordion from '../components/common/Accordion'
import QuantitySelector from '../components/common/QuantitySelector'
import EmptyState from '../components/common/EmptyState'
import SectionHeading from '../components/common/SectionHeading'
import ProductGallery from '../components/products/ProductGallery'
import ColorSwatches from '../components/products/ColorSwatches'
import SizeSelector from '../components/products/SizeSelector'
import SizeGuideModal from '../components/products/SizeGuideModal'
import WishlistButton from '../components/products/WishlistButton'
import ProductGrid from '../components/products/ProductGrid'
import { getProductBySlug, getProductById, getVariantStock, discountPercent, products, AGE_GROUPS } from '../data/products'
import { categoryName } from '../data/categories'
import { useCart } from '../context/CartContext'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { formatDate, isValidPincode, cn } from '../utils/format'

// eslint-disable-next-line no-unused-vars
function PincodeChecker() {
  const [pin, setPin] = useState('')
  const [result, setResult] = useState(null)
  const check = (e) => {
    e.preventDefault()
    if (!isValidPincode(pin)) {
      setResult({ ok: false, text: 'Please enter a valid 6-digit pincode' })
      return
    }
    if (pin.startsWith('9')) {
      setResult({ ok: false, text: `Sorry, we don’t deliver to ${pin} yet (demo check)` })
      return
    }
    const days = 3 + (Number(pin.slice(-1)) % 3)
    const d = new Date()
    d.setDate(d.getDate() + days)
    setResult({ ok: true, text: `Delivery to ${pin} by ${formatDate(d.toISOString(), { weekday: 'short', day: 'numeric', month: 'short' })} · COD available` })
  }
  return (
    <form onSubmit={check} noValidate className="rounded-3xl border border-line bg-white p-5">
      <p className="flex items-center gap-2 text-sm font-semibold"><MapPin className="h-4 w-4 text-peach-deep" /> Check delivery</p>
      <div className="mt-3 flex gap-2">
        <label htmlFor="pincode" className="sr-only">Pincode</label>
        <input id="pincode" inputMode="numeric" maxLength={6} value={pin} onChange={(e) => { setPin(e.target.value.replace(/\D/g, '')); setResult(null) }} placeholder="Enter pincode" className="input-lb !rounded-full" />
        <Button type="submit" variant="outline" className="shrink-0">Check</Button>
      </div>
      <AnimatePresence mode="wait">
        {result && (
          <motion.p key={result.text} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className={cn('mt-3 flex items-start gap-2 text-xs font-medium', result.ok ? 'text-sage-deep' : 'text-rose-600')}>
            {result.ok ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <XCircle className="h-4 w-4 shrink-0" />} {result.text}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  )
}

function ProductView({ product }) {
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [color, setColor] = useState(product.colors[0].name)
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : null)
  const [qty, setQty] = useState(1)
  const [sizeError, setSizeError] = useState(false)
  const [guide, setGuide] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  const stock = size ? getVariantStock(product, color, size) : null
  const colorStock = product.variants.filter((v) => v.color === color).reduce((a, v) => a + v.stock, 0)
  const soldOut = product.stock === 0
  // eslint-disable-next-line no-unused-vars
  const off = discountPercent(product)

  const selectColor = (c) => {
    setColor(c)
    if (size && getVariantStock(product, c, size) === 0) setSize(null)
    setQty(1)
  }
  const selectSize = (s) => {
    setSize(s)
    setSizeError(false)
    setQty((q) => Math.min(q, getVariantStock(product, color, s) || 1))
  }

  const add = (buyNow = false) => {
    if (!size) {
      setSizeError(true)
      document.getElementById('size-picker')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    const ok = addItem(product, { color, size, qty }, { openDrawer: !buyNow, silent: buyNow })
    if (!ok) return
    if (buyNow) navigate('/checkout')
    else {
      setJustAdded(true)
      setTimeout(() => setJustAdded(false), 1800)
    }
  }

  const ageLabel = AGE_GROUPS.find((a) => a.id === product.ageGroup)?.label

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ProductGallery
            images={product.images}
            name={product.name}
            badges={
              <>
                {product.isNew && <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">New</span>}
                {product.isBestSeller && <span className="rounded-full bg-sage px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">Best Seller</span>}
              </>
            }
          />
        </div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: categoryName(product.category), to: `/shop?category=${product.category}` }, { label: product.name }]} />
          <p className="eyebrow mt-6">{categoryName(product.category)} · {ageLabel}</p>
          <h1 className="mt-3 text-4xl font-medium leading-tight sm:text-5xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3">
            <Stars rating={product.rating} size={16} showValue />
            <a href="#details" className="text-sm text-ink-soft underline-offset-4 hover:underline">{product.reviewsCount} reviews</a>
          </div>
          <Price price={product.price} discountPrice={product.discountPrice} size="lg" className="mt-6" hideMrp />
          {/* <p className="mt-1 text-xs text-muted">MRP inclusive of all taxes · You save {off}%</p> */}
          <p className="mt-6 leading-relaxed text-ink-soft">{product.description}</p>

          <div className="mt-8 space-y-7 border-t border-line pt-7">
            <div className="hidden">
              <p className="label-lb">Colour: <span className="normal-case tracking-normal text-ink">{color}</span></p>
              <ColorSwatches colors={product.colors} selected={color} onSelect={selectColor} size="lg" label={false} />
            </div>
            <div id="size-picker">
              <div className="mb-1.5 flex items-center justify-between">
                <p className="label-lb !mb-0">Size {size && <span className="normal-case tracking-normal text-ink">: {size}</span>}</p>
                <button type="button" onClick={() => setGuide(true)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-soft underline-offset-4 hover:text-ink hover:underline">
                  <Ruler className="h-3.5 w-3.5" /> Size guide
                </button>
              </div>
              <div className="mt-2">
                <SizeSelector product={product} color={color} selected={size} onSelect={selectSize} error={sizeError} />
              </div>
              <AnimatePresence>
                {sizeError && (
                  <motion.p initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: [0, -6, 6, -3, 0] }} exit={{ opacity: 0 }} role="alert" className="mt-3 text-sm font-medium text-rose-600">
                    Please select a size before adding to bag
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2 text-sm" aria-live="polite">
              <Package className="h-4 w-4 text-ink-soft" />
              {soldOut ? (
                <span className="font-semibold text-rose-600">Currently sold out</span>
              ) : stock == null ? (
                <span className={colorStock > 0 ? 'text-sage-deep font-medium' : 'text-rose-600 font-medium'}>{colorStock > 0 ? 'In stock — select a size' : 'This colour is sold out'}</span>
              ) : stock === 0 ? (
                <span className="font-medium text-rose-600">Out of stock in this size</span>
              ) : stock <= 3 ? (
                <span className="font-semibold text-peach-deep">Only {stock} left — order soon</span>
              ) : (
                <span className="font-medium text-sage-deep">In stock · ready to ship</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <QuantitySelector value={qty} onChange={setQty} max={stock || 1} />
              <Button onClick={() => add(false)} size="lg" disabled={soldOut} className="min-w-[200px] flex-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={justAdded ? 'y' : 'n'} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} className="inline-flex items-center gap-2">
                    {justAdded ? <><CheckCircle2 className="h-4 w-4" /> Added to Bag</> : <><ShoppingBag className="h-4 w-4" /> {soldOut ? 'Sold Out' : 'Add to Bag'}</>}
                  </motion.span>
                </AnimatePresence>
              </Button>
              <WishlistButton product={product} size="lg" className="border border-line" />
            </div>
            <Button onClick={() => add(true)} size="lg" variant="peach" disabled={soldOut} className="w-full">
              <Zap className="h-4 w-4" /> Buy Now
            </Button>

            {/* Delivery check & perks hidden
            <PincodeChecker />

            <ul className="grid grid-cols-3 gap-3 text-center text-[11px] font-medium text-ink-soft">
              {[[Truck, 'Free shipping over ₹1,499'], [RotateCcw, '15-day easy returns'], [ShieldCheck, 'Skin-safe fabrics']].map(([Icon, t]) => (
                <li key={t} className="flex flex-col items-center gap-2 rounded-2xl bg-white/70 p-3"><Icon className="h-5 w-5 text-ink" />{t}</li>
              ))}
            </ul>
            */}

            <div id="details">
              <Accordion
                items={[
                  { title: 'Product Details', content: (
                    <ul className="list-disc space-y-1.5 pl-4">
                      <li>{product.material}</li>
                      <li>Suitable for ages {ageLabel?.replace(' Years', '')} years</li>
                      <li>Available colours: {product.colors.map((c) => c.name).join(', ')}</li>
                      <li>Style code: LB{String(product.id).padStart(3, '0')}</li>
                    </ul>
                  ) },
                  { title: 'Fabric & Care', content: 'Machine wash cold with similar colours on a gentle cycle. Do not bleach. Tumble dry low or line dry in shade. Warm iron on reverse if needed. All dyes are AZO-free and tested for sensitive skin.' },
                  // { title: 'Shipping & Returns', content: 'Free standard shipping on orders above ₹1,499 (₹99 otherwise), delivered in 3–5 business days. Express delivery in 1–2 days for ₹199. Easy 15-day returns and exchanges on unworn items with tags attached. (Demo store — no real orders are shipped.)' },
                  { title: `Reviews (${product.reviewsCount})`, content: (
                    <div className="space-y-4">
                      <Stars rating={product.rating} showValue count={product.reviewsCount} />
                      <blockquote className="rounded-2xl bg-white p-4">“Lovely quality and the colour is exactly as pictured. Fits true to size.” <span className="mt-1 block text-xs text-muted">— Verified buyer</span></blockquote>
                      <blockquote className="rounded-2xl bg-white p-4">“So soft! Survived many washes and still looks new.” <span className="mt-1 block text-xs text-muted">— Verified buyer</span></blockquote>
                    </div>
                  ) },
                ]}
              />
            </div>
          </div>
        </motion.div>
      </div>
      <SizeGuideModal open={guide} onClose={() => setGuide(false)} />
    </>
  )
}

export default function ProductDetails() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)
  const { ids: recentIds, track } = useRecentlyViewed()
  useDocumentTitle(product?.name ?? 'Product not found')

  useEffect(() => {
    if (product) track(product.id)
  }, [product, track])

  const related = useMemo(() => {
    if (!product) return []
    return products
      .filter((p) => p.id !== product.id)
      .map((p) => ({ p, score: (p.category === product.category ? 3 : 0) + (p.ageGroup === product.ageGroup ? 2 : 0) + (p.gender === product.gender ? 1 : 0) + (p.collection === product.collection ? 1 : 0) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((x) => x.p)
  }, [product])

  const recent = recentIds.filter((id) => id !== product?.id).map(getProductById).filter(Boolean).slice(0, 4)

  if (!product) {
    return <div className="container-lb"><EmptyState icon={ShoppingBag} title="We couldn’t find that product" text="It may have sold out or moved. Explore our latest styles instead." action={{ to: '/shop', label: 'Browse the shop' }} /></div>
  }

  return (
    <div className="container-lb pb-10 pt-8 lg:pt-12">
      <ProductView key={product.id} product={product} />
      <section className="mt-28">
        <SectionHeading eyebrow="Complete the Look" title="You May Also Love" action={{ label: 'Shop similar', to: `/shop?category=${product.category}` }} />
        <ProductGrid products={related} />
      </section>
      {recent.length > 0 && (
        <section className="mt-24">
          <SectionHeading eyebrow="Your History" title="Recently Viewed" />
          <ProductGrid products={recent} />
        </section>
      )}
    </div>
  )
}
