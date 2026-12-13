import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { formatPrice } from './data.js'

export default function CartPage({ items, onQty, onRemove, onCheckout, onContinue }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <section className="mx-auto max-w-4xl px-5 py-12 md:py-16 lg:px-10">
      <h1 className="font-serif text-4xl font-medium uppercase md:text-5xl">Your cart</h1>

      {items.length === 0 ? (
        <div className="mt-12 rounded-3xl bg-brand-soft/60 px-6 py-16 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-brand" aria-hidden="true" />
          <p className="mt-4 font-serif text-2xl">Your cart is empty</p>
          <p className="mx-auto mt-2 max-w-sm text-sm text-plum/60">
            Add a little softness to your ritual — your favorites will show up here.
          </p>
          <button
            type="button"
            onClick={onContinue}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-plum px-6 py-3 text-[11px] font-semibold tracking-[0.18em] text-white transition hover:bg-plum-deep focus-visible:outline-2 focus-visible:outline-brand"
          >
            CONTINUE SHOPPING <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <>
          <ul className="mt-10 divide-y divide-pink-100">
            {items.map((item) => (
              <li key={item.id} className="flex flex-wrap items-center gap-5 py-6">
                <img src={item.img} alt={item.alt} className="h-24 w-24 rounded-2xl object-cover ring-1 ring-pink-100" />
                <div className="min-w-40 flex-1">
                  <h2 className="font-serif text-lg">{item.name}</h2>
                  <p className="mt-1 text-sm text-plum/60">{formatPrice(item.price)} each</p>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-plum/50 uppercase transition hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Remove
                  </button>
                </div>
                <div className="flex items-center rounded-full ring-1 ring-pink-200">
                  <button
                    type="button"
                    onClick={() => onQty(item.id, item.qty - 1)}
                    className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-brand"
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="w-6 text-center text-sm font-semibold" aria-label={`Quantity ${item.qty}`}>{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => onQty(item.id, item.qty + 1)}
                    className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-brand"
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <p className="w-20 text-right font-serif text-lg">{formatPrice(item.price * item.qty)}</p>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col items-start justify-between gap-6 border-t border-pink-100 pt-8 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onContinue}
              className="text-[11px] font-semibold tracking-[0.18em] text-plum/70 uppercase transition hover:text-plum focus-visible:outline-2 focus-visible:outline-brand"
            >
              ← Continue shopping
            </button>
            <div className="text-right">
              <p className="text-sm text-plum/60">
                Subtotal{' '}
                <span className="ml-2 font-serif text-2xl text-plum">{formatPrice(subtotal)}</span>
              </p>
              <p className="mt-1 text-xs text-plum/50">Shipping and taxes calculated at checkout.</p>
              <button
                type="button"
                onClick={onCheckout}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-plum px-7 py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white transition hover:bg-plum-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                PROCEED TO CHECKOUT <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
