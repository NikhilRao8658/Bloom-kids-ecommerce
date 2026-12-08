import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useScrollLock } from '../../hooks/useScrollLock'
import { useEscape } from '../../hooks/useEscape'
import { cn } from '../../utils/format'

export default function Modal({ open, onClose, title, children, className, size = 'md' }) {
  useScrollLock(open)
  useEscape(open, onClose)
  const panelRef = useRef(null)
  useEffect(() => {
    if (open) setTimeout(() => panelRef.current?.focus(), 50)
  }, [open])
  const widths = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' }
  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-ink/40 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            tabIndex={-1}
            data-lenis-prevent
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={cn('thin-scrollbar relative max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] bg-cream p-6 shadow-lift outline-none sm:rounded-[28px] sm:p-8', widths[size], className)}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              {title && <h3 className="text-2xl font-medium">{title}</h3>}
              <button onClick={onClose} aria-label="Close dialog" className="-mr-2 -mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full transition hover:bg-ink/5 hover:rotate-90 duration-300">
                <X className="h-5 w-5" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
