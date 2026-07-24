import { useState } from 'react'
import { X, Search, UserPlus, AlertTriangle } from 'lucide-react'

export default function UdhaarModal({ customers, total, onConfirm, onCancel }) {
  const [search, setSearch] = useState('')
  const [mode, setMode] = useState('search') // search | new
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', address: '' })

  const matches = customers.filter(
    (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search)
  )

  function selectExisting(customer) {
    onConfirm(customer)
  }

  function submitNew(e) {
    e.preventDefault()
    if (!newCustomer.name || !newCustomer.phone || !newCustomer.address) return
    onConfirm({ ...newCustomer, id: Date.now(), balance: 0, limit: 0, history: [], isNew: true })
  }

  return (
    <div className="fixed inset-0 bg-ink/40 flex items-center justify-center z-50 px-4">
      <div className="bg-surface rounded-2xl shadow-xl w-full max-w-md p-6 max-h-[85vh] overflow-y-auto scrollbar-thin">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-xs font-mono text-muted uppercase tracking-wide">Udhaar Sale</p>
            <h3 className="font-display font-bold text-lg text-ink">Rs {total.toFixed(2)}</h3>
          </div>
          <button onClick={onCancel} className="text-muted hover:text-ink"><X size={20} /></button>
        </div>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setMode('search')}
            className={`flex-1 py-2 rounded-lg text-sm font-body font-semibold border transition-colors ${mode === 'search' ? 'bg-primary text-white border-primary' : 'bg-bg text-muted border-line'}`}
          >
            Existing Customer
          </button>
          <button
            onClick={() => setMode('new')}
            className={`flex-1 py-2 rounded-lg text-sm font-body font-semibold border transition-colors ${mode === 'new' ? 'bg-primary text-white border-primary' : 'bg-bg text-muted border-line'}`}
          >
            New Customer
          </button>
        </div>

        {mode === 'search' && (
          <>
            <div className="relative mb-3">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or phone…"
                className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-line bg-bg font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="space-y-2">
              {matches.map((c) => {
                const wouldExceed = c.limit > 0 && c.balance + total > c.limit
                return (
                  <button
                    key={c.id}
                    onClick={() => selectExisting(c)}
                    className="w-full flex items-center justify-between p-3 rounded-xl bg-bg hover:bg-line/50 text-left"
                  >
                    <div>
                      <p className="font-body font-semibold text-sm text-ink">{c.name}</p>
                      <p className="font-mono text-xs text-muted">{c.phone}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm text-ink">Rs {c.balance}</p>
                      {wouldExceed && (
                        <p className="text-[10px] font-body text-amber flex items-center gap-1 justify-end">
                          <AlertTriangle size={10} /> over limit
                        </p>
                      )}
                    </div>
                  </button>
                )
              })}
              {matches.length === 0 && (
                <p className="text-sm text-muted font-body text-center py-4">No customer found — add them as new.</p>
              )}
            </div>
          </>
        )}

        {mode === 'new' && (
          <form onSubmit={submitNew} className="space-y-3">
            <div className="flex items-center gap-2 text-primary mb-1">
              <UserPlus size={16} />
              <span className="text-xs font-mono uppercase tracking-wide">All fields required</span>
            </div>
            <input
              required
              value={newCustomer.name}
              onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
              placeholder="Full name"
              className="w-full px-4 py-2.5 rounded-lg border border-line bg-bg font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              required
              value={newCustomer.phone}
              onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
              placeholder="Phone number"
              className="w-full px-4 py-2.5 rounded-lg border border-line bg-bg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              required
              value={newCustomer.address}
              onChange={(e) => setNewCustomer({ ...newCustomer, address: e.target.value })}
              placeholder="Address"
              className="w-full px-4 py-2.5 rounded-lg border border-line bg-bg font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-body font-bold py-3 rounded-xl">
              Save &amp; Add to Bill
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
