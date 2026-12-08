import SectionHeading from '../common/SectionHeading'
import ProductGrid from '../products/ProductGrid'
import { bestSellers } from '../../data/products'

const list = [...bestSellers].sort((a, b) => b.sold - a.sold).slice(0, 8)

export default function BestSellers() {
  return (
    <section className="bg-sage/25 py-20 lg:py-28">
      <div className="container-lb">
        <SectionHeading
          eyebrow="Most Loved"
          title="Best Sellers"
          subtitle="The pieces parents come back for — tried, tested and toddler-approved."
          action={{ label: 'Shop best sellers', to: '/shop?sort=best' }}
        />
        <ProductGrid products={list} showRating />
      </div>
    </section>
  )
}
