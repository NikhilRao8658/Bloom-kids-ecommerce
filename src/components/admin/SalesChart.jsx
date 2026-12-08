import { useState } from 'react'
import { motion } from 'motion/react'
import { formatPrice } from '../../utils/format'

// Single-series monthly revenue bar chart (custom SVG). One colour, no legend
// (the panel title names the series), recessive grid, hover tooltip and a
// screen-reader table.
const W = 720
const H = 280
const PAD = { top: 16, right: 8, bottom: 30, left: 52 }
const BAR = '#D9825E'
const BAR_ACTIVE = '#B9603E'

const compact = (n) => (n >= 100000 ? `₹${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)}L` : `₹${Math.round(n / 1000)}k`)

export default function SalesChart({ data }) {
  const [hover, setHover] = useState(null)
  const max = Math.ceil(Math.max(...data.map((d) => d.revenue)) / 100000) * 100000
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max)
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom
  const step = innerW / data.length
  const barW = Math.min(30, step * 0.56)
  const y = (v) => PAD.top + innerH - (v / max) * innerH
  const total = data.reduce((a, d) => a + d.revenue, 0)

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <p className="font-display text-3xl">{formatPrice(total)}</p>
        <p className="text-xs text-muted">Revenue, Jan – Dec 2026 (mock data)</p>
      </div>
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Monthly revenue bar chart for 2026">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={PAD.left} x2={W - PAD.right} y1={y(t)} y2={y(t)} stroke="#EDE3D7" strokeWidth="1" strokeDasharray={t === 0 ? undefined : '3 4'} />
              <text x={PAD.left - 10} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#8A817C">{compact(t)}</text>
            </g>
          ))}
          {data.map((d, i) => {
            const cx = PAD.left + step * i + step / 2
            const h = (d.revenue / max) * innerH
            const active = hover === i
            return (
              <g key={d.month} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} tabIndex={0} aria-label={`${d.month}: ${formatPrice(d.revenue)}, ${d.orders} orders`}>
                <rect x={cx - step / 2} y={PAD.top} width={step} height={innerH} fill={active ? '#F8DDE3' : 'transparent'} opacity="0.5" rx="10" />
                <motion.path
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originY: 1, transformBox: 'fill-box' }}
                  d={`M${cx - barW / 2},${y(0)} V${y(0) - h + 4} Q${cx - barW / 2},${y(0) - h} ${cx - barW / 2 + 4},${y(0) - h} H${cx + barW / 2 - 4} Q${cx + barW / 2},${y(0) - h} ${cx + barW / 2},${y(0) - h + 4} V${y(0)} Z`}
                  fill={active ? BAR_ACTIVE : BAR}
                />
                <text x={cx} y={H - 10} textAnchor="middle" fontSize="11" fill={active ? '#292929' : '#8A817C'} fontWeight={active ? 600 : 400}>{d.month}</text>
              </g>
            )
          })}
        </svg>
        {hover != null && (
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-2xl bg-ink px-3.5 py-2.5 text-xs text-white shadow-lift"
            style={{ left: `${((PAD.left + step * hover + step / 2) / W) * 100}%`, top: `${(y(data[hover].revenue) / H) * 100}%`, marginTop: -10 }}
          >
            <p className="font-semibold">{data[hover].month} 2026</p>
            <p className="mt-0.5 text-white/80">{formatPrice(data[hover].revenue)}</p>
            <p className="text-white/60">{data[hover].orders} orders</p>
          </div>
        )}
      </div>
      <table className="sr-only">
        <caption>Monthly revenue 2026</caption>
        <thead><tr><th>Month</th><th>Revenue</th><th>Orders</th></tr></thead>
        <tbody>{data.map((d) => <tr key={d.month}><td>{d.month}</td><td>{formatPrice(d.revenue)}</td><td>{d.orders}</td></tr>)}</tbody>
      </table>
    </div>
  )
}
