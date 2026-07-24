import { LayoutGrid, Receipt, BarChart3, BookUser, Boxes, Info, Store, LogOut } from 'lucide-react'

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutGrid, ownerOnly: false },
  { key: 'sales', label: 'Sales', icon: Receipt, ownerOnly: false },
  { key: 'reports', label: 'Reports', icon: BarChart3, ownerOnly: true },
  { key: 'ledger', label: 'Customer Ledger', icon: BookUser, ownerOnly: true },
  { key: 'inventory', label: 'Inventory', icon: Boxes, ownerOnly: true },
  { key: 'about', label: 'About', icon: Info, ownerOnly: false },
]

export default function Sidebar({ active, onNavigate, user, onLogout }) {
  const items = NAV_ITEMS.filter((i) => !i.ownerOnly || user.role === 'owner')

  return (
    <aside className="w-20 md:w-56 shrink-0 bg-primary-dark text-white flex flex-col">
      <div className="flex items-center gap-2 px-4 md:px-5 h-16 border-b border-white/10">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
          <Store size={18} />
        </div>
        <span className="hidden md:block font-display font-extrabold text-lg tracking-tight">Dukaan</span>
      </div>

      <nav className="flex-1 py-4 px-2 md:px-3 space-y-1">
        {items.map(({ key, label, icon: Icon }) => {
          const isActive = active === key
          return (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-colors font-body text-sm font-medium
                ${isActive ? 'bg-primary text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}
            >
              <Icon size={20} className="shrink-0" />
              <span className="hidden md:block">{label}</span>
            </button>
          )
        })}
      </nav>

      <div className="px-3 py-4 border-t border-white/10">
        <div className="hidden md:block px-2 mb-2 text-xs text-white/50 font-body">
          {user.name} · <span className="capitalize">{user.role}</span>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/70 hover:bg-white/10 hover:text-white transition-colors font-body text-sm"
        >
          <LogOut size={18} />
          <span className="hidden md:block">Switch User</span>
        </button>
      </div>
    </aside>
  )
}
