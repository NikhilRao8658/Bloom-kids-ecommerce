import { useState } from 'react'
import toast from 'react-hot-toast'
import { Minus, Plus, AlertTriangle, PackageCheck, PackageX } from 'lucide-react'
import { PageHeader, Panel, Table, Td } from '../../components/admin/AdminUI'
import StatCard from '../../components/admin/StatCard'
import { useAdmin } from '../../context/AdminContext'
import { cn } from '../../utils/format'

function StockInput({ product, onCommit }) {
  const [val, setVal] = useState(String(product.stock))
  const commit = () => {
    const n = Math.max(0, parseInt(val, 10) || 0)
    setVal(String(n))
    if (n !== product.stock) onCommit(n)
  }
  return (
    <input
      aria-label={`Stock for ${product.name}`}
      value={val}
      inputMode="numeric"
      onChange={(e) => setVal(e.target.value.replace(/\D/g, ''))}
      onBlur={commit}
      onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
      className="h-9 w-16 rounded-xl border border-line bg-white text-center text-sm font-semibold outline-none focus:border-peach"
    />
  )
}

export default function Inventory() {
  const { products, updateStock } = useAdmin()
  const [onlyLow, setOnlyLow] = useState(false)
  const list = [...products].filter((p) => !onlyLow || p.stock <= 10).sort((a, b) => a.stock - b.stock)
  const low = products.filter((p) => p.stock > 0 && p.stock <= 10).length
  const out = products.filter((p) => p.stock === 0).length

  const set = (p, n) => {
    updateStock(p.id, n)
    toast.success(`${p.name.split(' ').slice(0, 3).join(' ')} stock → ${Math.max(0, n)} (demo)`, { id: `stock-${p.id}` })
  }

  return (
    <div>
      <PageHeader title="Inventory" text="Update stock levels. Changes are stored in this browser only." />
      <div className="mb-6 grid gap-5 sm:grid-cols-3">
        <StatCard label="In stock" value={products.length - out} icon={PackageCheck} tint="bg-sage/60" index={0} />
        <StatCard label="Low stock (≤10)" value={low} icon={AlertTriangle} tint="bg-peach/50" index={1} />
        <StatCard label="Out of stock" value={out} icon={PackageX} tint="bg-rose-100" index={2} />
      </div>
      <Panel
        title="Stock levels"
        action={
          <label className="flex items-center gap-2 text-sm text-ink-soft">
            <input type="checkbox" checked={onlyLow} onChange={(e) => setOnlyLow(e.target.checked)} className="h-4 w-4 accent-ink" /> Low stock only
          </label>
        }
      >
        <Table head={['Product', 'SKU', 'Level', { label: 'Adjust', right: true }]} minWidth={640}>
          {list.map((p) => (
            <tr key={p.id} className={cn('hover:bg-cream/60', p.stock === 0 && 'bg-rose-50/50')}>
              <Td>
                <div className="flex items-center gap-3">
                  <img src={p.image.replace('w=900', 'w=120')} alt="" className="h-11 w-9 rounded-lg object-cover" />
                  <span className="max-w-[240px] truncate font-medium">{p.name}</span>
                </div>
              </Td>
              <Td className="text-ink-soft">{p.sku}</Td>
              <Td>
                <div className="flex items-center gap-3">
                  <div className="h-1.5 w-24 overflow-hidden rounded-full bg-cream-deep">
                    <div className={cn('h-full rounded-full', p.stock === 0 ? 'bg-rose-400' : p.stock <= 10 ? 'bg-peach-deep' : 'bg-sage-deep')} style={{ width: `${Math.min(100, (p.stock / 150) * 100)}%` }} />
                  </div>
                  <span className={cn('text-xs font-semibold', p.stock === 0 ? 'text-rose-600' : p.stock <= 10 ? 'text-peach-deep' : 'text-ink-soft')}>
                    {p.stock === 0 ? 'Out of stock' : p.stock <= 10 ? 'Low' : 'Healthy'}
                  </span>
                </div>
              </Td>
              <Td right>
                <div className="flex items-center justify-end gap-2">
                  <button onClick={() => set(p, p.stock - 1)} disabled={p.stock === 0} aria-label="Decrease stock" className="grid h-9 w-9 place-items-center rounded-full border border-line hover:border-ink disabled:opacity-30"><Minus className="h-3.5 w-3.5" /></button>
                  <StockInput key={p.stock} product={p} onCommit={(n) => set(p, n)} />
                  <button onClick={() => set(p, p.stock + 1)} aria-label="Increase stock" className="grid h-9 w-9 place-items-center rounded-full border border-line hover:border-ink"><Plus className="h-3.5 w-3.5" /></button>
                  <button onClick={() => set(p, p.stock + 25)} className="rounded-full bg-sage/60 px-3 py-2 text-xs font-semibold hover:bg-sage">+25</button>
                </div>
              </Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </div>
  )
}
