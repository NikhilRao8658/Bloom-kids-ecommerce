import { motion } from 'motion/react'

export default function SplitText({ text, className, delay = 0, stagger = 0.08, as = 'span' }) {
  const Comp = motion[as]
  const lines = text.split('\n')
  return (
    <Comp className={className} initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }} aria-label={text.replace('\n', ' ')}>
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden>
          {line.split(' ').map((word, wi) => (
            <span key={wi} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <motion.span
                className="inline-block"
                variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } } }}
              >
                {word}
                {wi < line.split(' ').length - 1 && '\u00A0'}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </Comp>
  )
}
