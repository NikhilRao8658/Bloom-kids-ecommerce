import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import AuthShell from '../components/common/AuthShell'
import FormField from '../components/common/FormField'
import Button from '../components/common/Button'
import { useAuth } from '../context/AuthContext'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { isValidEmail } from '../utils/format'

export default function Login() {
  useDocumentTitle('Sign In')
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ email: '', password: '', remember: true })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = async (e) => {
    e.preventDefault()
    const er = {}
    if (!isValidEmail(form.email)) er.email = 'Enter a valid email address'
    if (form.password.length < 6) er.password = 'Password must be at least 6 characters'
    setErrors(er)
    if (Object.keys(er).length) return
    setLoading(true)
    const user = await login(form.email)
    setLoading(false)
    toast.success(`Welcome back, ${user.name.split(' ')[0]}!`)
    navigate(location.state?.from ?? '/account')
  }

  const fillDemo = () => setForm({ email: 'demo@littlebloom.shop', password: 'bloom123', remember: true })

  return (
    <AuthShell
      eyebrow="Welcome Back"
      title="Sign in to your account"
      subtitle="Good to see you again! Pick up right where you left off."
      footer={<>New to LITTLE BLOOM? <Link to="/register" className="font-semibold text-ink underline-offset-4 hover:underline">Create an account</Link></>}
    >
      <form onSubmit={submit} noValidate className="space-y-5">
        <FormField id="email" label="Email address" type="email" autoComplete="email" value={form.email} onChange={set('email')} error={errors.email} placeholder="you@example.com" />
        <FormField id="password" label="Password" type="password" autoComplete="current-password" value={form.password} onChange={set('password')} error={errors.password} placeholder="••••••••" />
        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-ink-soft">
            <input type="checkbox" checked={form.remember} onChange={set('remember')} className="h-4 w-4 accent-ink" /> Remember me
          </label>
          <Link to="/forgot-password" className="font-semibold underline-offset-4 hover:underline">Forgot password?</Link>
        </div>
        <Button type="submit" size="lg" className="w-full" loading={loading}>Sign In</Button>
        <button type="button" onClick={fillDemo} className="w-full rounded-full border border-dashed border-peach-deep/60 py-3 text-sm font-semibold text-peach-deep transition hover:bg-peach/10">
          Use demo credentials
        </button>
      </form>
    </AuthShell>
  )
}
