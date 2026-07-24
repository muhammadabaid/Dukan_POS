import { useState } from 'react'
import { Download, TrendingUp, TrendingDown } from 'lucide-react'
import { itemPerformance } from '../data/mockData'

const RANGES = ['Today', 'This Week', 'This Month', 'Custom']

export default function ReportsScreen() {
  const [range, setRange] = useState('Today')

  // Mock totals — would come from summing the sales table for the
  // selected date range.
  const totals = { Today: { sales: 3320, profit: 810 }, 'This Week': { sales: 21400, profit: 5230 }, 'This Month': { sales: 88900, profit: 19650 }, Custom: { sales: 0, profit: 0 } }[range]

  const bestSellers = [...itemPerformance].sort((a, b) => b.qtySold - a.qtySold)
  const worstSellers = [...itemPerformance].sort((a, b) => a.qtySold - b.qtySold)

  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-1">
          <h1 className="font-display font-extrabold text-2xl text-ink">Reports</h1>
          <button className="flex items-center gap-2 text-sm font-body font-semibold bg-surface border border-line px-4 py-2 rounded-lg hover:bg-bg">
            <Download size={16} /> Export PDF
          </button>
        </div>
        <p className="text-muted font-body text-sm mb-6">Owner-only — sales and profit performance.</p>

        <div className="flex gap-2 mb-6">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-colors ${range === r ? 'bg-primary text-white' : 'bg-surface border border-line text-muted hover:bg-bg'}`}
            >
              {r}
            </button>
          ))}
          {range === 'Custom' && (
            <div className="flex gap-2 items-center ml-2">
              <input type="date" className="px-3 py-1.5 rounded-lg border border-line text-sm font-body" />
              <span className="text-muted text-sm">to</span>
              <input type="date" className="px-3 py-1.5 rounded-lg border border-line text-sm font-body" />
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-surface border border-line rounded-2xl p-5">
            <p className="text-xs font-mono uppercase tracking-wide text-muted mb-1">Total Sales</p>
            <p className="font-mono font-extrabold text-3xl text-ink">Rs {totals.sales.toLocaleString()}</p>
          </div>
          <div className="bg-surface border border-line rounded-2xl p-5">
            <p className="text-xs font-mono uppercase tracking-wide text-muted mb-1">Total Profit</p>
            <p className="font-mono font-extrabold text-3xl text-primary">Rs {totals.profit.toLocaleString()}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="font-display font-bold text-ink mb-3 flex items-center gap-2">
              <TrendingUp size={18} className="text-primary" /> Best Sellers
            </h3>
            <div className="bg-surface border border-line rounded-2xl divide-y divide-line overflow-hidden">
              {bestSellers.map((p) => (
                <div key={p.name} className="flex justify-between items-center p-3">
                  <span className="font-body text-sm text-ink">{p.name}</span>
                  <span className="font-mono text-xs text-muted">{p.qtySold} sold · Rs {p.profit} profit</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-display font-bold text-ink mb-3 flex items-center gap-2">
              <TrendingDown size={18} className="text-danger" /> Slow Movers
            </h3>
            <div className="bg-surface border border-line rounded-2xl divide-y divide-line overflow-hidden">
              {worstSellers.map((p) => (
                <div key={p.name} className="flex justify-between items-center p-3">
                  <span className="font-body text-sm text-ink">{p.name}</span>
                  <span className="font-mono text-xs text-muted">{p.qtySold} sold · Rs {p.profit} profit</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
