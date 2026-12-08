import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Loader2 } from 'lucide-react'
import { cn } from '../../utils/format'

const variants = {
  primary: 'bg-ink text-white hover:bg-ink/90 shadow-[0_10px_24px_-10px_rgba(41,41,41,0.6)]',
  peach: 'bg-peach text-ink hover:bg-peach-deep hover:text-white shadow-[0_10px_24px_-12px_rgba(232,147,110,0.8)]',
  outline: 'border border-ink/80 text-ink hover:bg-ink hover:text-white',
  light: 'bg-white text-ink hover:bg-cream shadow-soft',
  ghost: 'text-ink hover:bg-ink/5',
  sage: 'bg-sage text-ink hover:bg-sage-deep hover:text-white',
}
const sizes = {
  sm: 'h-9 px-4 text-xs',
  md: 'h-12 px-6 text-sm',
  lg: 'h-14 px-8 text-[15px]',
  icon: 'h-11 w-11',
}

const MotionLink = motion.create(Link)

const Button = forwardRef(function Button(
  { to, href, variant = 'primary', size = 'md', className, children, loading = false, disabled, ...rest },
  ref,
) {
  const classes = cn(
    'relative inline-flex select-none items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  )
  const motionProps = { whileHover: disabled ? undefined : { y: -2 }, whileTap: disabled ? undefined : { scale: 0.97 }, transition: { type: 'spring', stiffness: 400, damping: 25 } }
  const content = (
    <>
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </>
  )
  if (to) return <MotionLink ref={ref} to={to} className={classes} {...motionProps} {...rest}>{content}</MotionLink>
  if (href) return <motion.a ref={ref} href={href} className={classes} {...motionProps} {...rest}>{content}</motion.a>
  return (
    <motion.button ref={ref} className={classes} disabled={disabled || loading} {...motionProps} {...rest}>
      {content}
    </motion.button>
  )
})

export default Button
