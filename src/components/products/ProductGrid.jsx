import ProductCard from './ProductCard'
import { cn } from '../../utils/format'

export function ProductSkeleton() {
  return (
    <div aria-hidden>
      <div className="skeleton aspect-[3/4] rounded-[22px]" />
      <div className="skeleton mt-4 h-4 w-3/4 rounded-full" />
      <div className="skeleton mt-2 h-4 w-1/3 rounded-full" />
    </div>
  )
}

export default function ProductGrid({ products, showRating, className, loading = false, skeletonCount = 8 }) {
  return (
    <div className={cn('grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-14', className)}>
      {loading
        ? Array.from({ length: skeletonCount }, (_, i) => <ProductSkeleton key={i} />)
        : products.map((p, i) => <ProductCard key={p.id} product={p} showRating={showRating} index={i} />)}
    </div>
  )
}
