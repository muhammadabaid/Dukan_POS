import { useState } from 'react'
import PinLogin from './components/PinLogin'
import Sidebar from './components/Sidebar'
import DashboardScreen from './components/DashboardScreen'
import SalesScreen from './components/SalesScreen'
import ReportsScreen from './components/ReportsScreen'
import InventoryScreen from './components/InventoryScreen'
import LedgerScreen from './components/LedgerScreen'
import AboutScreen from './components/AboutScreen'
import { initialProducts, initialCustomers, salesHistory } from './data/mockData'

export default function App() {
  const [user, setUser] = useState(null)
  const [screen, setScreen] = useState('dashboard')
  const [products, setProducts] = useState(initialProducts)
  const [customers, setCustomers] = useState(initialCustomers)
  const [sales, setSales] = useState(salesHistory)

  if (!user) {
    return <PinLogin onLogin={(u) => { setUser(u); setScreen('dashboard') }} />
  }

  function handleAddProduct(product, isRestock = false) {
    setProducts((prev) => (isRestock ? prev.map((p) => (p.id === product.id ? product : p)) : [...prev, product]))
  }

  function handleAddCustomer(customer) {
    setCustomers((prev) => [...prev, customer])
  }

  function handleCompleteSale({ items, total, method, customer, cashier }) {
    // Deduct stock for each item sold.
    setProducts((prev) =>
      prev.map((p) => {
        const sold = items.find((i) => i.id === p.id)
        return sold ? { ...p, stock: +(p.stock - sold.qty).toFixed(2) } : p
      })
    )
    // Log the transaction.
    setSales((prev) => [
      { id: `S-${1000 + prev.length + 1}`, date: new Date().toLocaleString(), cashier, items: items.length, total, method, customer },
      ...prev,
    ])
    // If udhaar, add to that customer's balance + history.
    if (method === 'udhaar' && customer) {
      setCustomers((prev) =>
        prev.map((c) =>
          c.name === customer
            ? { ...c, balance: c.balance + total, history: [...c.history, { type: 'sale', amount: total, date: new Date().toISOString().slice(0, 10) }] }
            : c
        )
      )
    }
  }

  function handleRecordPayment(customerId, amount) {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? { ...c, balance: Math.max(0, c.balance - amount), history: [...c.history, { type: 'payment', amount, date: new Date().toISOString().slice(0, 10) }] }
          : c
      )
    )
  }

  return (
    <div className="h-screen w-screen flex bg-bg font-body overflow-hidden">
      <Sidebar active={screen} onNavigate={setScreen} user={user} onLogout={() => setUser(null)} />
      {screen === 'dashboard' && (
        <DashboardScreen products={products} customers={customers} onCompleteSale={handleCompleteSale} onAddCustomer={handleAddCustomer} cashierName={user.name} />
      )}
      {screen === 'sales' && <SalesScreen sales={sales} />}
      {screen === 'reports' && user.role === 'owner' && <ReportsScreen />}
      {screen === 'inventory' && user.role === 'owner' && <InventoryScreen products={products} onAddProduct={handleAddProduct} />}
      {screen === 'ledger' && user.role === 'owner' && <LedgerScreen customers={customers} onRecordPayment={handleRecordPayment} />}
      {screen === 'about' && <AboutScreen />}
    </div>
  )
}
