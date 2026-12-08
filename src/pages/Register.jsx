import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import AuthShell from '../components/common/AuthShell'
import FormField from '../components/common/FormField'
import Button from '../components/common/Button'
import { useAuth } from '../context/AuthContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { isValidEmail, isValidPhone, cn } from '../utils/format'

const strength = (p) => {
  let s = 0
  if (p.length >= 8) s++
  if (/[A-Z]/.test(p)) s++
  if (/\d/.test(p)) s++
  if (/[^A-Za-z0-9]/.test(p)) s++
  return s
}
const STRENGTH = ['Too weak', 'Weak', 'Okay', 'Good', 'Strong']
const STRENGTH_COLOR = ['bg-rose-300', 'bg-rose-300', 'bg-peach', 'bg-sage', 'bg-sage-deep']

export default function Register() {
  useDocumentTitle('Create Account')
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '', terms: false })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const s = strength(form.password)

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Please enter your full name'
    if (!isValidEmail(form.email)) er.email = 'Enter a valid email address'
    if (!isValidPhone(form.phone)) er.phone = 'Enter a valid 10-digit Indian mobile number'
    if (form.password.length < 8) er.password = 'Use at least 8 characters'
    if (form.confirm !== form.password) er.confirm = 'Passwords don’t match'
    if (!form.terms) er.terms = 'Please accept the terms to continue'
    setErrors(er)
    if (Object.keys(er).length) return
    setLoading(true)
    try {
      await register({ name: form.name.trim(), email: form.email.trim(), phone: form.phone })
      toast.success('Account created — welcome to LITTLE BLOOM!')
      navigate('/account')
    } catch (err) {
      setErrors({ email: err.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell
      eyebrow="Join the Family"
      title="Create your account"
      subtitle="Get early access to new collections and little surprises."
      footer={<>Already have an account? <Link to="/login" className="font-semibold text-ink underline-offset-4 hover:underline">Sign in</Link></>}
    >
      <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
        <FormField id="name" label="Full name" autoComplete="name" value={form.name} onChange={set('name')} error={errors.name} placeholder="Ananya Mehta" className="sm:col-span-2" />
        <FormField id="email" label="Email" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} placeholder="you@example.com" />
        <FormField id="phone" label="Mobile" type="tel" inputMode="numeric" maxLength={10} autoComplete="tel" value={form.phone} onChange={(e) => set('phone')({ target: { type: 'tel', value: e.target.value.replace(/\D/g, '') } })} error={errors.phone} placeholder="98XXXXXXXX" />
        <div className="sm:col-span-2">
          <FormField id="password" label="Password" type="password" autoComplete="new-password" value={form.password} onChange={set('password')} error={errors.password} placeholder="At least 8 characters" />
          {form.password && (
            <div className="mt-2 flex items-center gap-3">
              <div className="flex flex-1 gap-1">{[0, 1, 2, 3].map((i) => <span key={i} className={cn('h-1.5 flex-1 rounded-full transition-colors', i < s ? STRENGTH_COLOR[s] : 'bg-line')} />)}</div>
              <span className="text-xs font-medium text-ink-soft">{STRENGTH[s]}</span>
            </div>
          )}
        </div>
        <FormField id="confirm" label="Confirm password" type="password" autoComplete="new-password" value={form.confirm} onChange={set('confirm')} error={errors.confirm} className="sm:col-span-2" />
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-ink-soft">
            <input type="checkbox" checked={form.terms} onChange={set('terms')} className="mt-0.5 h-4 w-4 accent-ink" aria-invalid={!!errors.terms} />
            I agree to the demo Terms of Service and Privacy Policy.
          </label>
          {errors.terms && <p role="alert" className="mt-1.5 text-xs font-medium text-rose-600">{errors.terms}</p>}
        </div>
        <Button type="submit" size="lg" className="w-full sm:col-span-2" loading={loading}>Create Account</Button>
      </form>
    </AuthShell>
  )
}
