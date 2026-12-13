import { useEffect, useState } from 'react'
import {
  ShoppingBag, Search, Heart, Plus, Sparkles, ChevronDown,
  ArrowRight, Menu, X,
} from 'lucide-react'
import AdminPage from './AdminPage.jsx'
import CartPage from './CartPage.jsx'
import CheckoutPage from './CheckoutPage.jsx'
import { PRODUCTS, formatPrice } from './data.js'

const BENEFITS = [
  { title: 'DEEPLY HYDRATE', text: 'Five weights of hyaluronic acid draw water deep into the skin and lock it in for up to 72 hours of cushion-soft hydration.' },
  { title: 'GENTLY STRENGTHEN', text: 'Ceramides and panthenol rebuild the barrier layer, so skin stays calm, resilient and less reactive day after day.' },
  { title: 'NATURALLY GLOW', text: 'Niacinamide and rose extract revive luminosity without shimmer — the lit-from-within finish SOLÉNE is known for.' },
]

function PillButton({ label, icon: Icon, variant = 'dark', onClick, className = '' }) {
  const styles = {
    dark: 'bg-plum text-white hover:bg-plum-deep',
    light: 'bg-brand-soft text-plum hover:bg-pink-100',
    pink: 'bg-brand text-white hover:bg-pink-500',
  }
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-[11px] font-semibold tracking-[0.18em] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${styles[variant]} ${className}`}
    >
      {label}
      {Icon && (
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-white transition group-hover:scale-105">
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
    </button>
  )
}

export default function App() {
  const [view, setView] = useState('shop')
  const [cart, setCart] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('solene-cart-v1') || '[]')
      return saved.filter(
        (item) => PRODUCTS.some((p) => p.id === item.id) && Number.isFinite(item.qty) && item.qty > 0,
      )
    } catch {
      return []
    }
  }) // [{ id, qty }]

  useEffect(() => {
    localStorage.setItem('solene-cart-v1', JSON.stringify(cart))
  }, [cart])

  const [products, setProducts] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('solene-products-v1') || 'null')
      if (!Array.isArray(saved)) return PRODUCTS
      // Merge any new default products the browser has not saved yet.
      return [...saved, ...PRODUCTS.filter((p) => !saved.some((s) => s.id === p.id))]
    } catch {
      return PRODUCTS
    }
  })

  useEffect(() => {
    localStorage.setItem('solene-products-v1', JSON.stringify(products))
  }, [products])

  const saveProduct = (product) =>
    setProducts((prev) =>
      product.id
        ? prev.map((p) => (p.id === product.id ? { ...p, ...product } : p))
        : [...prev, { ...product, id: prev.reduce((max, p) => Math.max(max, p.id), 0) + 1 }],
    )
  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
    setCart((prev) => prev.filter((item) => item.id !== id))
  }
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)
  const cartItems = cart
    .map((item) => ({ ...products.find((p) => p.id === item.id), qty: item.qty }))
    .filter((item) => item.name)

  const goTo = (next) => {
    setView(next)
    window.scrollTo({ top: 0 })
  }
  const addToCart = (id) =>
    setCart((prev) => {
      const found = prev.find((item) => item.id === id)
      return found
        ? prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item))
        : [...prev, { id, qty: 1 }]
    })
  const setQty = (id, qty) =>
    setCart((prev) =>
      qty <= 0
        ? prev.filter((item) => item.id !== id)
        : prev.map((item) => (item.id === id ? { ...item, qty } : item)),
    )
  const removeItem = (id) => setCart((prev) => prev.filter((item) => item.id !== id))
  const [favorites, setFavorites] = useState([])
  const [showAllProducts, setShowAllProducts] = useState(false)
  const [openBenefit, setOpenBenefit] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const toggleFavorite = (id) =>
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))

  const navLink = 'text-[11px] font-semibold tracking-[0.18em] text-plum/80 transition hover:text-plum'

  return (
    <div className="min-h-screen bg-white font-sans text-plum antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-pink-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-10">
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            <a href="#story" className={navLink}>STORY</a>
            <a href="#blends" className={navLink}>BLENDS</a>
            <a href="#blends" className={navLink + ' inline-flex items-center gap-1.5'}>
              SEARCH <Search className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full hover:bg-brand-soft md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <a
            href="#"
            onClick={(e) => { e.preventDefault(); goTo('shop') }}
            className="font-serif text-[26px] font-medium tracking-[0.08em] text-plum"
          >
            SOLÉNE
          </a>

          <div className="flex items-center gap-8">
            <nav className="hidden items-center gap-8 md:flex" aria-label="Secondary">
              <a href="#contact" className={navLink}>CONTACT</a>
              <a href="#ritual" className={navLink + ' inline-flex items-center gap-1'}>
                PAGES <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button type="button" onClick={() => goTo('admin')} className={navLink}>
                ADMIN
              </button>
            </nav>
            <button
              type="button"
              onClick={() => goTo('cart')}
              className="relative grid h-9 w-9 place-items-center rounded-full transition hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-brand"
              aria-label={`Shopping cart, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-brand text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-4 border-t border-pink-100 px-5 py-4 md:hidden" aria-label="Mobile">
            <a href="#story" className={navLink} onClick={() => setMenuOpen(false)}>STORY</a>
            <a href="#blends" className={navLink} onClick={() => setMenuOpen(false)}>BLENDS</a>
            <a href="#ritual" className={navLink} onClick={() => setMenuOpen(false)}>RITUAL</a>
            <a href="#contact" className={navLink} onClick={() => setMenuOpen(false)}>CONTACT</a>
            <button type="button" className={navLink + ' text-left'} onClick={() => { setMenuOpen(false); goTo('admin') }}>ADMIN</button>
          </nav>
        )}
      </header>

      <main>
        {view === 'admin' && (
          <AdminPage products={products} onSave={saveProduct} onDelete={deleteProduct} />
        )}
        {view === 'cart' && (
          <CartPage
            items={cartItems}
            onQty={setQty}
            onRemove={removeItem}
            onCheckout={() => goTo('checkout')}
            onContinue={() => goTo('shop')}
          />
        )}
        {view === 'checkout' && (
          <CheckoutPage
            items={cartItems}
            onBack={() => goTo('cart')}
            onPlaceOrder={() => setCart([])}
            onContinue={() => goTo('shop')}
          />
        )}
        {view === 'shop' && (
        <>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1440px] grid-cols-4 px-10 lg:grid" aria-hidden="true">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="border-l border-pink-100/80 last:border-r" />
            ))}
          </div>
          <div
            className="pointer-events-none absolute left-1/2 top-[340px] h-[560px] w-[560px] -translate-x-1/2 rounded-full border border-pink-100"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-4xl px-5 pt-14 text-center md:pt-20">
            <h1 className="font-serif text-[42px] leading-[1.04] font-medium uppercase sm:text-6xl lg:text-[72px]">
              The softness your<br />skin deserves
            </h1>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-plum/60">
              A weightless barrier moisturizer that melts into skin, locks in
              lasting hydration, and leaves a soft natural glow.
            </p>
            <div className="mt-8">
              <PillButton label="SHOP NOW" icon={ShoppingBag} onClick={() => document.getElementById('blends')?.scrollIntoView({ behavior: 'smooth' })} />
            </div>
          </div>

          <div className="relative mx-auto mt-6 max-w-6xl px-5 md:mt-2">
            <img
              src="/images/hero.jpg"
              alt="SOLÉNE Barrier Moisturizer pink jar resting on a wooden branch over green moss, surrounded by pink cosmos flowers"
              className="aspect-[16/11] w-full object-cover object-[center_38%] sm:aspect-[16/9]"
            />
          </div>
        </section>

        {/* Benefits */}
        <section id="story" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24 lg:px-10">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-brand">THE SOLÉNE RITUAL</p>
            <div className="mt-4">
              {BENEFITS.map((benefit, i) => {
                const open = openBenefit === i
                return (
                  <div key={benefit.title} className="border-t border-pink-100 last:border-b">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-5 text-left focus-visible:outline-2 focus-visible:outline-brand"
                      aria-expanded={open}
                      onClick={() => setOpenBenefit(open ? -1 : i)}
                    >
                      <span className="font-serif text-base tracking-[0.14em]">{benefit.title}</span>
                      <Plus className={`h-4 w-4 text-brand transition-transform duration-300 ${open ? 'rotate-45' : ''}`} aria-hidden="true" />
                    </button>
                    {open && <p className="max-w-md pb-5 text-sm leading-relaxed text-plum/65">{benefit.text}</p>}
                  </div>
                )
              })}
            </div>
            <div className="mt-8">
              <PillButton label="LEARN MORE" icon={ArrowRight} onClick={() => document.getElementById('ritual')?.scrollIntoView({ behavior: 'smooth' })} />
            </div>
          </div>
          <img
            src="/images/model.jpg"
            alt="Woman smiling with her eyes closed while applying cream to her cheek"
            className="h-72 w-full rounded-2xl object-cover object-top md:h-[380px]"
          />
        </section>

        {/* Products */}
        <section id="blends" className="bg-gradient-to-b from-brand-soft/70 to-white py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-5 lg:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-serif text-3xl leading-tight font-medium uppercase md:text-[40px]">
                A quiet approach to<br />skincare.
              </h2>
              <p className="max-w-xs text-sm leading-relaxed text-plum/60">
                Six essentials, nothing more. Each formula is made to layer
                softly and work together, morning and night.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {(showAllProducts ? products : products.slice(0, 3)).map((product) => {
                const fav = favorites.includes(product.id)
                return (
                  <article
                    key={product.id}
                    className="group overflow-hidden rounded-2xl bg-white shadow-[0_10px_40px_rgba(87,28,56,0.07)] ring-1 ring-pink-100 transition hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(87,28,56,0.12)]"
                  >
                    <div className="relative">
                      <img src={product.img} alt={product.alt} className="h-64 w-full object-cover" loading="lazy" />
                      <button
                        type="button"
                        onClick={() => toggleFavorite(product.id)}
                        aria-label={fav ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
                        aria-pressed={fav}
                        className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/85 shadow-sm backdrop-blur transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-brand"
                      >
                        <Heart className={`h-4 w-4 transition ${fav ? 'fill-brand text-brand' : 'text-plum/60'}`} aria-hidden="true" />
                      </button>
                    </div>
                    <div className="p-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-[13px] font-semibold">{product.name}</h3>
                        <span className="font-serif text-[15px]">{formatPrice(product.price)}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(product.id)}
                        className={`mt-4 flex w-full items-center justify-between rounded-full py-1.5 pl-5 pr-1.5 text-[10px] font-semibold tracking-[0.18em] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                          product.featured
                            ? 'bg-plum text-white hover:bg-plum-deep'
                            : 'bg-brand-soft text-plum hover:bg-pink-100'
                        }`}
                      >
                        ADD TO CART
                        <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-white">
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    </div>
                  </article>
                )
              })}
            </div>

            {products.length > 3 && (
              <div className="mt-10 text-center">
                <PillButton
                  label={showAllProducts ? 'THU GỌN' : 'XEM THÊM'}
                  icon={showAllProducts ? ChevronDown : Plus}
                  variant="light"
                  className={showAllProducts ? '[&>span]:rotate-180' : ''}
                  onClick={() => {
                    setShowAllProducts((v) => !v)
                    if (showAllProducts) {
                      document.getElementById('blends')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                />
                <p className="mt-3 text-xs text-plum/50">
                  Đang hiển thị {showAllProducts ? products.length : Math.min(3, products.length)} / {products.length} sản phẩm
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Pink ritual */}
        <section
          id="ritual"
          className="relative overflow-hidden bg-gradient-to-b from-[#f58fc0] to-[#ef6fab] py-20 md:py-28"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)', backgroundSize: '26px 26px' }}
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-4xl px-5 text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-1.5 text-[10px] font-semibold tracking-[0.28em] text-white">
              FORMULATED WITH INTENT <Sparkles className="h-3 w-3" aria-hidden="true" />
            </p>
            <h2 className="mt-6 font-serif text-3xl leading-tight font-medium text-white uppercase md:text-5xl">
              Experience a pure way<br />to love your skin.
            </h2>

            <div className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-4 md:gap-5">
              <img src="/images/face1.jpg" alt="Woman gently touching her cheek with eyes closed" className="h-24 w-24 rounded-full object-cover ring-4 ring-white/25 md:h-28 md:w-28" loading="lazy" />
              <img src="/images/face2.jpg" alt="Woman in pink holding a SOLÉNE serum bottle" className="h-24 w-24 rounded-full object-cover ring-4 ring-white/25 md:h-28 md:w-28" loading="lazy" />
              <img src="/images/face3.jpg" alt="Woman applying cream to glowing skin" className="h-24 w-24 rounded-full object-cover ring-4 ring-white/25 md:h-28 md:w-28" loading="lazy" />
              <span className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-[11px] font-semibold tracking-[0.16em] text-plum shadow-lg">
                NATURAL GLOW
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-white">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </span>
              <img src="/images/face4.jpg" alt="Close-up of dewy, healthy skin" className="h-24 w-24 rounded-full object-cover ring-4 ring-white/25 md:h-28 md:w-28" loading="lazy" />
              <img src="/images/face5.jpg" alt="Hand scooping pink cream from a SOLÉNE jar" className="h-24 w-24 rounded-full object-cover ring-4 ring-white/25 md:h-28 md:w-28" loading="lazy" />
              <span className="grid h-24 w-24 place-items-center rounded-full bg-plum text-white ring-4 ring-white/25 md:h-28 md:w-28" aria-hidden="true">
                <Sparkles className="h-8 w-8" />
              </span>
            </div>
          </div>
        </section>

        {/* Product experience */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24 lg:px-10">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.28em] text-plum/70">
              PRODUCT EXPERIENCE <span className="h-2 w-2 rounded-[3px] bg-brand" aria-hidden="true" />
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-[1.08] font-medium uppercase md:text-5xl">
              Soft nourishing<br />and tender
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-plum/65">
              From the first touch, the Daily Barrier Moisturizer melts into a
              weightless veil that transforms everyday ritual into a moment of
              soft, soothing self-care.
            </p>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-pink-100 pt-8">
              {[
                ['72h', 'hydration'],
                ['5×', 'ceramides'],
                ['0%', 'fragrance'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="order-2 mt-1 text-[11px] font-semibold tracking-[0.14em] text-plum/55 uppercase">{label}</dt>
                  <dd className="font-serif text-3xl text-plum">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img
            src="/images/refill.jpg"
            alt="Assortment of pink SOLÉNE skincare containers and tubes"
            className="h-[380px] w-full rounded-3xl object-cover md:h-[460px]"
            loading="lazy"
          />
        </section>
        </>
        )}
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-plum text-pink-100">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center lg:px-10">
          <p className="font-serif text-4xl font-medium tracking-[0.08em] text-white">SOLÉNE</p>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-pink-200/80">
            Join the list for early access to new blends, rituals and members-only offers.
          </p>
          {subscribed ? (
            <p className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm text-white" role="status">
              <Sparkles className="h-4 w-4 text-brand" aria-hidden="true" />
              Welcome to the ritual — please check your inbox.
            </p>
          ) : (
            <form
              className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-full bg-white/10 p-1.5 ring-1 ring-white/15 focus-within:ring-brand"
              onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSubscribed(true) }}
            >
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-transparent px-4 py-2 text-sm text-white outline-none placeholder:text-pink-200/60"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-brand px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-white transition hover:bg-pink-500 focus-visible:outline-2 focus-visible:outline-white"
              >
                JOIN
              </button>
            </form>
          )}
          <nav className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] font-semibold tracking-[0.18em]" aria-label="Footer">
            <a href="#story" className="transition hover:text-white">STORY</a>
            <a href="#blends" className="transition hover:text-white">BLENDS</a>
            <a href="#ritual" className="transition hover:text-white">RITUAL</a>
            <a href="#" className="transition hover:text-white">CONTACT</a>
          </nav>
          <p className="mt-8 text-xs text-pink-200/50">© 2026 SOLÉNE. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
