import { useState } from 'react'
import { Pencil, Plus, Trash2, X } from 'lucide-react'
import { IMAGE_OPTIONS, formatPrice } from './data.js'

const EMPTY_FORM = { name: '', price: '', img: IMAGE_OPTIONS[0].src, alt: '', featured: false }

const inputCls =
  'w-full rounded-xl border border-pink-200 bg-white px-4 py-3 text-sm text-plum outline-none transition placeholder:text-plum/35 focus:border-brand focus:ring-2 focus:ring-brand/25'
const labelCls = 'mb-1.5 block text-[11px] font-semibold tracking-[0.14em] text-plum/70 uppercase'

export default function AdminPage({ products, onSave, onDelete }) {
  const [form, setForm] = useState(EMPTY_FORM)
  const patch = (field, value) => setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({ ...form, price: Number(form.price) })
    setForm(EMPTY_FORM)
  }

  const startEdit = (product) => {
    setForm({ ...product, price: String(product.price) })
    document.getElementById('admin-name')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const handleDelete = (product) => {
    if (window.confirm(`Delete "${product.name}"? It will disappear from the shop and any cart.`)) {
      onDelete(product.id)
      if (form.id === product.id) setForm(EMPTY_FORM)
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-12 md:py-16 lg:px-10">
      <p className="text-[11px] font-semibold tracking-[0.28em] text-brand">QUẢN TRỊ (DEMO — KHÔNG CÓ ĐĂNG NHẬP)</p>
      <h1 className="mt-3 font-serif text-4xl font-medium uppercase md:text-5xl">Admin · Sản phẩm</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-[380px_1fr]">
        {/* Add / edit form */}
        <form
          onSubmit={handleSubmit}
          className="h-fit rounded-3xl bg-brand-soft/60 p-6 ring-1 ring-pink-100 lg:sticky lg:top-24"
        >
          <h2 className="flex items-center justify-between font-serif text-2xl">
            {form.id ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}
            {form.id && (
              <button
                type="button"
                onClick={() => setForm(EMPTY_FORM)}
                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold tracking-wider text-plum/70 uppercase ring-1 ring-pink-200 transition hover:text-plum focus-visible:outline-2 focus-visible:outline-brand"
              >
                <X className="h-3 w-3" aria-hidden="true" /> Hủy sửa
              </button>
            )}
          </h2>

          <div className="mt-5 space-y-4">
            <div>
              <label htmlFor="admin-name" className={labelCls}>Tên sản phẩm</label>
              <input id="admin-name" required value={form.name} onChange={(e) => patch('name', e.target.value)} placeholder="Daily Barrier Moisturizer" className={inputCls} />
            </div>
            <div>
              <label htmlFor="admin-price" className={labelCls}>Giá (USD)</label>
              <input id="admin-price" required type="number" min="0.01" step="0.01" value={form.price} onChange={(e) => patch('price', e.target.value)} placeholder="42.55" className={inputCls} />
            </div>
            <div>
              <label htmlFor="admin-img" className={labelCls}>Ảnh</label>
              <select id="admin-img" value={form.img} onChange={(e) => patch('img', e.target.value)} className={inputCls}>
                {IMAGE_OPTIONS.map((option) => (
                  <option key={option.src} value={option.src}>{option.label}</option>
                ))}
              </select>
              <input
                aria-label="Hoặc dán URL ảnh tùy ý"
                value={IMAGE_OPTIONS.some((o) => o.src === form.img) ? '' : form.img}
                onChange={(e) => patch('img', e.target.value)}
                placeholder="…hoặc dán URL ảnh tùy ý"
                className={inputCls + ' mt-2'}
              />
              {form.img && (
                <img src={form.img} alt="" className="mt-3 h-28 w-full rounded-xl object-cover ring-1 ring-pink-100" />
              )}
            </div>
            <div>
              <label htmlFor="admin-alt" className={labelCls}>Mô tả ảnh (alt)</label>
              <input id="admin-alt" value={form.alt} onChange={(e) => patch('alt', e.target.value)} placeholder="Ảnh sản phẩm SOLÉNE" className={inputCls} />
            </div>
            <label className="flex cursor-pointer items-center gap-3 text-sm">
              <input type="checkbox" checked={form.featured} onChange={(e) => patch('featured', e.target.checked)} className="h-4 w-4 accent-[#571c38]" />
              Nổi bật (nút Add to cart màu đậm ở trang chủ)
            </label>
          </div>

          <button
            type="submit"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-plum py-3.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition hover:bg-plum-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {form.id ? 'Lưu thay đổi' : 'Thêm sản phẩm'}
          </button>
        </form>

        {/* Product list */}
        <div>
          <h2 className="font-serif text-2xl">Danh sách ({products.length})</h2>
          {products.length === 0 ? (
            <p className="mt-6 rounded-3xl bg-brand-soft/60 px-6 py-12 text-center text-sm text-plum/60">
              Chưa có sản phẩm nào — thêm sản phẩm đầu tiên bằng form bên trái.
            </p>
          ) : (
            <ul className="mt-5 divide-y divide-pink-100">
              {products.map((product) => (
                <li key={product.id} className="flex flex-wrap items-center gap-4 py-4">
                  <img src={product.img} alt={product.alt} className="h-16 w-16 rounded-2xl object-cover ring-1 ring-pink-100" />
                  <div className="min-w-40 flex-1">
                    <p className="font-serif text-lg">
                      {product.name}
                      {product.featured && (
                        <span className="ml-2 rounded-full bg-brand px-2 py-0.5 align-middle text-[10px] font-bold tracking-wider text-white uppercase">Nổi bật</span>
                      )}
                    </p>
                    <p className="text-sm text-plum/60">{formatPrice(product.price)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startEdit(product)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-4 py-2 text-[11px] font-semibold tracking-wider uppercase transition hover:bg-pink-100 focus-visible:outline-2 focus-visible:outline-brand"
                    aria-label={`Sửa ${product.name}`}
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" /> Sửa
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(product)}
                    className="inline-flex items-center gap-1.5 rounded-full ring-1 ring-pink-200 px-4 py-2 text-[11px] font-semibold tracking-wider text-plum/70 uppercase transition hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
                    aria-label={`Xóa ${product.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Xóa
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
