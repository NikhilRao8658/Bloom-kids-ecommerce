import { useState } from 'react'
import toast from 'react-hot-toast'
import { RotateCcw } from 'lucide-react'
import { PageHeader, Panel, Toggle, ConfirmDialog } from '../../components/admin/AdminUI'
import Button from '../../components/common/Button'
import FormField from '../../components/common/FormField'
import DemoNotice from '../../components/common/DemoNotice'
import { useAdmin } from '../../context/AdminContext'
import { useLocalStorage } from '../../hooks/useLocalStorage'

const DEFAULTS = {
  storeName: 'LITTLE BLOOM',
  tagline: 'Little Styles, Big Smiles!',
  email: 'hello@littlebloom.shop',
  phone: '+91 80 4000 2026',
  currency: 'INR',
  freeShipping: '1499',
  cod: true,
  lowStockAlerts: true,
  newsletter: true,
}

export default function Settings() {
  const { resetDemo } = useAdmin()
  const [saved, setSaved] = useLocalStorage('lb_admin_settings', DEFAULTS)
  const [form, setForm] = useState(saved)
  const [confirm, setConfirm] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const save = (e) => {
    e.preventDefault()
    setSaved(form)
    toast.success('Settings saved (demo — this browser only)')
  }

  return (
    <div>
      <PageHeader title="Settings" text="Store preferences for the demo admin." />
      <form onSubmit={save} className="grid gap-6 xl:grid-cols-2">
        <Panel title="Store details">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField id="s-name" label="Store name" value={form.storeName} onChange={set('storeName')} />
            <FormField id="s-tag" label="Tagline" value={form.tagline} onChange={set('tagline')} />
            <FormField id="s-email" label="Support email" value={form.email} onChange={set('email')} />
            <FormField id="s-phone" label="Support phone" value={form.phone} onChange={set('phone')} />
            <FormField id="s-cur" label="Currency" as="select" value={form.currency} onChange={set('currency')}>
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
            </FormField>
            <FormField id="s-ship" label="Free shipping above (₹)" inputMode="numeric" value={form.freeShipping} onChange={(e) => setForm({ ...form, freeShipping: e.target.value.replace(/\D/g, '') })} />
          </div>
        </Panel>
        <Panel title="Preferences">
          <ul className="divide-y divide-line">
            {[['cod', 'Cash on Delivery', 'Offer COD at checkout'], ['lowStockAlerts', 'Low stock alerts', 'Notify when stock falls below 10'], ['newsletter', 'Newsletter pop-up', 'Show signup on first visit']].map(([k, t, d]) => (
              <li key={k} className="flex items-center justify-between gap-4 py-4">
                <div><p className="text-sm font-semibold">{t}</p><p className="text-xs text-muted">{d}</p></div>
                <Toggle checked={form[k]} onChange={() => setForm({ ...form, [k]: !form[k] })} label={t} />
              </li>
            ))}
          </ul>
          <DemoNotice className="mt-4">Settings are illustrative and saved to this browser only. They are not connected to a real store backend.</DemoNotice>
        </Panel>
        <div className="flex flex-wrap gap-3 xl:col-span-2">
          <Button type="submit">Save Settings</Button>
          <Button type="button" variant="outline" onClick={() => setConfirm(true)}><RotateCcw className="h-4 w-4" /> Reset admin demo data</Button>
        </div>
      </form>
      <ConfirmDialog open={confirm} onClose={() => setConfirm(false)} title="Reset demo data?" text="Products, categories, order statuses, coupons, banners and reviews in this admin will be restored to their defaults." confirmLabel="Reset" onConfirm={() => { resetDemo(); toast.success('Admin demo data reset') }} />
    </div>
  )
}
