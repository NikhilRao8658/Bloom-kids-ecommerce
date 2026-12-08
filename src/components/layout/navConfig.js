import { collections } from '../../data/categories'

export const NAV = [
  { label: 'Home', to: '/' },
  {
    label: 'Boys',
    to: '/shop?category=boys',
    columns: [
      { title: 'Shop Boys', links: [
        { label: 'All Boys Wear', to: '/shop?category=boys' },
        { label: 'New Arrivals', to: '/shop?category=boys&new=1' },
        { label: 'Best Sellers', to: '/shop?category=boys&sort=best' },
        { label: 'Ethnic Wear', to: '/shop?category=ethnic&gender=Boys' },
        { label: 'Accessories', to: '/shop?category=accessories' },
      ] },
      { title: 'By Age', links: [
        { label: '2–5 Years', to: '/shop?category=boys&age=2-5' },
        { label: '5–8 Years', to: '/shop?category=boys&age=5-8' },
        { label: '8–12 Years', to: '/shop?category=boys&age=8-12' },
      ] },
    ],
    feature: { title: 'Winter Cosy', text: 'Hoodies, knits & denim', to: '/shop?collection=winter-cosy', image: 'https://images.pexels.com/photos/10538932/pexels-photo-10538932.jpeg?auto=compress&cs=tinysrgb&w=500' },
  },
  {
    label: 'Girls',
    to: '/shop?category=girls',
    columns: [
      { title: 'Shop Girls', links: [
        { label: 'All Girls Wear', to: '/shop?category=girls' },
        { label: 'New Arrivals', to: '/shop?category=girls&new=1' },
        { label: 'Best Sellers', to: '/shop?category=girls&sort=best' },
        { label: 'Party Dresses', to: '/shop?collection=party-wear' },
        { label: 'Ethnic Wear', to: '/shop?category=ethnic&gender=Girls' },
      ] },
      { title: 'By Age', links: [
        { label: '2–5 Years', to: '/shop?category=girls&age=2-5' },
        { label: '5–8 Years', to: '/shop?category=girls&age=5-8' },
        { label: '8–12 Years', to: '/shop?category=girls&age=8-12' },
      ] },
    ],
    feature: { title: 'Party Wear', text: 'Tulle, bows & twirls', to: '/shop?collection=party-wear', image: 'https://images.pexels.com/photos/19831166/pexels-photo-19831166.jpeg?auto=compress&cs=tinysrgb&w=500' },
  },
  {
    label: 'Baby',
    to: '/shop?category=baby-boys,baby-girls',
    columns: [
      { title: 'Shop Baby', links: [
        { label: 'All Baby (0–2Y)', to: '/shop?category=baby-boys,baby-girls' },
        { label: 'Baby Boys', to: '/shop?category=baby-boys' },
        { label: 'Baby Girls', to: '/shop?category=baby-girls' },
        { label: 'Baby Accessories', to: '/shop?category=accessories&age=0-2' },
      ] },
      { title: 'Essentials', links: [
        { label: 'Rompers & Jumpsuits', to: '/shop?q=romper' },
        { label: 'Knits & Cardigans', to: '/shop?q=knit' },
        { label: 'Sleepsuits', to: '/shop?q=sleep' },
      ] },
    ],
    feature: { title: 'Organic Baby', text: 'Gentle on new skin', to: '/shop?category=baby-boys,baby-girls', image: 'https://images.pexels.com/photos/18649614/pexels-photo-18649614.jpeg?auto=compress&cs=tinysrgb&w=500' },
  },
  {
    label: 'Collections',
    to: '/shop',
    columns: [
      { title: 'Our Collections', links: collections.map((c) => ({ label: c.name, to: `/shop?collection=${c.id}` })) },
    ],
    feature: { title: 'The Summer Edit', text: 'Sunshine-ready styles', to: '/shop?collection=summer-edit', image: 'https://images.pexels.com/photos/8385866/pexels-photo-8385866.jpeg?auto=compress&cs=tinysrgb&w=500' },
  },
  { label: 'New Arrivals', to: '/shop?new=1&sort=newest' },
]
