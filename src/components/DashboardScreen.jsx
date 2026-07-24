import { useState, useRef, useMemo } from 'react'
import { Search, ScanBarcode, Trash2, Plus, Minus, X, CheckCircle2 } from 'lucide-react'
import { categories } from '../data/mockData'
import UdhaarModal from './UdhaarModal'

function QuantityModal({ product, onConfirm, onCancel }) {
  const [qty, setQty] = useState(product.isWeighted ? '1.0' : '1')
  return (
    <div className="fixed inset-0 bg-ink/40 flex items-center justify-center z-50 px-4">
      <div className="bg-surface rounded-2xl shadow-xl w-full max-w-sm p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-xs font-mono text-muted uppercase tracking-wide">
              {product.isWeighted ? 'Enter weight' : 'Enter quantity'}
            </p>
            <h3 className="font-display font-bold text-lg text-ink">{product.name}</h3>
          </div>
          <button onClick={onCancel} className="text-muted hover:text-ink"><X size={20} /></button>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <button
            className="w-11 h-11 rounded-xl bg-bg border border-line flex items-center justify-center hover:bg-line/50"
            onClick={() => setQty((q) => String(Math.max(0, parseFloat(q || 0) - (product.isWeighted ? 0.5 : 1))))}
          >
            <Minus size={18} />
          </button>
          <input
            autoFocus
            type="number"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            className="flex-1 text-center font-mono text-2xl font-bold border border-line rounded-xl py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            className="w-11 h-11 rounded-xl bg-bg border border-line flex items-center justify-center hover:bg-line/50"
            onClick={() => setQty((q) => String(parseFloat(q || 0) + (product.isWeighted ? 0.5 : 1)))}
          >
            <Plus size={18} />
          </button>
        </div>
        <p className="text-xs text-muted font-body mb-5">
          {product.isWeighted ? 'kg' : 'pieces'} &middot; Rs {product.price} per {product.unit}
        </p>
        <button
          onClick={() => onConfirm(parseFloat(qty) || 0)}
          className="w-full bg-primary hover:bg-primary-dark text-white font-body font-semibold py-3 rounded-xl transition-colors"
        >
          Add to Bill
        </button>
      </div>
    </div>
  )
}

function ProductTile({ product, onSelect }) {
  const lowStock = product.stock <= 5
  return (
    <button
      onClick={() => onSelect(product)}
      className="price-tag-notch relative bg-surface border border-line rounded-xl p-3.5 text-left hover:border-primary hover:shadow-md transition-all active:scale-[0.97]"
    >
      {lowStock && (
        <span className="absolute top-2 right-2 text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-full bg-amber-light text-amber">LOW</span>
      )}
      <div className="text-2xl mb-2">{product.icon || '📦'}</div>
      <p className="font-body font-semibold text-sm text-ink leading-snug mb-2 min-h-[2.5rem]">{product.name}</p>
      <div className="flex items-end justify-between">
        <span className="text-[11px] font-mono text-muted">{product.isWeighted ? '/kg' : `stock ${product.stock}`}</span>
        <span className="font-mono font-bold text-primary text-base">Rs {product.price}</span>
      </div>
    </button>
  )
}

