import { Info } from 'lucide-react'
import { cn } from '../../utils/format'

export default function DemoNotice({ children, className }) {
  return (
    <div role="note" className={cn('flex items-start gap-2.5 rounded-2xl border border-peach/50 bg-peach/15 px-4 py-3 text-xs leading-relaxed text-ink-soft', className)}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-peach-deep" aria-hidden />
      <p>{children}</p>
    </div>
  )
}
