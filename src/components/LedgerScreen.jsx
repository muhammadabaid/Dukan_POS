import { useState, useMemo } from 'react'
import { Search, X, AlertTriangle } from 'lucide-react'

function CustomerDetail({ customer, onClose, onRecordPayment }) {
  const [amount, setAmount] = useState('')
  const overLimit = customer.limit > 0 && customer.balance > customer.limit

  return (
    <div className="fixed inset-0 bg-ink/40 flex items-center justify-center z-50 px-4">
      <div className="bg-surface rounded-2xl shadow-xl w-full max-w-md p-6 max-h-[85vh] overflow-y-auto scrollbar-thin">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-display font-bold text-lg text-ink">{customer.name}</h3>
            <p className="font-mono text-xs text-muted">{customer.phone} · {customer.address}</p>
          </div>
          <button onClick={onClose} className="text-muted hover:text-ink"><X size={20} /></button>
        </div>

        <div className={`rounded-xl p-4 mb-4 ${overLimit ? 'bg-danger-light' : 'bg-primary-light'}`}>
          <p className="text-xs font-mono uppercase tracking-wide text-muted mb-1">Outstanding Balance</p>
          <p className={`font-mono font-extrabold text-2xl ${overLimit ? 'text-danger' : 'text-primary-dark'}`}>Rs {customer.balance.toLocaleString()}</p>
          {overLimit && <p className="text-xs font-body text-danger flex items-center gap-1 mt-1"><AlertTriangle size={12} /> Over credit limit of Rs {customer.limit.toLocaleString()}</p>}
        </div>

        <div className="flex gap-2 mb-5">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount received"
            className="flex-1 px-4 py-2.5 rounded-lg border border-line bg-bg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={() => { if (amount) { onRecordPayment(customer.id, parseFloat(amount)); setAmount('') } }}
            className="bg-primary hover:bg-primary-dark text-white font-body font-semibold px-4 py-2.5 rounded-lg text-sm"
          >
            Record Payment
          </button>
        </div>

        <p className="text-xs font-mono uppercase tracking-wide text-muted mb-2">History</p>
        <div className="space-y-2">
          {customer.history.slice().reverse().map((h, i) => (
            <div key={i} className="flex justify-between items-center bg-bg rounded-lg p-2.5">
              <span className={`text-sm font-body font-medium ${h.type === 'payment' ? 'text-primary' : 'text-ink'}`}>
                {h.type === 'payment' ? 'Payment received' : 'Credit sale'}
              </span>
              <span className="font-mono text-sm text-muted">{h.date} · Rs {h.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function LedgerScreen({ customers, onRecordPayment }) {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const sorted = useMemo(
    () => [...customers].filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)).sort((a, b) => b.balance - a.balance),
    [customers, search]
  )

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display font-extrabold text-2xl text-ink mb-1">Customer Ledger</h1>
        <p className="text-muted font-body text-sm mb-6">Udhaar balances, sorted by highest owed.</p>

        <div className="relative mb-5">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or phone…"
            className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-line bg-surface font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="bg-surface border border-line rounded-2xl divide-y divide-line overflow-hidden">
          {sorted.map((c) => {
            const overLimit = c.limit > 0 && c.balance > c.limit
            return (
              <button key={c.id} onClick={() => setSelected(c)} className="w-full flex items-center gap-4 p-4 text-left hover:bg-bg transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="font-body font-semibold text-sm text-ink">{c.name}</p>
                  <p className="font-mono text-xs text-muted">{c.phone}</p>
                </div>
                <div className="text-right">
                  <p className={`font-mono font-bold ${overLimit ? 'text-danger' : 'text-ink'}`}>Rs {c.balance.toLocaleString()}</p>
                  {overLimit && <p className="text-[10px] font-body text-danger flex items-center gap-1 justify-end"><AlertTriangle size={10} /> over limit</p>}
                </div>
              </button>
            )
          })}
          {sorted.length === 0 && <p className="text-center text-muted font-body text-sm py-10">No customers found.</p>}
        </div>
      </div>

      {selected && (
        <CustomerDetail
          customer={customers.find((c) => c.id === selected.id) || selected}
          onClose={() => setSelected(null)}
          onRecordPayment={onRecordPayment}
        />
      )}
    </div>
  )
}
