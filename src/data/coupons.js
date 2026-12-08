// Demo coupon codes — validated entirely on the client.
export const COUPONS = {
  WELCOME20: { code: 'WELCOME20', type: 'percent', value: 20, minOrder: 0, label: '20% off your first order' },
  BLOOM10: { code: 'BLOOM10', type: 'percent', value: 10, minOrder: 1500, label: '10% off orders above ₹1,500' },
  FLAT300: { code: 'FLAT300', type: 'flat', value: 300, minOrder: 2500, label: '₹300 off orders above ₹2,500' },
}

export const FREE_SHIPPING_THRESHOLD = 1499
export const STANDARD_SHIPPING = 99
export const EXPRESS_SHIPPING = 199
