import { useState } from 'react'
import { ArrowLeft, CheckCircle2, CreditCard, Lock } from 'lucide-react'
import { formatPrice } from './data.js'

// VAT rate applied on the subtotal — change this one number to adjust the tax.
const TAX_RATE = 0.1
const STANDARD_SHIPPING = 6.95
const EXPRESS_SHIPPING = 14.95
const FREE_SHIPPING_FROM = 75

const inputCls =
  'w-full rounded-xl border border-pink-200 bg-white px-4 py-3 text-sm text-plum outline-none transition placeholder:text-plum/35 focus:border-brand focus:ring-2 focus:ring-brand/25'
const labelCls = 'mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-plum/70 uppercase'

export default function CheckoutPage({ items, onBack, onPlaceOrder, onContinue }) {
  const [shipping, setShipping] = useState('standard')
  const [payment, setPayment] = useState('card')
  const [placed, setPlaced] = useState(null)

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const shippingCost =
    shipping === 'express'
      ? EXPRESS_SHIPPING
      : subtotal >= FREE_SHIPPING_FROM
        ? 0
        : STANDARD_SHIPPING
  const tax = subtotal * TAX_RATE
  const total = subtotal + shippingCost + tax

  const handleSubmit = (e) => {
    e.preventDefault()
    const orderId = `SL-${Math.floor(100000 + Math.random() * 900000)}`
    setPlaced({ orderId, total, count: items.reduce((s, i) => s + i.qty, 0) })
    onPlaceOrder()
  }

  if (placed) {
    return (
      <section className="mx-auto max-w-2xl px-5 py-20 text-center md:py-28">
        <CheckCircle2 className="mx-auto h-14 w-14 text-brand" aria-hidden="true" />
        <h1 className="mt-6 font-serif text-4xl font-medium uppercase md:text-5xl">Order placed</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-plum/65">
          Thank you — order <span className="font-semibold text-plum">{placed.orderId}</span> for{' '}
          {placed.count} item{placed.count === 1 ? '' : 's'} totalling{' '}
          <span className="font-semibold text-plum">{formatPrice(placed.total)}</span> is confirmed.
          A confirmation email is on its way to you.
        </p>
        <button
          type="button"
          onClick={onContinue}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-plum px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white transition hover:bg-plum-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          CONTINUE SHOPPING
        </button>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 md:py-16 lg:px-10">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-plum/70 uppercase transition hover:text-plum focus-visible:outline-2 focus-visible:outline-brand"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to cart
      </button>
      <h1 className="mt-4 font-serif text-4xl font-medium uppercase md:text-5xl">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          {/* Contact + delivery */}
          <fieldset>
            <legend className="font-serif text-2xl">Delivery details</legend>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="co-name" className={labelCls}>Full name</label>
                <input id="co-name" name="name" required autoComplete="name" placeholder="Jane Nguyen" className={inputCls} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="co-email" className={labelCls}>Email</label>
                <input id="co-email" name="email" type="email" required autoComplete="email" placeholder="jane@example.com" className={inputCls} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="co-address" className={labelCls}>Address</label>
                <input id="co-address" name="address" required autoComplete="street-address" placeholder="123 Rose Street, Apt 4" className={inputCls} />
              </div>
              <div>
                <label htmlFor="co-city" className={labelCls}>City</label>
                <input id="co-city" name="city" required autoComplete="address-level2" placeholder="Ho Chi Minh City" className={inputCls} />
              </div>
              <div>
                <label htmlFor="co-zip" className={labelCls}>ZIP / Postal code</label>
                <input id="co-zip" name="zip" required autoComplete="postal-code" placeholder="700000" className={inputCls} />
              </div>
            </div>
          </fieldset>

          {/* Shipping */}
          <fieldset>
            <legend className="font-serif text-2xl">Shipping method</legend>
            <div className="mt-5 space-y-3">
              {[
                { id: 'standard', label: 'Standard (3–5 business days)', price: subtotal >= FREE_SHIPPING_FROM ? 0 : STANDARD_SHIPPING },
                { id: 'express', label: 'Express (1–2 business days)', price: EXPRESS_SHIPPING },
              ].map((option) => (
                <label
                  key={option.id}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-sm transition has-focus-visible:ring-2 has-focus-visible:ring-brand/40 ${
                    shipping === option.id ? 'border-brand bg-brand-soft/60' : 'border-pink-200 hover:border-pink-300'
                  }`}
                >
                  <span className="inline-flex items-center gap-3">
                    <input type="radio" name="shipping" value={option.id} checked={shipping === option.id} onChange={() => setShipping(option.id)} className="accent-[#571c38]" />
                    {option.label}
                    {option.price === 0 && <span className="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">Free</span>}
                  </span>
                  <span className="font-semibold">{formatPrice(option.price)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Payment */}
          <fieldset>
            <legend className="font-serif text-2xl">Payment</legend>
            <div className="mt-5 space-y-3">
              <label className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition ${payment === 'card' ? 'border-brand bg-brand-soft/60' : 'border-pink-200 hover:border-pink-300'}`}>
                <input type="radio" name="payment" value="card" checked={payment === 'card'} onChange={() => setPayment('card')} className="accent-[#571c38]" />
                <CreditCard className="h-4 w-4 text-brand" aria-hidden="true" /> Credit / debit card
              </label>
              {payment === 'card' && (
                <div className="grid gap-4 rounded-xl border border-pink-100 bg-brand-soft/40 p-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="co-card" className={labelCls}>Card number</label>
                    <input id="co-card" inputMode="numeric" required={payment === 'card'} autoComplete="cc-number" placeholder="4242 4242 4242 4242" maxLength={19} className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="co-exp" className={labelCls}>Expiry (MM/YY)</label>
                    <input id="co-exp" required={payment === 'card'} autoComplete="cc-exp" placeholder="12/28" maxLength={5} className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="co-cvc" className={labelCls}>CVC</label>
                    <input id="co-cvc" required={payment === 'card'} autoComplete="cc-csc" inputMode="numeric" placeholder="123" maxLength={4} className={inputCls} />
                  </div>
                </div>
              )}
              <label className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 text-sm transition ${payment === 'cod' ? 'border-brand bg-brand-soft/60' : 'border-pink-200 hover:border-pink-300'}`}>
                <input type="radio" name="payment" value="cod" checked={payment === 'cod'} onChange={() => setPayment('cod')} className="accent-[#571c38]" />
                Cash on delivery
              </label>
            </div>
            <p className="mt-3 text-xs text-plum/50">Demo checkout — no real payment is processed.</p>
          </fieldset>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-3xl bg-brand-soft/60 p-6 ring-1 ring-pink-100 lg:sticky lg:top-24">
          <h2 className="font-serif text-xl">Order summary</h2>
          <ul className="mt-5 space-y-4">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <img src={item.img} alt="" className="h-12 w-12 rounded-xl object-cover ring-1 ring-pink-100" />
                <span className="flex-1 text-sm">
                  {item.name}
                  <span className="block text-xs text-plum/55">Qty {item.qty}</span>
                </span>
                <span className="text-sm font-semibold">{formatPrice(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2.5 border-t border-pink-200/70 pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-plum/65">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-plum/65">Shipping</dt>
              <dd>{shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-plum/65">Tax (VAT {Math.round(TAX_RATE * 100)}%)</dt>
              <dd>{formatPrice(tax)}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-pink-200/70 pt-4">
              <dt className="font-semibold">Total</dt>
              <dd className="font-serif text-2xl">{formatPrice(total)}</dd>
            </div>
          </dl>
          <button
            type="submit"
            disabled={items.length === 0}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-plum py-4 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition hover:bg-plum-deep disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Place order — {formatPrice(total)}
          </button>
        </aside>
      </form>
    </section>
  )
}
