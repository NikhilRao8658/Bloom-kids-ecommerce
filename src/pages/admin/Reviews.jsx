import { AnimatePresence, motion } from 'motion/react'
import toast from 'react-hot-toast'
import { Check, EyeOff, Trash2 } from 'lucide-react'
import { PageHeader, StatusBadge } from '../../components/admin/AdminUI'
import Stars from '../../components/common/Stars'
import { useAdmin } from '../../context/AdminContext'
import { formatDate } from '../../utils/format'

export default function Reviews() {
  const { reviews, setReviews } = useAdmin()
  const setStatus = (id, status) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
    toast.success(`Review ${status.toLowerCase()} (demo)`)
  }
  const avg = reviews.length ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1) : '—'
  return (
    <div>
      <PageHeader title="Reviews" text={`${reviews.length} reviews · average ${avg}★ · ${reviews.filter((r) => r.status === 'Pending').length} awaiting moderation`} />
      <div className="grid gap-4 lg:grid-cols-2">
        <AnimatePresence>
          {reviews.map((r) => (
            <motion.div key={r.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="flex min-w-0 gap-4 rounded-[28px] border border-line/70 bg-white p-5 shadow-soft">
              <img src={r.image.replace('w=900', 'w=160')} alt="" className="h-20 w-16 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Stars rating={r.rating} />
                  <StatusBadge status={r.status} />
                </div>
                <p className="mt-2 text-sm">“{r.text}”</p>
                <p className="mt-2 truncate text-xs text-muted">{r.customer} on {r.product} · {formatDate(r.date)}</p>
                <div className="mt-3 flex gap-2">
                  {r.status !== 'Published' && <button onClick={() => setStatus(r.id, 'Published')} className="inline-flex items-center gap-1 rounded-full bg-sage/60 px-3 py-1.5 text-xs font-semibold hover:bg-sage"><Check className="h-3.5 w-3.5" /> Approve</button>}
                  {r.status === 'Published' && <button onClick={() => setStatus(r.id, 'Hidden')} className="inline-flex items-center gap-1 rounded-full bg-cream-deep px-3 py-1.5 text-xs font-semibold hover:bg-line"><EyeOff className="h-3.5 w-3.5" /> Hide</button>}
                  <button onClick={() => { setReviews((prev) => prev.filter((x) => x.id !== r.id)); toast('Review deleted (demo)') }} className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"><Trash2 className="h-3.5 w-3.5" /> Delete</button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
