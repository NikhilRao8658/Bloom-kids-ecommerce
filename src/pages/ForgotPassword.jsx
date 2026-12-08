import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { MailCheck, ArrowLeft } from 'lucide-react'
import AuthShell from '../components/common/AuthShell'
import FormField from '../components/common/FormField'
import Button from '../components/common/Button'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { isValidEmail } from '../utils/format'

export default function ForgotPassword() {
  useDocumentTitle('Reset Password')
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setError('Enter the email you registered with')
      return
    }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    setLoading(false)
    setSent(true)
  }

  return (
    <AuthShell
      eyebrow="Account Help"
      title="Forgot your password?"
      subtitle="No worries — it happens to the best of us. Enter your email and we’ll send a reset link."
      footer={<Link to="/login" className="inline-flex items-center gap-1.5 font-semibold text-ink underline-offset-4 hover:underline"><ArrowLeft className="h-4 w-4" /> Back to sign in</Link>}
    >
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="sent" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl bg-sage/30 p-6 text-center" role="status">
            <motion.div initial={{ y: 10, rotate: -10 }} animate={{ y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 200 }} className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white">
              <MailCheck className="h-7 w-7 text-sage-deep" />
            </motion.div>
            <p className="mt-4 font-display text-2xl">Check your inbox</p>
            <p className="mt-2 text-sm text-ink-soft">If an account exists for <strong>{email}</strong>, a reset link would be on its way. (Demo only — no email is actually sent.)</p>
            <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>Try another email</Button>
          </motion.div>
        ) : (
          <motion.form key="form" exit={{ opacity: 0 }} onSubmit={submit} noValidate className="space-y-5">
            <FormField id="email" label="Email address" type="email" autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setError('') }} error={error} placeholder="you@example.com" />
            <Button type="submit" size="lg" className="w-full" loading={loading}>Send Reset Link</Button>
          </motion.form>
        )}
      </AnimatePresence>
    </AuthShell>
  )
}
