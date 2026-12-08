const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })

export const formatPrice = (n) => inr.format(Math.round(n || 0))

export const formatDate = (iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(iso).toLocaleDateString('en-IN', opts)

export const cn = (...classes) => classes.filter(Boolean).join(' ')

export const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim())
export const isValidPhone = (v) => /^[6-9]\d{9}$/.test(String(v).replace(/\D/g, '').slice(-10)) && String(v).replace(/\D/g, '').length >= 10
export const isValidPincode = (v) => /^[1-9]\d{5}$/.test(String(v).trim())

export const generateOrderNumber = () => {
  const d = new Date()
  const stamp = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`
  return `LB-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`
}
