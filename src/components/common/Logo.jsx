import { Link } from 'react-router-dom'
import { cn } from '../../utils/format'

export function BloomMark({ className }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <g transform="translate(20 20)">
        {[0, 72, 144, 216, 288].map((r, i) => (
          <ellipse key={r} cy="-9.5" rx="5.2" ry="8" transform={`rotate(${r})`} fill={['#F8DDE3', '#F5B99C', '#B8D8C0', '#F8DDE3', '#F5B99C'][i]} stroke="#292929" strokeWidth="1.2" />
        ))}
        <circle r="4.6" fill="#292929" />
        <circle r="1.6" cx="-1.2" cy="-1.2" fill="#FFF8EF" />
      </g>
    </svg>
  )
}

export default function Logo({ className, light = false }) {
  return (
    <Link to="/" aria-label="LITTLE BLOOM home" className={cn('group inline-flex items-center gap-2', className)}>
      <BloomMark className="h-9 w-9 transition-transform duration-700 group-hover:rotate-[72deg]" />
      <span className={cn('flex flex-col leading-none', light ? 'text-white' : 'text-ink')}>
        <span className="font-display text-[1.3rem] font-semibold tracking-[0.14em]">LITTLE</span>
        <span className="text-[0.62rem] font-semibold tracking-[0.62em] opacity-80">BLOOM</span>
      </span>
    </Link>
  )
}
