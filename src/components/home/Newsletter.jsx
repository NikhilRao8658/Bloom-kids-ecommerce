import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import toast from 'react-hot-toast'
import { Mail, Check, Gift } from 'lucide-react'
import Button from '../common/Button'
import Reveal from '../common/Reveal'
import { siteImages } from '../../data/categories'
import { isValidEmail, cn } from '../../utils/format'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle')

  const submit = async (e) => {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address')
      return
    }
    setError('')
    setStatus('loading')
    await new Promise((r) => setTimeout(r, 900))
    setStatus('done')
    toast.success('You’re on the list!')
  }

  return (
    <section className="container-lb py-16 lg:py-24">
      <div className="relative overflow-hidden rounded-[40px] bg-sage/60">
        <div className="grid items-center lg:grid-cols-[1fr_0.8fr]">
          <div className="relative z-10 px-7 py-14 sm:px-12 lg:px-16 lg:py-20">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs font-semibold"><Gift className="h-3.5 w-3.5 text-peach-deep" /> Join our newsletter</span>
            </Reveal>
            <Reveal delay={0.08}><h2 className="mt-5 text-4xl font-medium leading-tight sm:text-5xl">A Little Love in Your Inbox</h2></Reveal>
            <Reveal delay={0.14}><p className="mt-4 max-w-md text-lg text-ink-soft">Get updates on new collections, special offers and little surprises.</p></Reveal>
            <div className="mt-8 min-h-[120px]">
              <AnimatePresence mode="wait">
                {status === 'done' ? (
                  <motion.div key="done" initial={{ opacity: 0, scale: 0.9, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} className="flex max-w-lg items-center gap-4 rounded-3xl bg-white p-5 shadow-soft" role="status">
                    <motion.span
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.15 }}
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sage-deep text-white"
                    >
                      <Check className="h-6 w-6" strokeWidth={3} />
                    </motion.span>
                    <div>
                      <p className="font-semibold">Welcome to the family!</p>
                      <p className="text-sm text-ink-soft">You’ll be the first to hear about new collections. (Demo — no email is actually sent.)</p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form key="form" exit={{ opacity: 0, y: -10 }} onSubmit={submit} noValidate className="max-w-lg">
                    <div className={cn('flex flex-col gap-2 rounded-[28px] bg-white p-2 shadow-soft sm:flex-row sm:rounded-full', error && 'ring-2 ring-rose-300')}>
                      <label htmlFor="nl-email" className="sr-only">Email address</label>
                      <div className="flex flex-1 items-center gap-3 px-4">
                        <Mail className="h-4 w-4 shrink-0 text-muted" aria-hidden />
                        <input
                          id="nl-email"
                          type="email"
                          value={email}
                          onChange={(e) => { setEmail(e.target.value); setError('') }}
                          placeholder="Your email address"
                          className="h-12 w-full bg-transparent text-sm outline-none"
                          aria-invalid={!!error}
                          aria-describedby={error ? 'nl-err' : undefined}
                        />
                      </div>
                      <Button type="submit" loading={status === 'loading'}>Subscribe</Button>
                    </div>
                    {error && <p id="nl-err" role="alert" className="mt-2 pl-4 text-xs font-medium text-rose-600">{error}</p>}
                    <p className="mt-3 pl-4 text-xs text-ink-soft">No spam, just sunshine. Unsubscribe anytime.</p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="relative hidden h-full min-h-[440px] lg:block">
            <img src={siteImages.newsletter} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-sage/70 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
