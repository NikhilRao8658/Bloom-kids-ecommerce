import { useState } from 'react'
import toast from 'react-hot-toast'
import { Plus, TicketPercent, Trash2 } from 'lucide-react'
import { PageHeader, Panel, Table, Td, Toggle } from '../../components/admin/AdminUI'
import Button from '../../components/common/Button'
import FormField from '../../components/common/FormField'
import { useAdmin } from '../../context/AdminContext'
import { formatDate, formatPrice } from '../../utils/format'

export default function Coupons() {
  const { coupons, setCoupons } = useAdmin()
  const [form, setForm] = useState({ code: '', discount: '', minOrder: '', expires: '2027-06-30' })
  const [errors, setErrors] = useState({})

  const add = (e) => {
    e.preventDefault()
    const er = {}
    if (!/^[A-Z0-9]{4,15}$/.test(form.code)) er.code = '4–15 letters/numbers'
    if (!/^(\d{1,2}%|₹?\d{2,4})$/.test(form.discount)) er.discount = 'e.g. 15% or 250'
    setErrors(er)
    if (Object.keys(er).length) return
    const discount = form.discount.endsWith('%') ? form.discount : `₹${form.discount.replace('₹', '')}`
    setCoupons((prev) => [{ id: Date.now(), code: form.code, discount, minOrder: Number(form.minOrder) || 0, uses: 0, expires: form.expires, active: true }, ...prev])
    setForm({ code: '', discount: '', minOrder: '', expires: '2027-06-30' })
    toast.success('Coupon created (demo — not usable at checkout)')
  }

  return (
    <div>
      <PageHeader title="Coupons" text="Storefront accepts WELCOME20, BLOOM10 and FLAT300. New coupons here are admin-demo only." />
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Panel>
          <Table head={['Code', 'Discount', { label: 'Min. order', right: true }, { label: 'Uses', right: true }, 'Expires', 'Active', '']} minWidth={680}>
            {coupons.map((c) => (
              <tr key={c.id} className="hover:bg-cream/60">
                <Td><span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-peach-deep bg-peach/10 px-2.5 py-1 font-mono text-xs font-bold tracking-wider"><TicketPercent className="h-3.5 w-3.5" />{c.code}</span></Td>
                <Td className="font-semibold">{c.discount}</Td>
                <Td right>{c.minOrder ? formatPrice(c.minOrder) : '—'}</Td>
                <Td right>{c.uses.toLocaleString('en-IN')}</Td>
                <Td className="text-ink-soft">{formatDate(c.expires)}</Td>
                <Td><Toggle checked={c.active} label={`Toggle ${c.code}`} onChange={() => setCoupons((prev) => prev.map((x) => (x.id === c.id ? { ...x, active: !x.active } : x)))} /></Td>
                <Td right><button onClick={() => { setCoupons((prev) => prev.filter((x) => x.id !== c.id)); toast('Coupon removed (demo)') }} aria-label={`Delete ${c.code}`} className="grid h-9 w-9 place-items-center rounded-full text-rose-600 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button></Td>
              </tr>
            ))}
          </Table>
        </Panel>
        <Panel title="Create coupon">
          <form onSubmit={add} noValidate className="space-y-4">
            <FormField id="cp-code" label="Code" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase().replace(/\s/g, '') })} error={errors.code} placeholder="SUMMER15" />
            <FormField id="cp-disc" label="Discount" value={form.discount} onChange={(e) => setForm({ ...form, discount: e.target.value })} error={errors.discount} placeholder="15% or 250" />
            <FormField id="cp-min" label="Minimum order (₹)" inputMode="numeric" value={form.minOrder} onChange={(e) => setForm({ ...form, minOrder: e.target.value.replace(/\D/g, '') })} placeholder="0" />
            <FormField id="cp-exp" label="Expires" type="date" value={form.expires} onChange={(e) => setForm({ ...form, expires: e.target.value })} />
            <Button type="submit" className="w-full"><Plus className="h-4 w-4" /> Create Coupon</Button>
          </form>
        </Panel>
      </div>
    </div>
  )
}
