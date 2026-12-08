import { useState } from 'react'
import { motion } from 'motion/react'
import toast from 'react-hot-toast'
import { Eye } from 'lucide-react'
import { PageHeader, Panel, StatusBadge, Table, Td } from '../../components/admin/AdminUI'
import Modal from '../../components/common/Modal'
import { useAdmin } from '../../context/AdminContext'
import { ORDER_STATUSES } from '../../data/adminData'
import { formatDate, formatPrice, cn } from '../../utils/format'

export default function Orders() {
  const { orders, setStatus } = useAdmin()
  const [filter, setFilter] = useState('All')
  const [viewing, setViewing] = useState(null)
  const list = filter === 'All' ? orders : orders.filter((o) => o.status === filter)
  const viewed = viewing ? orders.find((o) => o.id === viewing) : null

  const change = (id, status) => {
    setStatus(id, status)
    toast.success(`Order #${id} marked ${status} (demo)`)
  }

  return (
    <div>
      <PageHeader title="Orders" text="Storefront demo orders appear here alongside mock orders." />
      <div className="no-scrollbar mb-5 flex gap-2 overflow-x-auto">
        {['All', ...ORDER_STATUSES].map((s) => {
          const count = s === 'All' ? orders.length : orders.filter((o) => o.status === s).length
          return (
            <button key={s} onClick={() => setFilter(s)} className={cn('relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition', filter === s ? 'text-white' : 'bg-white text-ink-soft hover:text-ink')}>
              {filter === s && <motion.span layoutId="ord-filter" className="absolute inset-0 rounded-full bg-ink" />}
              <span className="relative">{s} <span className="opacity-60">({count})</span></span>
            </button>
          )
        })}
      </div>
      <Panel>
        <Table head={['Order', 'Customer', 'Date', 'Items', 'Payment', { label: 'Total', right: true }, 'Status', '']} minWidth={900}>
          {list.map((o) => (
            <tr key={o.id} className="hover:bg-cream/60">
              <Td className="font-semibold">#{o.id}{o.isStorefront && <span className="ml-2 rounded-full bg-blush px-2 py-0.5 text-[10px] font-bold">STORE</span>}</Td>
              <Td><p className="font-medium">{o.customer}</p><p className="text-xs text-muted">{o.city}</p></Td>
              <Td className="text-ink-soft">{formatDate(o.date, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</Td>
              <Td>{o.items.reduce((a, i) => a + i.qty, 0)}</Td>
              <Td className="text-ink-soft">{o.payment}</Td>
              <Td right className="font-semibold">{formatPrice(o.total)}</Td>
              <Td>
                <label className="sr-only" htmlFor={`st-${o.id}`}>Status for order {o.id}</label>
                <select id={`st-${o.id}`} value={o.status} onChange={(e) => change(o.id, e.target.value)} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold">
                  {ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Td>
              <Td right><button onClick={() => setViewing(o.id)} aria-label={`View order ${o.id}`} className="grid h-9 w-9 place-items-center rounded-full hover:bg-blush"><Eye className="h-4 w-4" /></button></Td>
            </tr>
          ))}
        </Table>
        {list.length === 0 && <p className="py-10 text-center text-sm text-ink-soft">No {filter.toLowerCase()} orders.</p>}
      </Panel>
      <Modal open={!!viewed} onClose={() => setViewing(null)} title={viewed ? `Order #${viewed.id}` : ''} size="lg">
        {viewed && (
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm">
              <span>{viewed.customer} · {viewed.email}</span>
              <StatusBadge status={viewed.status} />
            </div>
            <ul className="divide-y divide-line rounded-2xl bg-white px-4">
              {viewed.items.map((it, i) => (
                <li key={i} className="flex items-center gap-3 py-3">
                  <img src={it.image.replace('w=900', 'w=120')} alt="" className="h-14 w-11 rounded-lg object-cover" />
                  <div className="flex-1 text-sm"><p className="font-medium">{it.name}</p><p className="text-xs text-muted">{it.color} · {it.size} · Qty {it.qty}</p></div>
                  <span className="text-sm font-semibold">{formatPrice(it.price * it.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {ORDER_STATUSES.map((s) => (
                  <button key={s} onClick={() => change(viewed.id, s)} className={cn('rounded-full border px-3 py-1.5 text-xs font-semibold transition', viewed.status === s ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink')}>{s}</button>
                ))}
              </div>
              <p className="font-display text-2xl">{formatPrice(viewed.total)}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
