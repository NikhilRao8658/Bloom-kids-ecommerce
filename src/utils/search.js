import { products } from '../data/products'
import { categoryName } from '../data/categories'

export const matchesQuery = (p, q) => {
  const terms = String(q || '').toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (!terms.length) return true
  const hay = `${p.name} ${p.category} ${categoryName(p.category)} ${p.gender} ${p.description} ${p.colors.map((c) => c.name).join(' ')} ${p.collection}`.toLowerCase()
  return terms.every((t) => hay.includes(t))
}

export const searchProducts = (q) => (String(q || '').trim() ? products.filter((p) => matchesQuery(p, q)) : [])
