import { Minus, Plus } from 'lucide-react'
import { cn } from '../../utils/format'

export default function QuantitySelector({ value, onChange, max = 99, min = 1, size = 'md', className }) {
  const s = size === 'sm' ? 'h-9 w-9' : 'h-12 w-12'
  return (
    <div className={cn('inline-flex items-center rounded-full border border-line bg-white', className)}>
      <button type="button" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(value - 1)} className={cn(s, 'grid place-items-center rounded-full transition hover:bg-cream disabled:opacity-30')}>
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className={cn('min-w-8 text-center text-sm font-semibold tabular-nums')} aria-live="polite">{value}</span>
      <button type="button" aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)} className={cn(s, 'grid place-items-center rounded-full transition hover:bg-cream disabled:opacity-30')}>
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
