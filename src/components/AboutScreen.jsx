import { User, Mail, Phone } from 'lucide-react'

export default function AboutScreen() {
  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin p-8">
      <div className="max-w-lg mx-auto">
        <h1 className="font-display font-extrabold text-2xl text-ink mb-6">About</h1>

        <div className="bg-surface border border-line rounded-2xl p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-primary-light flex items-center justify-center mx-auto mb-4">
            <User size={32} className="text-primary" />
          </div>
          <h2 className="font-display font-bold text-lg text-ink">Your Name Here</h2>
          <p className="text-sm text-muted font-body mb-4">Developer of Dukaan POS</p>
          <p className="text-sm font-body text-ink/80 mb-5">
            A short description about you and why you built this system goes here — replace
            this placeholder text once you're ready.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm font-mono text-muted">
            <span className="flex items-center gap-1.5"><Mail size={14} /> you@email.com</span>
            <span className="flex items-center gap-1.5"><Phone size={14} /> 03XX-XXXXXXX</span>
          </div>
        </div>

        <p className="text-center text-xs font-mono text-muted mt-6">Dukaan POS · v0.2.0</p>
      </div>
    </div>
  )
}
