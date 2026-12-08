import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import { cn } from '../../utils/format'

export default function SectionHeading({ eyebrow, title, subtitle, action, align = 'left', className }) {
  const centered = align === 'center'
  return (
    <div className={cn('mb-10 flex flex-col gap-5 md:mb-14', centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between', className)}>
      <div className={cn('max-w-2xl', centered && 'mx-auto')}>
        {eyebrow && <Reveal><p className="eyebrow mb-3">{eyebrow}</p></Reveal>}
        <Reveal delay={0.05}>
          <h2 className="text-[2.1rem] leading-[1.08] font-medium text-ink sm:text-5xl lg:text-[3.4rem]">{title}</h2>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.12}>
            <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">{subtitle}</p>
          </Reveal>
        )}
      </div>
      {action && (
        <Reveal delay={0.15}>
          <Link to={action.to} className="group inline-flex items-center gap-2 text-sm font-semibold text-ink">
            <span className="link-underline pb-0.5">{action.label}</span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </Reveal>
      )}
    </div>
  )
}
