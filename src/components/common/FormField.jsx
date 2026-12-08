import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '../../utils/format'

export default function FormField({ label, id, error, type = 'text', as, children, className, hint, ...rest }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  const common = {
    id,
    'aria-invalid': !!error,
    'aria-describedby': describedBy,
    className: cn('input-lb', error && 'input-error', isPassword && 'pr-12'),
    ...rest,
  }
  return (
    <div className={className}>
      {label && <label htmlFor={id} className="label-lb">{label}</label>}
      <div className="relative">
        {as === 'select' ? (
          <select {...common}>{children}</select>
        ) : as === 'textarea' ? (
          <textarea {...common} />
        ) : (
          <input type={isPassword && show ? 'text' : type} {...common} />
        )}
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-ink">
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p key="e" id={`${id}-error`} role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-1.5 text-xs font-medium text-rose-600">{error}</motion.p>
        ) : hint ? (
          <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">{hint}</p>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
