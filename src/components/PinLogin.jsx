import { useState } from 'react'
import { Store, Delete } from 'lucide-react'

// Demo credentials — in the real app these come from the users table,
// with PINs stored hashed, never in plain text.
const USERS = [
  { pin: '1234', name: 'Owner', role: 'owner' },
  { pin: '0000', name: 'Ahmed', role: 'staff' },
]

export default function PinLogin({ onLogin }) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState(false)

  function press(digit) {
    if (pin.length >= 4) return
    const next = pin + digit
    setPin(next)
    setError(false)
    if (next.length === 4) {
      const user = USERS.find((u) => u.pin === next)
      if (user) {
        setTimeout(() => onLogin(user), 150)
      } else {
        setError(true)
        setTimeout(() => setPin(''), 500)
      }
    }
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-primary-dark">
      <div className="bg-surface rounded-3xl shadow-2xl p-8 w-full max-w-sm">
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center mb-3">
            <Store size={24} className="text-white" />
          </div>
          <h1 className="font-display font-extrabold text-xl text-ink">Dukaan POS</h1>
          <p className="text-muted text-sm font-body">Enter your PIN to continue</p>
        </div>

        <div className="flex justify-center gap-3 mb-6">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-4 h-4 rounded-full border-2 transition-colors ${
                pin.length > i ? (error ? 'bg-danger border-danger' : 'bg-primary border-primary') : 'border-line'
              }`}
            />
          ))}
        </div>
        {error && <p className="text-center text-danger text-xs font-body mb-4">Incorrect PIN, try again</p>}

        <div className="grid grid-cols-3 gap-3">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
            <button
              key={d}
              onClick={() => press(d)}
              className="h-14 rounded-xl bg-bg hover:bg-line/60 font-mono text-xl font-semibold text-ink transition-colors"
            >
              {d}
            </button>
          ))}
          <div />
          <button
            onClick={() => press('0')}
            className="h-14 rounded-xl bg-bg hover:bg-line/60 font-mono text-xl font-semibold text-ink transition-colors"
          >
            0
          </button>
          <button
            onClick={() => setPin((p) => p.slice(0, -1))}
            className="h-14 rounded-xl bg-bg hover:bg-line/60 flex items-center justify-center text-muted transition-colors"
          >
            <Delete size={20} />
          </button>
        </div>

        <p className="text-center text-xs text-muted font-mono mt-6">Demo — Owner: 1234 · Staff: 0000</p>
      </div>
    </div>
  )
}
