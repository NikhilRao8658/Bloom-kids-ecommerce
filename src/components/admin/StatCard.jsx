import { motion } from 'motion/react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '../../utils/format'

export default function StatCard({ label, value, delta, icon: Icon, tint = 'bg-blush', index = 0 }) {
  const up = delta >= 0
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="rounded-[28px] border border-line/70 bg-white p-5 shadow-soft sm:p-6"
    >
      <div className="flex items-start justify-between">
        <span className={cn('grid h-12 w-12 place-items-center rounded-2xl', tint)}><Icon className="h-5 w-5" /></span>
        {delta != null && (
          <span className={cn('inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold', up ? 'bg-sage/50 text-[#2F5B3A]' : 'bg-rose-100 text-rose-700')}>
            {up ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {up ? '+' : ''}{delta}%
          </span>
        )}
      </div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-1 font-display text-3xl">{value}</p>
      {delta != null && <p className="mt-1 text-[11px] text-muted">vs. last month</p>}
    </motion.div>
  )
}
