import { motion } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1]

export default function Reveal({ children, delay = 0, y = 28, x = 0, className, as = 'div', amount = 0.2, once = true, ...rest }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  )
}
