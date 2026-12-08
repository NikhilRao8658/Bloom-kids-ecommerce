import { Star } from 'lucide-react'
import { cn } from '../../utils/format'

export default function Stars({ rating = 0, size = 14, className, showValue = false, count }) {
  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div className="flex items-center gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((i) => {
          const fill = Math.max(0, Math.min(1, rating - (i - 1)))
          return (
            <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
              <Star className="absolute inset-0 text-peach/40" style={{ width: size, height: size }} strokeWidth={1.5} />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star className="fill-peach-deep text-peach-deep" style={{ width: size, height: size }} strokeWidth={1.5} />
              </span>
            </span>
          )
        })}
      </div>
      {showValue && <span className="text-xs font-semibold text-ink">{rating.toFixed(1)}</span>}
      {count != null && <span className="text-xs text-muted">({count})</span>}
    </div>
  )
}
