import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import toast from 'react-hot-toast'
import { Plus, Trash2 } from 'lucide-react'
import { PageHeader, Toggle, ConfirmDialog } from '../../components/admin/AdminUI'
import Modal from '../../components/common/Modal'
import Button from '../../components/common/Button'
import FormField from '../../components/common/FormField'
import { useAdmin } from '../../context/AdminContext'

export default function Categories() {
  const { categories, addCategory, toggleCategory, deleteCategory } = useAdmin()
  const [adding, setAdding] = useState(false)
  const [form, setForm] = useState({ name: '', description: '', image: '' })
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    if (form.name.trim().length < 2) {
      setError('Enter a category name')
      return
    }
    addCategory({ name: form.name.trim(), description: form.description.trim() || 'New category', image: form.image || 'https://images.unsplash.com/photo-1622218286192-95f6a20083c7?auto=format&fit=crop&w=600&q=80' })
    toast.success('Category added (demo)')
    setForm({ name: '', description: '', image: '' })
    setAdding(false)
  }

  return (
    <div>
      <PageHeader title="Categories" text="Organise the storefront navigation (demo only).">
        <Button onClick={() => { setError(''); setAdding(true) }}><Plus className="h-4 w-4" /> Add Category</Button>
      </PageHeader>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence>
          {categories.map((c, i) => (
            <motion.div key={c.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ delay: i * 0.03 }} className="overflow-hidden rounded-[28px] border border-line/70 bg-white shadow-soft">
              <div className="relative h-40">
                <img src={c.image} alt="" className={`h-full w-full object-cover transition ${c.visible ? '' : 'grayscale opacity-60'}`} />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold">{c.products} products</span>
              </div>
              <div className="flex items-center gap-3 p-5">
                <div className="min-w-0 flex-1">
                  <p className="font-display text-xl">{c.name}</p>
                  <p className="truncate text-xs text-ink-soft">{c.description}</p>
                </div>
                <Toggle checked={c.visible} onChange={() => { toggleCategory(c.id); toast(c.visible ? 'Category hidden' : 'Category visible') }} label={`Toggle ${c.name} visibility`} />
                <button onClick={() => setDeleting(c)} aria-label={`Delete ${c.name}`} className="grid h-9 w-9 place-items-center rounded-full text-rose-600 hover:bg-rose-50"><Trash2 className="h-4 w-4" /></button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <Modal open={adding} onClose={() => setAdding(false)} title="Add Category">
        <form onSubmit={submit} noValidate className="space-y-4">
          <FormField id="c-name" label="Name" value={form.name} onChange={(e) => { setForm({ ...form, name: e.target.value }); setError('') }} error={error} placeholder="e.g. Swimwear" />
          <FormField id="c-desc" label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Short tagline" />
          <FormField id="c-img" label="Image URL (optional)" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://…" />
          <Button type="submit" className="w-full">Add Category</Button>
        </form>
      </Modal>
      <ConfirmDialog open={!!deleting} onClose={() => setDeleting(null)} title="Delete category?" text={`“${deleting?.name}” will be removed from this demo list.`} onConfirm={() => { deleteCategory(deleting.id); toast.success('Category deleted (demo)') }} />
    </div>
  )
}
