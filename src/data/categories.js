import { px, us } from './products'

export const categories = [
  { id: 'baby-boys', name: 'Baby Boys', blurb: 'Soft starts for little gents', image: us('1514090458221-65bb69cf63e6'), tint: 'bg-sage' },
  { id: 'baby-girls', name: 'Baby Girls', blurb: 'Tiny frills & cosy knits', image: px(10691614), tint: 'bg-blush' },
  { id: 'boys', name: 'Boys Wear', blurb: 'Built for big adventures', image: us('1502781252888-9143ba7f074e'), tint: 'bg-peach' },
  { id: 'girls', name: 'Girls Wear', blurb: 'Twirls, blooms & denim', image: px(34254189), tint: 'bg-blush' },
  { id: 'ethnic', name: 'Ethnic Wear', blurb: 'Festive, comfy & bright', image: px(34489787), tint: 'bg-peach' },
  { id: 'accessories', name: 'Accessories', blurb: 'The finishing touches', image: px(1619730), tint: 'bg-sage' },
]

export const categoryName = (id) => categories.find((c) => c.id === id)?.name ?? id

export const collections = [
  { id: 'summer-edit', name: 'The Summer Edit', blurb: 'Breezy cottons & sunny prints' },
  { id: 'party-wear', name: 'Party Wear', blurb: 'Tulle, bows & birthday magic' },
  { id: 'festive', name: 'Festive Collection', blurb: 'Celebration-ready ethnic styles' },
  { id: 'winter-cosy', name: 'Winter Cosy', blurb: 'Knits, fleece & snuggly layers' },
  { id: 'everyday-basics', name: 'Everyday Basics', blurb: 'Soft staples for every day' },
]

export const collectionName = (id) => collections.find((c) => c.id === id)?.name ?? id

export const ageCards = [
  { id: '0-2', label: '0–2 Years', title: 'Tiny Blooms', image: us('1566004100631-35d015d6a491'), bg: 'bg-blush' },
  { id: '2-5', label: '2–5 Years', title: 'Little Explorers', image: us('1516627145497-ae6968895b74'), bg: 'bg-sage' },
  { id: '5-8', label: '5–8 Years', title: 'Playground Pros', image: us('1503454537195-1dcabb73ffb9'), bg: 'bg-peach' },
  { id: '8-12', label: '8–12 Years', title: 'Big Kid Style', image: px(6951498), bg: 'bg-cream-deep' },
]

export const siteImages = {
  hero: us('1607453998774-d533f65dac99', 1400),
  heroInset: us('1471286174890-9c112ffca5b4', 600),
  promo: us('1476234251651-f353703a034d', 1800),
  story: us('1621452773781-0f992fd1f5cb', 1200),
  storyInset: us('1540479859555-17af45c78602', 600),
  newsletter: us('1559454403-b8fb88521f11', 900),
  auth: us('1609220136736-443140cffec6', 1200),
  about1: us('1502086223501-7ea6ecd79368', 1400),
  about2: us('1489710437720-ebb67ec84dd2', 900),
  megaMenu: px(12463593, 600),
}
