import { useState } from 'react'
import { Search, Banknote, CreditCard, HandCoins } from 'lucide-react'

const METHOD_ICON = { cash: Banknote, card: CreditCard, udhaar: HandCoins }

export default function SalesScreen({ sales }) {
  const [search, setSearch] = useState('')

  const filtered = sales.filter(
    (s) => s.id.toLowerCase().includes(search.toLowerCase()) || (s.customer || '').toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display font-extrabold text-2xl text-ink mb-1">Sales History</h1>
        <p className="text-muted font-body text-sm mb-6">Every transaction, like a bank statement.</p>

        <div className="relative mb-5">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by receipt # or customer name…"
            className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-line bg-surface font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="bg-surface border border-line rounded-2xl divide-y divide-line overflow-hidden">
          {filtered.map((s) => {
            const Icon = METHOD_ICON[s.method]
            return (
              <div key={s.id} className="flex items-center gap-4 p-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${s.method === 'udhaar' ? 'bg-amber-light text-amber' : 'bg-primary-light text-primary'}`}>
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body font-semibold text-sm text-ink">
                    {s.id} {s.customer && <span className="text-muted font-normal">· {s.customer}</span>}
                  </p>
                  <p className="font-mono text-xs text-muted">{s.date} · {s.items} items · cashier {s.cashier}</p>
                </div>
                <p className="font-mono font-bold text-ink shrink-0">Rs {s.total.toFixed(2)}</p>
              </div>
            )
          })}
          {filtered.length === 0 && <p className="text-center text-muted font-body text-sm py-10">No matching transactions.</p>}
        </div>
      </div>
    </div>
  )
}
