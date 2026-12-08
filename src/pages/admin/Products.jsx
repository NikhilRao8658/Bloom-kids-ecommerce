import { useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Plus, Pencil, Trash2, Search } from 'lucide-react'
import { PageHeader, Panel, StatusBadge, Table, Td, ConfirmDialog } from '../../components/admin/AdminUI'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'
import FormField from '../../components/common/FormField'
import { useAdmin } from '../../context/AdminContext'
import { formatPrice } from '../../utils/format'

const EMPTY = { name: '', category: 'girls', price: '', discountPrice: '', stock: '', image: 'https://images.unsplash.com/photo-1622290291165-d341f1938b8a?auto=format&fit=crop&w=900&q=80' }

function ProductForm({ initial, categories, onSave }) {
  const [form, setForm] = useState({ ...initial, price: String(initial.price), discountPrice: String(initial.discountPrice), stock: String(initial.stock) })
  const [errors, setErrors] = useState({})
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: undefined }) }
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 3) er.name = 'Enter a product name'
    if (!(Number(form.price) > 0)) er.price = 'Enter a valid price'
    if (!(Number(form.discountPrice) > 0) || Number(form.discountPrice) > Number(form.price)) er.discountPrice = 'Must be ≤ MRP'
    if (!(Number(form.stock) >= 0) || form.stock === '') er.stock = 'Enter stock quantity'
    if (!/^https?:\/\//.test(form.image)) er.image = 'Enter an image URL'
    setErrors(er)
    if (Object.keys(er).length) return
    onSave({ ...form, name: form.name.trim(), price: Number(form.price), discountPrice: Number(form.discountPrice), stock: Number(form.stock) })
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <FormField id="pf-name" label="Product name" value={form.name} onChange={set('name')} error={errors.name} className="sm:col-span-2" />
      <FormField id="pf-cat" label="Category" as="select" value={form.category} onChange={set('category')}>
        {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </FormField>
      <FormField id="pf-stock" label="Stock" type="number" min="0" value={form.stock} onChange={set('stock')} error={errors.stock} />
      <FormField id="pf-price" label="MRP (₹)" type="number" min="0" value={form.price} onChange={set('price')} error={errors.price} />
      <FormField id="pf-dprice" label="Selling price (₹)" type="number" min="0" value={form.discountPrice} onChange={set('discountPrice')} error={errors.discountPrice} />
      <FormField id="pf-img" label="Image URL" value={form.image} onChange={set('image')} error={errors.image} className="sm:col-span-2" />
      {form.image && <img src={form.image} alt="Preview" className="h-28 w-24 rounded-2xl object-cover" />}
      <Button type="submit" className="sm:col-span-2">{initial.id ? 'Save Changes' : 'Add Product'}</Button>
    </form>
  )
}

export default function Products() {
  const { products, categories, saveProduct, deleteProduct } = useAdmin()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const list = useMemo(
    () => products.filter((p) => (cat === 'all' || p.category === cat) && p.name.toLowerCase().includes(q.toLowerCase())),
    [products, q, cat],
  )
  const catName = (id) => categories.find((c) => c.id === id)?.name ?? id

  return (
    <div>
      <PageHeader title="Products" text={`${products.length} products in catalogue (demo data)`}>
        <Button onClick={() => setEditing(EMPTY)}><Plus className="h-4 w-4" /> Add Product</Button>
      </PageHeader>
      <Panel>
        <div className="mb-5 flex flex-wrap gap-3">
          <div className="flex flex-1 items-center gap-2 rounded-full border border-line bg-cream/50 px-4">
            <Search className="h-4 w-4 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" aria-label="Search products" className="h-11 w-full bg-transparent text-sm outline-none" />
          </div>
          <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Filter by category" className="rounded-full border border-line bg-white px-4 text-sm">
            <option value="all">All categories</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <Table head={['Product', 'SKU', 'Category', { label: 'Price', right: true }, { label: 'Stock', right: true }, 'Status', { label: 'Actions', right: true }]} minWidth={820}>
          {list.map((p) => (
            <tr key={p.id} className="hover:bg-cream/60">
              <Td>
                <div className="flex items-center gap-3">
                  <img src={p.image.replace('w=900', 'w=120')} alt="" className="h-12 w-10 rounded-xl object-cover" />
                  <span className="max-w-[220px] truncate font-medium">{p.name}</span>
                </div>
              </Td>
              <Td className="text-ink-soft">{p.sku}</Td>
              <Td>{catName(p.category)}</Td>
              <Td right><span className="font-semibold">{formatPrice(p.discountPrice)}</span><br /><span className="text-xs text-muted line-through">{formatPrice(p.price)}</span></Td>
              <Td right className={p.stock <= 10 ? 'font-semibold text-peach-deep' : ''}>{p.stock}</Td>
              <Td><StatusBadge status={p.status} /></Td>
              <Td right>
                <div className="flex justify-end gap-1">
                  <button onClick={() => setEditing(p)} aria-label={`Edit ${p.name}`} className="grid h-9 w-9 place-items-center rounded-full hover:bg-blush"><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => setDeleting(p)} aria-label={`Delete ${p.name}`} className="grid h-9 w-9 place-items-center rounded-full text-rose-600 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button>
                </div>
              </Td>
            </tr>
          ))}
        </Table>
        {list.length === 0 && <p className="py-10 text-center text-sm text-ink-soft">No products match your search.</p>}
      </Panel>

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.id ? 'Edit Product' : 'Add Product'} size="lg">
        {editing && (
          <ProductForm
            key={editing.id ?? 'new'}
            initial={editing}
            categories={categories}
            onSave={(p) => {
              saveProduct(p)
              toast.success(editing.id ? 'Product updated (demo)' : 'Product added (demo)')
              setEditing(null)
            }}
          />
        )}
      </Modal>
      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title="Delete product?"
        text={`“${deleting?.name}” will be removed from this demo admin list. The storefront catalogue is not affected.`}
        onConfirm={() => { deleteProduct(deleting.id); toast.success('Product deleted (demo)') }}
      />
    </div>
  )
}