export default function DashboardScreen({ products, customers, onCompleteSale, onAddCustomer, cashierName }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])
  const [pendingProduct, setPendingProduct] = useState(null)
  const [showUdhaar, setShowUdhaar] = useState(false)
  const [saved, setSaved] = useState(false)
  const scanRef = useRef(null)

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [products, activeCategory, search])

  function handleScanEnter(e) {
    if (e.key !== 'Enter') return
    const match = products.find((p) => p.barcode === search.trim())
    if (match) {
      addToCart(match, 1)
      setSearch('')
    }
  }

  function addToCart(product, qty) {
    if (qty <= 0) return
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      if (existing) return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i))
      return [...prev, { ...product, qty }]
    })
    setPendingProduct(null)
  }

  function updateQty(id, delta) {
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(0, +(i.qty + delta).toFixed(2)) } : i)).filter((i) => i.qty > 0)
    )
  }

  const total = cart.reduce((sum, i) => sum + i.qty * i.price, 0)

  function finishSale(method, customer = null) {
    onCompleteSale({ items: cart, total, method, customer, cashier: cashierName })
    setCart([])
    setShowUdhaar(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  function handleUdhaarConfirm(customer) {
    if (customer.isNew) onAddCustomer(customer)
    finishSale('udhaar', customer.name)
  }

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Part 1: product grid */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="px-6 pt-5 pb-3 border-b border-line bg-surface">
          <div className="relative mb-4">
            <ScanBarcode size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input
              ref={scanRef}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={handleScanEnter}
              placeholder="Scan barcode, or type item name…"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-line bg-bg font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:bg-surface"
            />
            <Search size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted" />
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-thin pb-1">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCategory(c)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-body font-medium transition-colors ${activeCategory === c ? 'bg-primary text-white' : 'bg-bg text-muted hover:bg-line'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto scrollbar-thin p-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((p) => <ProductTile key={p.id} product={p} onSelect={setPendingProduct} />)}
          </div>
        </div>
      </div>

      {/* Part 2: the bill */}
      <div className="w-[360px] shrink-0 bg-surface border-l border-line flex flex-col">
        <div className="px-5 h-14 flex items-center justify-between border-b border-line">
          <h2 className="font-display font-bold text-ink">Current Bill</h2>
          <span className="text-xs font-mono text-muted">{cart.length} items</span>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-4 py-3 space-y-2">
          {cart.length === 0 && <p className="text-sm text-muted font-body text-center mt-10">Bill is empty — scan or tap a product.</p>}
          {cart.map((item) => (
            <div key={item.id} className="flex items-center gap-2 bg-bg rounded-xl p-2.5">
              <div className="flex-1 min-w-0">
                <p className="font-body font-medium text-sm text-ink truncate">{item.name}</p>
                <p className="font-mono text-xs text-muted">Rs {item.price} × {item.qty}{item.isWeighted ? 'kg' : ''}</p>
              </div>
              <button onClick={() => updateQty(item.id, item.isWeighted ? -0.5 : -1)} className="w-7 h-7 rounded-lg bg-surface border border-line flex items-center justify-center"><Minus size={14} /></button>
              <span className="font-mono text-sm w-8 text-center">{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.isWeighted ? 0.5 : 1)} className="w-7 h-7 rounded-lg bg-surface border border-line flex items-center justify-center"><Plus size={14} /></button>
              <button onClick={() => setCart((prev) => prev.filter((i) => i.id !== item.id))} className="text-danger/70 hover:text-danger ml-1"><Trash2 size={16} /></button>
            </div>
          ))}
        </div>

        <div className="border-t border-line p-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-body text-muted text-sm">Total</span>
            <span className="font-mono font-extrabold text-2xl text-ink">Rs {total.toFixed(2)}</span>
          </div>

          {saved ? (
            <div className="flex items-center gap-2 justify-center bg-primary-light text-primary-dark font-body font-semibold py-3.5 rounded-xl">
              <CheckCircle2 size={18} /> Sale complete
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-2">
              <button disabled={cart.length === 0} onClick={() => finishSale('cash')} className="py-2.5 rounded-lg text-xs font-body font-semibold bg-primary text-white disabled:bg-line disabled:text-muted">Cash</button>
              <button disabled={cart.length === 0} onClick={() => finishSale('card')} className="py-2.5 rounded-lg text-xs font-body font-semibold bg-primary text-white disabled:bg-line disabled:text-muted">Card</button>
              <button disabled={cart.length === 0} onClick={() => setShowUdhaar(true)} className="py-2.5 rounded-lg text-xs font-body font-semibold bg-amber text-white disabled:bg-line disabled:text-muted">Udhaar</button>
            </div>
          )}
        </div>
      </div>

      {pendingProduct && (
        <QuantityModal product={pendingProduct} onCancel={() => setPendingProduct(null)} onConfirm={(qty) => addToCart(pendingProduct, qty)} />
      )}
      {showUdhaar && (
        <UdhaarModal customers={customers} total={total} onCancel={() => setShowUdhaar(false)} onConfirm={handleUdhaarConfirm} />
      )}
    </div>
  )
}
