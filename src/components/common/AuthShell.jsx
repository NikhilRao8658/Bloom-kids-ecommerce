import { motion } from 'motion/react'
import { siteImages } from '../../data/categories'
import DemoNotice from './DemoNotice'

export default function AuthShell({ eyebrow, title, subtitle, children, footer }) {
  return (
    <div className="container-lb py-10 lg:py-16">
      <div className="grid overflow-hidden rounded-[40px] bg-white shadow-soft lg:grid-cols-2">
        <div className="relative hidden min-h-[640px] lg:block">
          <motion.img
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            src={siteImages.auth}
            alt="A father smiling with his two young children"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <div className="absolute inset-x-10 bottom-10 text-white">
            <p className="font-display text-4xl leading-tight">Little Styles,<br />Big Smiles!</p>
            <p className="mt-3 max-w-sm text-sm text-white/85">Save favourites, track orders and check out faster — all in one cosy place.</p>
          </div>
          <span className="absolute right-10 top-10 h-16 w-16 rounded-full bg-peach/90 animate-float" aria-hidden />
          <span className="absolute right-28 top-24 h-6 w-6 rounded-full bg-sage animate-float-slow" aria-hidden />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16"
        >
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-3 text-4xl font-medium sm:text-5xl">{title}</h1>
          {subtitle && <p className="mt-3 text-ink-soft">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-8 text-center text-sm text-ink-soft">{footer}</div>}
          <DemoNotice className="mt-8">This is a demo login. Accounts are mock profiles stored only in this browser — passwords are never saved or sent anywhere, and this is not secure authentication.</DemoNotice>
        </motion.div>
      </div>
    </div>
  )
}
