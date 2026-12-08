import { motion } from 'motion/react'
import toast from 'react-hot-toast'
import { PageHeader, StatusBadge, Toggle } from '../../components/admin/AdminUI'
import { useAdmin } from '../../context/AdminContext'

export default function Banners() {
  const { banners, setBanners } = useAdmin()
  const toggle = (b) => {
    setBanners((prev) => prev.map((x) => (x.id === b.id ? { ...x, active: !x.active } : x)))
    toast(`${b.title} ${b.active ? 'paused' : 'activated'} (demo)`)
  }
  return (
    <div>
      <PageHeader title="Banners" text="Homepage and shop banners. Toggles are demo-only and don’t change the live storefront." />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {banners.map((b, i) => (
          <motion.div key={b.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="overflow-hidden rounded-[28px] border border-line/70 bg-white shadow-soft">
            <div className="relative aspect-[16/9]">
              <img src={b.image} alt="" className={`h-full w-full object-cover transition ${b.active ? '' : 'grayscale opacity-60'}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              <p className="absolute bottom-4 left-5 right-5 font-display text-2xl text-white">{b.title}</p>
            </div>
            <div className="flex items-center justify-between gap-3 p-5">
              <div>
                <p className="text-sm font-medium">{b.placement}</p>
                <div className="mt-1"><StatusBadge status={b.active ? 'Active' : 'Inactive'} /></div>
              </div>
              <Toggle checked={b.active} onChange={() => toggle(b)} label={`Toggle ${b.title}`} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
