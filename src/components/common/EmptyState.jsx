import { motion } from 'motion/react'
import Button from './Button'

export default function EmptyState({ icon: Icon, title, text, action }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
      <div className="relative mb-8">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} className="absolute -inset-6 rounded-full border border-dashed border-peach/60" />
        <div className="grid h-28 w-28 place-items-center rounded-full bg-blush">
          <Icon className="h-11 w-11 text-ink" strokeWidth={1.3} />
        </div>
        <span className="absolute -right-3 top-1 h-5 w-5 rounded-full bg-sage animate-float" />
        <span className="absolute -left-4 bottom-2 h-3.5 w-3.5 rounded-full bg-peach animate-float-slow" />
      </div>
      <h2 className="text-3xl font-medium">{title}</h2>
      <p className="mt-3 text-ink-soft">{text}</p>
      {action && <Button to={action.to} className="mt-8" variant="primary">{action.label}</Button>}
    </motion.div>
  )
}
