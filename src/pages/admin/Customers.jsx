import { useState } from 'react'
import { Search } from 'lucide-react'
import { PageHeader, Panel, StatusBadge, Table, Td } from '../../components/admin/AdminUI'
import { useAdmin } from '../../context/AdminContext'
import { formatDate, formatPrice } from '../../utils/format'

const TINTS = ['bg-blush', 'bg-sage', 'bg-peach/60', 'bg-cream-deep']

export default function Customers() {
  const { customers } = useAdmin()
  const [q, setQ] = useState('')
  const list = customers.filter((c) => `${c.name} ${c.email} ${c.city}`.toLowerCase().includes(q.toLowerCase()))
  return (
    <div>
      <PageHeader title="Customers" text="Mock customer records for demonstration." />
      <Panel>
        <div className="mb-5 flex items-center gap-2 rounded-full border border-line bg-cream/50 px-4">
          <Search className="h-4 w-4 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, email or city…" aria-label="Search customers" className="h-11 w-full bg-transparent text-sm outline-none" />
        </div>
        <Table head={['Customer', 'City', 'Joined', { label: 'Orders', right: true }, { label: 'Total spent', right: true }, 'Status']} minWidth={760}>
          {list.map((c, i) => (
            <tr key={c.id} className="hover:bg-cream/60">
              <Td>
                <div className="flex items-center gap-3">
                  <span className={`grid h-10 w-10 place-items-center rounded-full font-semibold ${TINTS[i % TINTS.length]}`}>{c.name.split(' ').map((n) => n[0]).join('')}</span>
                  <div><p className="font-medium">{c.name}</p><p className="text-xs text-muted">{c.email}</p></div>
                </div>
              </Td>
              <Td>{c.city}</Td>
              <Td className="text-ink-soft">{formatDate(c.joined)}</Td>
              <Td right>{c.orders}</Td>
              <Td right className="font-semibold">{formatPrice(c.spent)}</Td>
              <Td><StatusBadge status={c.status} /></Td>
            </tr>
          ))}
        </Table>
      </Panel>
    </div>
  )
}
