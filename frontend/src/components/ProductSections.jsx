import { useState } from 'react'
import {
  ArrowRight,
  BrainCircuit,
  Check,
  GitBranch,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react'
import { PRICING_TIERS } from '../data/adaData'
import { AdaLogo } from './Navbar'
import AdaStageShow from './AdaStageShow'

function SpotlightCard({ children, className = '' }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`bento-spotlight-card ${className}`}
    >
      {children}
    </div>
  )
}

export default function ProductSections({ onOpenModal }) {
  const [annual, setAnnual] = useState(true)

  return (
    <>
      {/* Product / Bento Grid */}
      <section
        id="product"
        className="border-t border-white/[0.08] bg-[#080608] py-24"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/20 bg-rose-500/10 px-3.5 py-1 text-xs font-medium text-rose-200">
              <Sparkles className="h-3.5 w-3.5 text-rose-400" />
              Built for Everyday Team Work
            </span>
            <h2 className="font-display mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Everything your team needs{' '}
              <span className="text-zinc-400">in one place.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Stop copying and pasting between tabs. Ada connects your docs,
              tracks your decisions, and helps your team ship faster together.
            </p>
          </div>

          <div id="features" className="mt-14 grid gap-5 md:grid-cols-6">
            {/* Card 1: Remembers your project */}
            <SpotlightCard className="group rounded-3xl border border-white/[0.08] bg-[#100B0E] p-8 md:col-span-4">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-rose-400/20 bg-rose-500/10 text-rose-300 transition-transform duration-300 group-hover:scale-110 group-hover:bg-rose-600 group-hover:text-white">
                  <BrainCircuit className="h-5 w-5" />
                </div>
                <span className="font-mono-tech text-xs text-zinc-500 transition-colors group-hover:text-rose-300">
                  AUTO-SYNCED CONTEXT
                </span>
              </div>
              <h3 className="font-display mt-6 text-2xl font-semibold text-white">
                Remembers your project
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-400">
                Ada reads your docs, codebase, and past conversations so you
                never have to re-explain how your product works.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {[
                  { title: 'API Auth Docs', meta: 'Synced 4m ago' },
                  { title: 'Design System', meta: '18 files linked' },
                  { title: 'Q3 Roadmap Notes', meta: 'Always up to date' },
                ].map((node) => (
                  <div
                    key={node.title}
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3.5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-rose-400/25 group-hover:bg-rose-500/[0.06]"
                  >
                    <p className="text-xs font-semibold text-zinc-100">
                      {node.title}
                    </p>
                    <p className="mt-1 font-mono-tech text-[11px] text-zinc-500">
                      {node.meta}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            {/* Card 2: Work together live */}
            <SpotlightCard className="group flex flex-col justify-between rounded-3xl border border-white/[0.08] bg-[#130D11] p-8 md:col-span-2">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-rose-400/20 bg-rose-500/10 text-rose-300 transition-transform duration-300 group-hover:scale-110 group-hover:bg-rose-600 group-hover:text-white">
                  <Users className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-6 text-xl font-semibold text-white">
                  Work together live
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Edit prompts with teammates, compare drafts side by side, and
                  approve changes before they go out.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3 transition-colors group-hover:border-rose-400/25">
                <span className="rounded-md bg-rose-600/80 px-2 py-0.5 text-[11px] font-medium text-white">
                  v0rtex_88
                </span>
                <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-zinc-200">
                  Michael
                </span>
                <span className="ml-auto flex items-center gap-1.5 text-[11px] font-medium text-rose-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-pulse" />
                  Live
                </span>
              </div>
            </SpotlightCard>

            {/* Card 3: Check every source */}
            <SpotlightCard className="group rounded-3xl border border-white/[0.08] bg-[#130D11] p-8 md:col-span-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-rose-400/20 bg-rose-500/10 text-rose-300 transition-transform duration-300 group-hover:scale-110 group-hover:bg-rose-600 group-hover:text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-display mt-6 text-xl font-semibold text-white">
                Check every source
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Every answer links directly to the exact file, note, or doc Ada
                used—so you can trust what you ship without guessing.
              </p>
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 font-mono-tech text-xs text-zinc-400 transition-colors group-hover:border-rose-400/25">
                <span>source: /docs/launch-plan.md</span>
                <span className="text-rose-400">Verified ✓</span>
              </div>
            </SpotlightCard>

            {/* Card 4: Smart model routing */}
            <SpotlightCard className="group rounded-3xl border border-white/[0.08] bg-[#100B0E] p-8 md:col-span-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-rose-400/20 bg-rose-500/10 text-rose-300 transition-transform duration-300 group-hover:scale-110 group-hover:bg-rose-600 group-hover:text-white">
                <GitBranch className="h-5 w-5" />
              </div>
              <h3 className="font-display mt-6 text-xl font-semibold text-white">
                Smart model routing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Quick questions get instant answers from Ada Flash, while hard
                planning and code tasks automatically use Ada 2.0.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Ada 2.0', 'Ada Reason', 'Ada Flash'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300 transition-colors group-hover:border-rose-400/30 group-hover:text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Interactive AI Assistant Stageshow */}
      <section
        id="solutions"
        className="border-y border-white/[0.08] bg-[#0D080B] py-24"
      >
        <AdaStageShow />
      </section>

      {/* Metrics & Security Band */}
      <section
        id="resources"
        className="border-b border-white/[0.08] bg-[#080608] py-20 text-white"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: '< 140ms', label: 'First-token latency globally' },
              { value: '99.98%', label: 'Enterprise uptime SLA' },
              { value: 'SOC2 II', label: 'Audited security & compliance' },
              { value: 'Zero', label: 'Training on your private data' },
            ].map((stat) => (
              <SpotlightCard
                key={stat.label}
                className="rounded-2xl border border-white/[0.08] bg-[#100B0E] p-6"
              >
                <p className="font-mono-tech text-3xl font-semibold text-white">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {stat.label}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="bg-[#0B070A] py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="flex flex-col items-center text-center">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-rose-400">
              Pricing
            </p>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Start free, scale with your team.
            </h2>

            {/* Billing Toggle */}
            <div className="mt-7 inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#150E12] p-1">
              <button
                type="button"
                onClick={() => setAnnual(false)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  !annual
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnual(true)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  annual
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>Annual</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    annual
                      ? 'bg-white/20 text-white'
                      : 'bg-white/10 text-zinc-300'
                  }`}
                >
                  -17%
                </span>
              </button>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => {
              const price = annual ? tier.annual : tier.monthly
              return (
                <SpotlightCard
                  key={tier.name}
                  className={`flex flex-col justify-between rounded-3xl border p-8 ${
                    tier.highlighted
                      ? 'border-rose-500/60 bg-[#160D12]'
                      : 'border-white/[0.08] bg-[#100B0E]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-semibold text-white">
                        {tier.name}
                      </h3>
                      {tier.highlighted && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                          <Zap className="h-3 w-3" />
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-baseline gap-1.5">
                      {price === null ? (
                        <span className="font-display text-4xl font-semibold text-white">
                          Custom
                        </span>
                      ) : (
                        <>
                          <span className="font-display text-4xl font-semibold text-white">
                            ${price}
                          </span>
                          <span className="text-xs text-zinc-500">
                            / seat / mo
                          </span>
                        </>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {tier.subtitle}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
                      {tier.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-zinc-300"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal(
                        tier.name === 'Enterprise' ? 'contact' : 'demo',
                      )
                    }
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                      tier.highlighted
                        ? 'bg-rose-600 text-white shadow-[0_0_24px_rgba(225,29,72,0.4)] hover:bg-rose-500'
                        : 'border border-white/15 bg-white/[0.05] text-white hover:border-rose-400/40 hover:bg-rose-500/10'
                    }`}
                  >
                    <span>{tier.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </SpotlightCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Dark Crimson Architectural Footer */}
      <footer className="relative border-t border-white/[0.08] bg-[#070507] pt-20 pb-12 text-zinc-400">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-rose-500/60 to-transparent"
        />

        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          {/* CTA Strip */}
          <div className="flex flex-col items-start justify-between gap-8 rounded-3xl border border-rose-500/20 bg-[#120A0E] p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="max-w-lg">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to work faster with{' '}
                <span className="text-rose-300">ada?</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Set up your workspace in minutes. Bring your docs, invite your
                team, and start shipping with verified AI answers.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenModal('demo')}
                className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-xs font-semibold text-white shadow-[0_0_24px_rgba(225,29,72,0.4)] transition-all hover:-translate-y-0.5 hover:bg-rose-500"
              >
                <span>Book a demo</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('contact')}
                className="rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-xs font-medium text-white transition-all hover:border-rose-400/40 hover:bg-rose-500/10"
              >
                Get in touch
              </button>
            </div>
          </div>

          {/* 4-Column Footer Links */}
          <div className="mt-16 grid gap-10 border-b border-white/[0.08] pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 text-white">
                <AdaLogo className="h-5 w-5" />
                <span className="font-display text-base font-semibold tracking-tight">
                  ada
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-500">
                Focused AI workspace for teams that care about clarity, speed,
                and verifiable sources.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                <span>All systems operational</span>
              </div>
            </div>

            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
                Product
              </p>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <a href="#product" className="transition-colors hover:text-white">
                    Workspace Memory
                  </a>
                </li>
                <li>
                  <a href="#features" className="transition-colors hover:text-white">
                    Multiplayer Mode
                  </a>
                </li>
                <li>
                  <a href="#solutions" className="transition-colors hover:text-white">
                    Source Verification
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="transition-colors hover:text-white">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
                Resources
              </p>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <a href="#resources" className="transition-colors hover:text-white">
                    Security & SOC2
                  </a>
                </li>
                <li>
                  <a href="#solutions" className="transition-colors hover:text-white">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="transition-colors hover:text-white">
                    API Status
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('demo')}
                    className="transition-colors hover:text-white"
                  >
                    Book a demo
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('contact')}
                    className="transition-colors hover:text-white"
                  >
                    Contact sales
                  </button>
                </li>
                <li>
                  <a
                    href="mailto:hello@ada.ai"
                    className="transition-colors hover:text-white"
                  >
                    hello@ada.ai
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-zinc-600 sm:flex-row">
            <p>© 2026 Ada AI Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#resources" className="hover:text-zinc-300">
                Privacy
              </a>
              <a href="#resources" className="hover:text-zinc-300">
                Terms
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
