import { getVariantStock } from '../../data/products'
import { cn } from '../../utils/format'

export default function SizeSelector({ product, color, selected, onSelect, error }) {
  return (
    <div role="radiogroup" aria-label="Size" className="flex flex-wrap gap-2">
      {product.sizes.map((s) => {
        const stock = color ? getVariantStock(product, color, s) : 1
        const out = stock === 0
        const active = selected === s
        return (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={out}
            onClick={() => onSelect(s)}
            className={cn(
              'relative min-w-[64px] rounded-full border px-4 py-2.5 text-sm font-medium transition-all duration-300',
              active ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink',
              out && 'cursor-not-allowed border-dashed text-muted/60 line-through hover:border-line',
              error && !selected && 'border-rose-300',
            )}
          >
            {s}
            {!out && stock <= 3 && color && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-peach-deep ring-2 ring-white" title="Low stock" />}
          </button>
        )
      })}
    </div>
  )
}
