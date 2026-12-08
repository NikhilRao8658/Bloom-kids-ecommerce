import { motion } from 'motion/react'
import { AlertTriangle } from 'lucide-react'
import Modal from '../common/Modal'
import Button from '../common/Button'
import { cn } from '../../utils/format'

export function PageHeader({ title, text, children }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-medium sm:text-4xl">{title}</h1>
        {text && <p className="mt-1 text-sm text-ink-soft">{text}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
    </div>
  )
}

export function Panel({ title, action, children, className, delay = 0 }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn('min-w-0 rounded-[28px] border border-line/70 bg-white p-5 shadow-soft sm:p-6', className)}
    >
      {(title || action) && (
        <div className="mb-5 flex items-center justify-between gap-3">
          {title && <h2 className="font-display text-xl">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </motion.section>
  )
}

const STATUS_STYLES = {
  Pending: 'bg-peach/30 text-[#9A4A26]',
  Processing: 'bg-[#E3ECF7] text-[#2C4F7C]',
  Shipped: 'bg-[#EDE5F7] text-[#5A3E85]',
  Delivered: 'bg-sage/50 text-[#2F5B3A]',
  Cancelled: 'bg-rose-100 text-rose-700',
  Active: 'bg-sage/50 text-[#2F5B3A]',
  Inactive: 'bg-ink/10 text-ink-soft',
  'Out of stock': 'bg-rose-100 text-rose-700',
  Published: 'bg-sage/50 text-[#2F5B3A]',
  Hidden: 'bg-ink/10 text-ink-soft',
}

export function StatusBadge({ status }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold', STATUS_STYLES[status] ?? 'bg-ink/10')}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {status}
    </span>
  )
}

export function Table({ head, children, minWidth = 720 }) {
  return (
    <div className="thin-scrollbar relative -mx-5 overflow-x-auto sm:-mx-6">
      <table className="w-full text-sm" style={{ minWidth }}>
        <thead>
          <tr className="border-b border-line text-left text-[11px] uppercase tracking-wider text-muted">
            {head.map((h, i) => <th key={i} scope="col" className={cn('px-5 py-3 font-semibold first:pl-5 sm:first:pl-6', h.right && 'text-right')}>{h.label ?? h}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-line/70">{children}</tbody>
      </table>
    </div>
  )
}

export function Td({ children, className, right }) {
  return <td className={cn('px-5 py-3.5 first:pl-5 sm:first:pl-6', right && 'text-right', className)}>{children}</td>
}

export function ConfirmDialog({ open, onClose, onConfirm, title, text, confirmLabel = 'Delete' }) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm">
      <div className="flex gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rose-100"><AlertTriangle className="h-5 w-5 text-rose-600" /></span>
        <p className="text-sm text-ink-soft">{text}</p>
      </div>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button className="!bg-rose-600 hover:!bg-rose-700" onClick={() => { onConfirm(); onClose() }}>{confirmLabel}</Button>
      </div>
    </Modal>
  )
}

export function Toggle({ checked, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={onChange} className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors', checked ? 'bg-sage-deep' : 'bg-ink/15')}>
      <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} className={cn('absolute top-1 h-4 w-4 rounded-full bg-white shadow', checked ? 'right-1' : 'left-1')} />
    </button>
  )
}
