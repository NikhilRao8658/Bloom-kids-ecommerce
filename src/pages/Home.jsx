import Hero from '../components/home/Hero'
import Marquee from '../components/home/Marquee'
import ShopByCategory from '../components/home/ShopByCategory'
import NewArrivals from '../components/home/NewArrivals'
import PromoBanner from '../components/home/PromoBanner'
import ShopByAge from '../components/home/ShopByAge'
import BestSellers from '../components/home/BestSellers'
import BrandStory from '../components/home/BrandStory'
import Testimonials from '../components/home/Testimonials'
import Newsletter from '../components/home/Newsletter'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Home() {
  useDocumentTitle()
  return (
    <>
      <Hero />
      <Marquee />
      <ShopByCategory />
      <NewArrivals />
      <PromoBanner />
      <ShopByAge />
      <BestSellers />
      <BrandStory />
      <Testimonials />
      <Newsletter />
    </>
  )
}
