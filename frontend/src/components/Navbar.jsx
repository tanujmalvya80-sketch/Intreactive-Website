import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Resources', href: '#resources' },
  { label: 'Pricing', href: '#pricing' },
]

export function AdaLogo({ className = 'h-6 w-6' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 4C9.373 4 4 9.373 4 16s5.373 12 12 12c2.8 0 5.375-.96 7.416-2.568-3.81.656-7.61-.815-9.826-3.986-2.482-3.553-2.065-8.442.96-11.52A8.6 8.6 0 0 1 22.89 7.64C20.99 5.388 18.63 4 16 4Z"
        fill="currentColor"
      />
      <circle cx="23.5" cy="11.5" r="2.2" fill="#F43F5E" />
    </svg>
  )
}

export default function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#0B0609]/85 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Left Brand */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
        >
          <AdaLogo className="h-6 w-6 text-white transition-transform duration-500 group-hover:rotate-12" />
          <span className="font-display text-[17px] font-semibold tracking-tight">
            ada
          </span>
        </a>

        {/* Center Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[13px] font-medium text-zinc-400 transition-colors duration-200 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() => onOpenModal('login')}
            className="px-3 py-2 text-[13px] font-medium text-zinc-300 transition-colors hover:text-white"
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('contact')}
            className="rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-[13px] font-medium text-zinc-200 backdrop-blur-md transition-all duration-200 hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-white"
          >
            Get in touch
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('demo')}
            className="rounded-full bg-rose-600 px-4.5 py-2 text-[13px] font-semibold text-white shadow-[0_0_20px_rgba(225,29,72,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-rose-500"
          >
            Book a demo
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-md md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-b border-white/10 bg-[#120A0E]/95 px-6 py-6 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-zinc-300 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-wrap gap-3 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenModal('contact')
                }}
                className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-medium text-white"
              >
                Get in touch
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenModal('demo')
                }}
                className="rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white"
              >
                Book a demo
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
