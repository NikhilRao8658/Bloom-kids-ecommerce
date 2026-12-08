import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag } from 'lucide-react'
import Modal from '../common/Modal'
import SmartImage from '../common/SmartImage'
import Price from '../common/Price'
import Button from '../common/Button'
import ColorSwatches from './ColorSwatches'
import SizeSelector from './SizeSelector'
import { useUI } from '../../context/UIContext'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { getVariantStock } from '../../data/products'

function QuickAddBody({ product, initialColor, fromWishlist, onDone }) {
  const { addItem } = useCart()
  const { remove } = useWishlist()
  const [color, setColor] = useState(initialColor ?? product.colors[0].name)
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : null)
  const [error, setError] = useState(false)
  const stock = size ? getVariantStock(product, color, size) : null

  const handleColor = (c) => {
    setColor(c)
    if (size && getVariantStock(product, c, size) === 0) setSize(null)
  }

  const add = () => {
    if (!size) {
      setError(true)
      return
    }
    if (addItem(product, { color, size, qty: 1 })) {
      if (fromWishlist) remove(product.id)
      onDone()
    }
  }

  return (
    <div className="grid gap-6 sm:grid-cols-[200px_1fr]">
      <SmartImage src={product.images[0]} alt={product.name} className="aspect-[3/4] rounded-2xl" />
      <div className="flex flex-col">
        <h4 className="font-display text-xl leading-snug">{product.name}</h4>
        <Price price={product.price} discountPrice={product.discountPrice} className="mt-2" />
        <div className="mt-5 hidden">
          <p className="label-lb">Colour — <span className="normal-case tracking-normal text-ink">{color}</span></p>
          <ColorSwatches colors={product.colors} selected={color} onSelect={handleColor} size="lg" label={false} />
        </div>
        <div className="mt-5">
          <p className="label-lb">Size</p>
          <SizeSelector product={product} color={color} selected={size} onSelect={(s) => { setSize(s); setError(false) }} error={error} />
          {error && <p className="mt-2 text-xs font-medium text-rose-500" role="alert">Please select a size to continue</p>}
          {stock != null && stock > 0 && stock <= 3 && <p className="mt-2 text-xs font-medium text-peach-deep">Hurry — only {stock} left in this size</p>}
        </div>
        <Button onClick={add} className="mt-6 w-full"><ShoppingBag className="h-4 w-4" /> Add to Bag</Button>
        <Link to={`/product/${product.slug}`} onClick={onDone} className="mt-4 inline-flex items-center gap-1.5 self-center text-xs font-semibold uppercase tracking-wider text-ink-soft hover:text-ink">
          View full details <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )
}

export default function QuickAddModal() {
  const { quickAddProduct, setQuickAddProduct } = useUI()
  const close = () => setQuickAddProduct(null)
  return (
    <Modal open={!!quickAddProduct} onClose={close} title={quickAddProduct?.fromWishlist ? 'Move to Bag' : 'Quick Add'} size="lg">
      {quickAddProduct && (
        <QuickAddBody key={quickAddProduct.product.id} product={quickAddProduct.product} initialColor={quickAddProduct.color} fromWishlist={quickAddProduct.fromWishlist} onDone={close} />
      )}
    </Modal>
  )
}
