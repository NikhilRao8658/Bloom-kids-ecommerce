import { cn } from '../../utils/format'

export default function ColorSwatches({ colors, selected, onSelect, size = 'sm', label = true }) {
  const dim = size === 'lg' ? 'h-9 w-9' : 'h-5 w-5'
  return (
    <div className="flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Colour">
      {colors.map((c) => {
        const active = selected === c.name
        return (
          <button
            key={c.name}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={c.name}
            title={c.name}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              onSelect?.(c.name)
            }}
            className={cn('relative rounded-full p-[3px] transition-all duration-300', active ? 'ring-[1.5px] ring-ink' : 'ring-1 ring-transparent hover:ring-line')}
          >
            <span className={cn('block rounded-full border border-ink/10', dim)} style={{ backgroundColor: c.hex }} />
          </button>
        )
      })}
      {label && size === 'lg' && selected && <span className="ml-1 text-sm text-ink-soft">{selected}</span>}
    </div>
  )
}
