export const PRODUCTS = [
  { id: 1, name: 'Radiant Glow Cleanser', price: 42.55, img: '/images/cleanser.jpg', alt: 'Pink pump bottle of SOLÉNE Radiant Glow Cleanser', featured: false },
  { id: 2, name: 'Daily Barrier Moisturizer', price: 42.55, img: '/images/moisturizer.jpg', alt: 'White tube of SOLÉNE Daily Barrier Moisturizer on silk fabric', featured: true },
  { id: 3, name: 'Barrier Moisturizer Refill', price: 42.55, img: '/images/refill.jpg', alt: 'Assortment of pink SOLÉNE skincare containers', featured: false },
  { id: 4, name: 'Radiant Glow Serum', price: 48.0, img: '/images/serum.jpg', alt: 'Amber glass dropper bottle of SOLÉNE Radiant Glow Serum on a pedestal', featured: false },
  { id: 5, name: 'Hydrating Rose Toner', price: 36.5, img: '/images/toner.jpg', alt: 'Hands pumping SOLÉNE Hydrating Rose Toner lotion', featured: false },
  { id: 6, name: 'Vitamin C Brightening Drops', price: 44.0, img: '/images/vitamin.jpg', alt: 'SOLÉNE Vitamin C Brightening Drops arranged with pink petals', featured: false },
]

export const IMAGE_OPTIONS = [
  { src: '/images/cleanser.jpg', label: 'Chai pump hồng (cleanser)' },
  { src: '/images/moisturizer.jpg', label: 'Tuýp kem trắng (moisturizer)' },
  { src: '/images/refill.jpg', label: 'Set mỹ phẩm hồng (flatlay)' },
  { src: '/images/hero.jpg', label: 'Hũ hồng trên cành gỗ (hero)' },
  { src: '/images/model.jpg', label: 'Người mẫu thoa kem (model)' },
]

export const formatPrice = (value) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })
