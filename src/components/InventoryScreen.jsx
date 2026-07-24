import { useState, useRef, useEffect } from 'react'
import { ScanBarcode, CheckCircle2, AlertTriangle, Plus, ImagePlus } from 'lucide-react'
import { categories, ICON_LIBRARY } from '../data/mockData'

const EMPTY_FORM = { name: '', category: 'Beverages', costPrice: '', price: '', stock: '', unit: 'piece', isWeighted: false, icon: null }

export default function InventoryScreen({ products, onAddProduct }) {
  const [tab, setTab] = useState('list') // list | add
  const [barcode, setBarcode] = useState('')
  const [form, setForm] = useState(EMPTY_FORM)
  const [stage, setStage] = useState('scan') // scan | form | duplicate | saved
  const [duplicateProduct, setDuplicateProduct] = useState(null)
  const barcodeRef = useRef(null)

  useEffect(() => { if (tab === 'add' && stage === 'scan') barcodeRef.current?.focus() }, [tab, stage])

  function handleBarcodeSubmit(e) {
    e.preventDefault()
    if (!barcode.trim()) { setStage('form'); return }
    const existing = products.find((p) => p.barcode === barcode.trim())
    if (existing) { setDuplicateProduct(existing); setStage('duplicate') } else { setStage('form') }
  }

  function handleSave(e) {
    e.preventDefault()
    onAddProduct({
      id: Date.now(),
      name: form.name,
      barcode: barcode.trim() || null,
      category: form.category,
      costPrice: parseFloat(form.costPrice) || 0,
      price: parseFloat(form.price) || 0,
      stock: parseFloat(form.stock) || 0,
      unit: form.unit,
      isWeighted: form.isWeighted,
      icon: form.icon,
    })
    setStage('saved')
    setTimeout(() => { setBarcode(''); setForm(EMPTY_FORM); setStage('scan') }, 1200)
  }

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin p-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-1">
          <h1 className="font-display font-extrabold text-2xl text-ink">Inventory</h1>
          <button onClick={() => setTab(tab === 'list' ? 'add' : 'list')} className="flex items-center gap-2 text-sm font-body font-semibold bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark">
            <Plus size={16} /> {tab === 'list' ? 'Add Product' : 'View Inventory'}
          </button>
        </div>
        <p className="text-muted font-body text-sm mb-6">
          {products.length} products in stock &middot; owner-only view (cost price &amp; profit visible)
        </p>

        {tab === 'list' && (
          <div className="bg-surface border border-line rounded-2xl divide-y divide-line overflow-hidden">
            {products.map((p) => (
              <div key={p.id} className="flex items-center gap-4 p-4">
                <div className="text-2xl w-10 text-center">{p.icon || '📦'}</div>
                <div className="flex-1 min-w-0">
                  <p className="font-body font-semibold text-sm text-ink">{p.name}</p>
                  <p className="font-mono text-xs text-muted">{p.barcode || 'no barcode'} · {p.category}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm text-ink">Rs {p.price} <span className="text-muted">sell</span></p>
                  <p className="font-mono text-xs text-muted">Rs {p.costPrice} cost</p>
                </div>
                <div className={`text-right w-20 font-mono text-sm ${p.stock <= 5 ? 'text-danger' : 'text-ink'}`}>
                  {p.stock} {p.unit}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'add' && (
          <>
            <form onSubmit={handleBarcodeSubmit} className="bg-surface border border-line rounded-2xl p-6 mb-5">
              <label className="text-xs font-mono uppercase tracking-wide text-muted mb-2 block">Step 1 — Barcode</label>
              <div className="relative">
                <ScanBarcode size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" />
                <input
                  ref={barcodeRef}
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  disabled={stage !== 'scan'}
                  placeholder="Scan now, or leave blank for no-barcode items"
                  className="w-full pl-12 pr-32 py-3.5 rounded-xl border border-line bg-bg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-60"
                />
                {stage === 'scan' && (
                  <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary-dark text-white text-xs font-body font-semibold px-4 py-2 rounded-lg">Continue</button>
                )}
              </div>
            </form>

            {stage === 'duplicate' && duplicateProduct && (
              <div className="bg-amber-light border border-amber/30 rounded-2xl p-6 mb-5">
                <div className="flex items-start gap-3">
                  <AlertTriangle size={20} className="text-amber shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-body font-semibold text-ink mb-1">This product already exists</p>
                    <p className="text-sm text-muted font-body mb-4">
                      "{duplicateProduct.name}" already has {duplicateProduct.stock} {duplicateProduct.unit} in stock. New delivery? Restock instead of duplicating.
                    </p>
                    <div className="flex gap-2">
                      <button onClick={() => { setBarcode(''); setStage('scan'); setDuplicateProduct(null) }} className="text-sm font-body font-semibold bg-surface border border-line px-4 py-2 rounded-lg hover:bg-bg">Cancel</button>
                      <button
                        onClick={() => { onAddProduct({ ...duplicateProduct, stock: duplicateProduct.stock + 1 }, true); setBarcode(''); setStage('scan'); setDuplicateProduct(null) }}
                        className="text-sm font-body font-semibold bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark"
                      >
                        Go to Restock
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {stage === 'form' && (
              <form onSubmit={handleSave} className="bg-surface border border-line rounded-2xl p-6 space-y-4">
                <label className="text-xs font-mono uppercase tracking-wide text-muted block -mb-2">Step 2 — Details</label>

                <div>
                  <label className="text-sm font-body font-medium text-ink mb-1.5 block">Product name</label>
                  <input required autoFocus value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Basmati Rice" className="w-full px-4 py-2.5 rounded-lg border border-line bg-bg font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>

                {!barcode.trim() && (
                  <div>
                    <label className="text-sm font-body font-medium text-ink mb-1.5 block flex items-center gap-1.5">
                      <ImagePlus size={14} /> Product image
                    </label>
                    <div className="flex flex-wrap gap-2 mb-2">
                      {ICON_LIBRARY.map((icon) => (
                        <button
                          type="button"
                          key={icon}
                          onClick={() => setForm({ ...form, icon })}
                          className={`w-10 h-10 rounded-lg border text-xl flex items-center justify-center ${form.icon === icon ? 'border-primary bg-primary-light' : 'border-line bg-bg'}`}
                        >
                          {icon}
                        </button>
                      ))}
                    </div>
                    <button type="button" className="text-xs font-body font-semibold text-primary underline">Or upload a real photo instead</button>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-body font-medium text-ink mb-1.5 block">Category</label>
                    <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-4 py-2.5 rounded-lg border border-line bg-bg font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                      {categories.filter((c) => c !== 'All').map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-body font-medium text-ink mb-1.5 block">Sold by</label>
                    <select
                      value={form.isWeighted ? 'weight' : 'piece'}
                      onChange={(e) => setForm({ ...form, isWeighted: e.target.value === 'weight', unit: e.target.value === 'weight' ? 'kg' : 'piece' })}
                      className="w-full px-4 py-2.5 rounded-lg border border-line bg-bg font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="piece">Piece</option>
                      <option value="weight">Weight (kg)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-body font-medium text-ink mb-1.5 block">Cost price</label>
                    <input required type="number" value={form.costPrice} onChange={(e) => setForm({ ...form, costPrice: e.target.value })} placeholder="Rs" className="w-full px-4 py-2.5 rounded-lg border border-line bg-bg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                  <div>
                    <label className="text-sm font-body font-medium text-ink mb-1.5 block">Selling price</label>
                    <input required type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="Rs" className="w-full px-4 py-2.5 rounded-lg border border-line bg-bg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                  <div>
                    <label className="text-sm font-body font-medium text-ink mb-1.5 block">{form.isWeighted ? 'Stock (kg)' : 'Stock (qty)'}</label>
                    <input required type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} placeholder="0" className="w-full px-4 py-2.5 rounded-lg border border-line bg-bg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button type="button" onClick={() => { setStage('scan'); setBarcode('') }} className="text-sm font-body font-semibold bg-bg border border-line px-4 py-2.5 rounded-lg hover:bg-line/50">Back</button>
                  <button type="submit" className="flex-1 bg-primary hover:bg-primary-dark text-white font-body font-bold py-2.5 rounded-lg">Save Product</button>
                </div>
              </form>
            )}

            {stage === 'saved' && (
              <div className="bg-primary-light border border-primary/20 rounded-2xl p-6 flex items-center gap-3">
                <CheckCircle2 size={22} className="text-primary" />
                <p className="font-body font-semibold text-primary-dark">Product saved — ready to scan the next item.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
