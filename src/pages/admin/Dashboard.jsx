import { Link } from 'react-router-dom'
import { IndianRupee, ShoppingCart, Users, Shirt, ArrowRight, AlertTriangle } from 'lucide-react'
import StatCard from '../../components/admin/StatCard'
import SalesChart from '../../components/admin/SalesChart'
import { PageHeader, Panel, StatusBadge, Table, Td } from '../../components/admin/AdminUI'
import DemoNotice from '../../components/common/DemoNotice'
import { useAdmin } from '../../context/AdminContext'
import { salesByMonth } from '../../data/adminData'
import { formatDate, formatPrice } from '../../utils/format'

export default function Dashboard() {
  const { orders, products, customers } = useAdmin()
  const revenue = salesByMonth.reduce((a, d) => a + d.revenue, 0)
  const totalOrders = salesByMonth.reduce((a, d) => a + d.orders, 0) + orders.filter((o) => o.isStorefront).length
  const top = [...products].sort((a, b) => b.sold - a.sold).slice(0, 5)
  const low = [...products].filter((p) => p.stock <= 10).sort((a, b) => a.stock - b.stock).slice(0, 5)
  const maxSold = top[0]?.sold || 1

  return (
    <div>
      <PageHeader title="Good morning, Admin" text="Here’s how LITTLE BLOOM is blooming today.">
        <Link to="/admin/products" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white">Add product <ArrowRight className="h-4 w-4" /></Link>
      </PageHeader>
      <DemoNotice className="mb-6">All figures are mock data for demonstration. Edits you make in this panel are saved in this browser only and are not synced to a real server.</DemoNotice>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard index={0} label="Total Revenue" value={formatPrice(revenue)} delta={12.4} icon={IndianRupee} tint="bg-peach/50" />
        <StatCard index={1} label="Total Orders" value={totalOrders.toLocaleString('en-IN')} delta={8.1} icon={ShoppingCart} tint="bg-blush" />
        <StatCard index={2} label="Total Customers" value={(2840 + customers.length).toLocaleString('en-IN')} delta={5.6} icon={Users} tint="bg-sage/60" />
        <StatCard index={3} label="Total Products" value={products.length} delta={-2.3} icon={Shirt} tint="bg-cream-deep" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel title="Sales Overview" delay={0.1}>
          <SalesChart data={salesByMonth} />
        </Panel>
        <Panel title="Top Selling Products" delay={0.15} action={<Link to="/admin/products" className="text-xs font-semibold text-peach-deep">View all</Link>}>
          <ul className="space-y-4">
            {top.map((p, i) => (
              <li key={p.id} className="flex items-center gap-3">
                <span className="w-4 text-xs font-bold text-muted">{i + 1}</span>
                <img src={p.image.replace('w=900', 'w=120')} alt="" className="h-12 w-10 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-cream-deep">
                    <div className="h-full rounded-full bg-sage-deep" style={{ width: `${(p.sold / maxSold) * 100}%` }} />
                  </div>
                </div>
                <span className="text-right text-xs"><strong className="block text-sm">{p.sold}</strong>sold</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Panel title="Recent Orders" delay={0.2} action={<Link to="/admin/orders" className="text-xs font-semibold text-peach-deep">View all</Link>}>
          <Table head={['Order', 'Customer', 'Date', 'Status', { label: 'Amount', right: true }]} minWidth={560}>
            {orders.slice(0, 6).map((o) => (
              <tr key={o.id} className="hover:bg-cream/60">
                <Td className="font-semibold">#{o.id}</Td>
                <Td>{o.customer}</Td>
                <Td className="text-ink-soft">{formatDate(o.date, { day: 'numeric', month: 'short' })}</Td>
                <Td><StatusBadge status={o.status} /></Td>
                <Td right className="font-semibold">{formatPrice(o.total)}</Td>
              </tr>
            ))}
          </Table>
        </Panel>
        <Panel title="Low Stock Alerts" delay={0.25} action={<Link to="/admin/inventory" className="text-xs font-semibold text-peach-deep">Manage</Link>}>
          {low.length === 0 ? (
            <p className="text-sm text-ink-soft">All products are well stocked 🎉</p>
          ) : (
            <ul className="space-y-3">
              {low.map((p) => (
                <li key={p.id} className="flex items-center gap-3 rounded-2xl bg-cream/70 p-3">
                  <img src={p.image.replace('w=900', 'w=120')} alt="" className="h-11 w-9 rounded-lg object-cover" />
                  <p className="min-w-0 flex-1 truncate text-sm font-medium">{p.name}</p>
                  <span className={p.stock === 0 ? 'inline-flex items-center gap-1 text-xs font-bold text-rose-600' : 'inline-flex items-center gap-1 text-xs font-bold text-peach-deep'}>
                    <AlertTriangle className="h-3.5 w-3.5" /> {p.stock === 0 ? 'Out' : `${p.stock} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  )
}
