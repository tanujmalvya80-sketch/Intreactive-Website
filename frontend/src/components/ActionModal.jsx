import { useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { AdaLogo } from './Navbar'

const MODAL_COPY = {
  demo: {
    title: 'Book an Ada demo',
    subtitle:
      'See how Ada remembers your project context and speeds up team workflows.',
    cta: 'Request demo',
  },
  contact: {
    title: 'Get in touch',
    subtitle:
      'Tell us about your team setup or enterprise security requirements.',
    cta: 'Send message',
  },
  login: {
    title: 'Sign in to Ada',
    subtitle: 'Enter your work email to receive a magic sign-in link.',
    cta: 'Continue with email',
  },
}

export default function ActionModal({ mode, onClose }) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!mode) return null

  const copy = MODAL_COPY[mode] || MODAL_COPY.demo

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border border-rose-500/25 bg-[#120A0E] p-8 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-white">
          <AdaLogo className="h-6 w-6 text-white" />
          <span className="font-display text-base font-semibold">ada</span>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-rose-400/20 bg-rose-500/10 p-6 text-center">
            <CheckCircle2 className="mx-auto h-8 w-8 text-rose-400" />
            <h3 className="font-display mt-3 text-lg font-semibold text-white">
              You’re on the list
            </h3>
            <p className="mt-1.5 text-sm text-zinc-300">
              We sent next steps to{' '}
              <span className="font-medium text-white">{email}</span>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 rounded-full bg-rose-600 px-5 py-2 text-xs font-semibold text-white hover:bg-rose-500"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5">
            <h3 className="font-display text-2xl font-semibold text-white">
              {copy.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-400">{copy.subtitle}</p>

            <label className="mt-6 block text-xs font-semibold text-zinc-300">
              Work email
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-rose-400 focus:bg-white/[0.07] focus:outline-none"
              />
            </label>

            <button
              type="submit"
              className="mt-5 w-full rounded-full bg-rose-600 py-3 text-xs font-semibold text-white shadow-[0_0_22px_rgba(225,29,72,0.4)] transition-all hover:bg-rose-500"
            >
              {copy.cta}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
