import { formatPrice } from '../../utils/format'
import { cn } from '../../utils/format'

export default function Price({ price, discountPrice, size = 'md', className, hideMrp = false }) {
  const off = Math.round(((price - discountPrice) / price) * 100)
  const big = size === 'lg'
  return (
    <div className={cn('flex flex-wrap items-baseline gap-x-2 gap-y-1', className)}>
      <span className={cn('font-semibold text-ink', big ? 'text-3xl' : 'text-[15px]')}>{formatPrice(discountPrice)}</span>
      {!hideMrp && discountPrice < price && (
        <>
          <span className={cn('text-muted line-through', big ? 'text-lg' : 'text-xs')}>{formatPrice(price)}</span>
          {big && <span className="rounded-full bg-sage/60 px-2.5 py-1 text-xs font-bold text-ink">{off}% OFF</span>}
        </>
      )}
    </div>
  )
}
