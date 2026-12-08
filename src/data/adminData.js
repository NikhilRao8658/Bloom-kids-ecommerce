import { products } from './products'
import { us } from './products'

const names = [
  ['Priya Sharma', 'Mumbai'], ['Arjun Nair', 'Kochi'], ['Kavya Reddy', 'Hyderabad'], ['Rohan Gupta', 'Delhi'],
  ['Meera Iyer', 'Chennai'], ['Vikram Singh', 'Jaipur'], ['Aisha Khan', 'Lucknow'], ['Neha Joshi', 'Pune'],
  ['Siddharth Rao', 'Bengaluru'], ['Ishita Das', 'Kolkata'], ['Aditya Menon', 'Thiruvananthapuram'], ['Pooja Patel', 'Ahmedabad'],
]

export const ORDER_STATUSES = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']

export const mockCustomers = names.map(([name, city], i) => ({
  id: `CUS-${1040 + i}`,
  name,
  email: `${name.split(' ')[0].toLowerCase()}@example.com`,
  city,
  orders: 2 + ((i * 7) % 9),
  spent: 2400 + ((i * 3917) % 18000),
  joined: new Date(2026, (i * 2) % 11, 3 + i).toISOString(),
  status: i % 5 === 3 ? 'Inactive' : 'Active',
}))

export const mockOrders = Array.from({ length: 14 }, (_, i) => {
  const c = mockCustomers[i % mockCustomers.length]
  const p1 = products[(i * 5) % products.length]
  const p2 = products[(i * 3 + 7) % products.length]
  const items = [
    { name: p1.name, image: p1.images[0], qty: 1 + (i % 2), price: p1.discountPrice, size: p1.sizes[0], color: p1.colors[0].name },
    ...(i % 3 === 0 ? [] : [{ name: p2.name, image: p2.images[0], qty: 1, price: p2.discountPrice, size: p2.sizes[1] ?? p2.sizes[0], color: p2.colors[0].name }]),
  ]
  const total = items.reduce((a, it) => a + it.price * it.qty, 0)
  return {
    id: `LB-${(84213 - i * 37).toString()}`,
    customer: c.name,
    email: c.email,
    city: c.city,
    date: new Date(2026, 11, 7 - Math.floor(i / 2), 10 + (i % 8), (i * 13) % 60).toISOString(),
    items,
    total,
    payment: i % 3 === 0 ? 'Cash on Delivery' : 'Online (demo)',
    status: ORDER_STATUSES[[0, 1, 2, 3, 3, 1, 2, 3, 4, 3, 2, 3, 3, 3][i]],
  }
})

// Monthly revenue in INR (mock)
export const salesByMonth = [
  { month: 'Jan', revenue: 182000, orders: 214 },
  { month: 'Feb', revenue: 168500, orders: 198 },
  { month: 'Mar', revenue: 211300, orders: 246 },
  { month: 'Apr', revenue: 239800, orders: 271 },
  { month: 'May', revenue: 276400, orders: 309 },
  { month: 'Jun', revenue: 251900, orders: 288 },
  { month: 'Jul', revenue: 228700, orders: 262 },
  { month: 'Aug', revenue: 264100, orders: 301 },
  { month: 'Sep', revenue: 298600, orders: 334 },
  { month: 'Oct', revenue: 356200, orders: 402 },
  { month: 'Nov', revenue: 412800, orders: 455 },
  { month: 'Dec', revenue: 198400, orders: 221 },
]

export const mockCoupons = [
  { id: 1, code: 'WELCOME20', discount: '20%', minOrder: 0, uses: 1284, expires: '2027-03-31', active: true },
  { id: 2, code: 'BLOOM10', discount: '10%', minOrder: 1500, uses: 642, expires: '2027-01-31', active: true },
  { id: 3, code: 'FLAT300', discount: '₹300', minOrder: 2500, uses: 318, expires: '2026-12-31', active: true },
  { id: 4, code: 'DIWALI25', discount: '25%', minOrder: 2000, uses: 2140, expires: '2026-11-15', active: false },
]

export const mockBanners = [
  { id: 1, title: 'Little Styles, Big Smiles!', placement: 'Homepage hero', image: us('1607453998774-d533f65dac99', 600), active: true },
  { id: 2, title: 'Made for Little Adventures', placement: 'Homepage promo', image: us('1476234251651-f353703a034d', 600), active: true },
  { id: 3, title: 'Winter Cosy Collection', placement: 'Shop header', image: us('1522771930-78848d9293e8', 600), active: false },
]

export const mockReviews = products.slice(0, 8).map((p, i) => ({
  id: i + 1,
  product: p.name,
  image: p.images[0],
  customer: names[(i + 3) % names.length][0],
  rating: [5, 4, 5, 3, 5, 4, 5, 2][i],
  text: [
    'Gorgeous quality and true to size. Washes beautifully.',
    'Lovely colour, sleeves run slightly long but my son loves it.',
    'Absolutely perfect for the party — so many compliments!',
    'Nice fabric but delivery took a day longer than expected.',
    'The softest romper I have ever bought. Ordering another colour.',
    'Great fit, my daughter wears it every weekend.',
    'Beautiful embroidery, looks even better in person.',
    'Colour was different from the photos. Exchange was easy though.',
  ][i],
  date: new Date(2026, 11, 6 - i).toISOString(),
  status: i === 7 ? 'Pending' : i === 3 ? 'Pending' : 'Published',
}))
