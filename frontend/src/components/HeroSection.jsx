import { useRef, useState } from 'react'
import { BorderBeam } from 'border-beam'
import { BotAvatar } from 'bot-avatars'
import {
  ChevronDown,
  Globe,
  Mic,
  Palette,
  Plus,
  Send,
  Sparkles,
  Square,
  CheckCircle2,
  X,
} from 'lucide-react'
import {
  ADA_MODELS,
  QUICK_PROMPTS,
  SIMULATED_RESPONSES,
} from '../data/adaData'

function MultiplayerCursor({ name, side, offset }) {
  const isLeft = side === 'left'
  return (
    <div
      className={`pointer-events-none hidden select-none lg:block ${
        isLeft ? 'animate-cursor-left' : 'animate-cursor-right'
      }`}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: 'transform 0.25s ease-out',
      }}
    >
      <div className={`relative flex items-start ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          className={`drop-shadow-[0_4px_14px_rgba(225,29,72,0.45)] ${
            isLeft ? 'rotate-[78deg] -mt-2 -mr-1' : '-rotate-[12deg] -mt-2 -ml-1'
          }`}
        >
          <path
            d="M3 2L17 8.5L10.5 11L8 17.5L3 2Z"
            fill="#E11D48"
            stroke="#FFF1F2"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
        <span className="mt-2 rounded-md border border-rose-400/30 bg-[#1B0D13]/90 px-2.5 py-1 text-[11px] font-medium tracking-tight text-rose-100 shadow-lg backdrop-blur-md">
          {name}
        </span>
      </div>
    </div>
  )
}

function PartnerLogos() {
  return (
    <div className="mx-auto mt-16 grid max-w-4xl grid-cols-3 items-center justify-items-center gap-8 px-4 sm:grid-cols-6">
      <div className="cursor-pointer text-zinc-600 transition-all duration-300 hover:-translate-y-0.5 hover:text-rose-300">
        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
          <path d="M4.5 4.2L14.8 3.4L19.5 6.2V19.6L9.1 20.4L4.5 17.4V4.2ZM7.4 7.3V16.8L9.6 18.1V9.5L14.7 17.6H16.6V7.7L14.5 6.6V14.1L9.8 6.8L7.4 7.3Z" />
        </svg>
      </div>
      <div className="cursor-pointer text-zinc-600 transition-all duration-300 hover:-translate-y-0.5 hover:text-rose-300">
        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8.5 3A3.5 3.5 0 0 0 8.5 10H12V3H8.5ZM8.5 10A3.5 3.5 0 0 0 8.5 17H12V10H8.5ZM8.5 17A3.5 3.5 0 1 0 12 20.5V17H8.5ZM12 3V10H15.5A3.5 3.5 0 1 0 15.5 3H12ZM15.5 10A3.5 3.5 0 1 0 15.5 17A3.5 3.5 0 1 0 15.5 10Z" />
        </svg>
      </div>
      <div className="cursor-pointer text-zinc-600 transition-all duration-300 hover:-translate-y-0.5 hover:text-rose-300">
        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5ZM12 5L6.5 8.1L12 11.2L17.5 8.1L12 5ZM5.5 9.8V15.9L11 19V12.9L5.5 9.8ZM13 12.9V19L18.5 15.9V9.8L13 12.9Z" />
        </svg>
      </div>
      <div className="cursor-pointer text-zinc-600 transition-all duration-300 hover:-translate-y-0.5 hover:text-rose-300">
        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5 3H19V9.5H12L5 3ZM5 9.5H12L19 16H5V9.5ZM5 16H12V22L5 16Z" />
        </svg>
      </div>
      <div className="cursor-pointer text-zinc-600 transition-all duration-300 hover:-translate-y-0.5 hover:text-rose-300">
        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21 6.5L16.3 18H12.4L14.2 12.5C12.7 15.3 10.3 17.5 7 18H3L8.2 6.5H11.8L10 12.6C11.8 10 13.8 7.5 16.5 6.5H21Z" />
        </svg>
      </div>
      <div className="cursor-pointer text-zinc-600 transition-all duration-300 hover:-translate-y-0.5 hover:text-rose-300">
        <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 2L5 13.5H11.5L10.5 22L19 10.5H12.5L13.5 2Z" />
        </svg>
      </div>
    </div>
  )
}

export default function HeroSection() {
  const inputRef = useRef(null)
  const [prompt, setPrompt] = useState('')
  const [selectedModel, setSelectedModel] = useState(ADA_MODELS[0])
  const [showModelMenu, setShowModelMenu] = useState(false)
  const [memoryOn, setMemoryOn] = useState(true)
  const [tone, setTone] = useState('Adaptive')
  const [aspect, setAspect] = useState('1:1')
  const [credits, setCredits] = useState(100)
  const [isRunning, setIsRunning] = useState(false)
  const [activeRun, setActiveRun] = useState(null)
  const [cursorOffset, setCursorOffset] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window
    const nx = (e.clientX / innerWidth - 0.5) * 18
    const ny = (e.clientY / innerHeight - 0.5) * 14
    setCursorOffset({ x: nx, y: ny })
  }

  const handleRunPrompt = (customText) => {
    const query = (customText ?? prompt).trim() || QUICK_PROMPTS[0]
    setPrompt(query)
    setIsRunning(true)
    setShowModelMenu(false)

    setTimeout(() => {
      const sim = SIMULATED_RESPONSES[selectedModel.id]
      setActiveRun({
        query,
        model: selectedModel.label,
        steps: sim.steps,
        output: sim.output,
        memory: memoryOn,
        tone,
      })
      setCredits((prev) => Math.max(10, prev - 4))
      setIsRunning(false)
    }, 650)
  }

  const cycleTone = () => {
    const tones = ['Adaptive', 'Concise', 'Technical', 'Editorial']
    setTone((prev) => tones[(tones.indexOf(prev) + 1) % tones.length])
  }

  const cycleAspect = () => {
    const ratios = ['1:1', '16:9', 'Doc', 'Spec']
    setAspect((prev) => ratios[(ratios.indexOf(prev) + 1) % ratios.length])
  }

  return (
    <section
      onMouseMove={handleMouseMove}
      className="ada-crimson-hero relative overflow-hidden pt-34 pb-16 sm:pt-42 sm:pb-22"
    >
      {/* Heavenly Crimson Light Rays, Grid & Ambient Glow */}
      <div aria-hidden="true" className="ada-dark-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="ada-heaven-rays pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="ada-ambient-orb pointer-events-none absolute top-4 left-1/2 h-[420px] w-[780px] rounded-full bg-rose-600/20 blur-[125px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Center Headline + Floating Multiplayer Cursors */}
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="absolute top-10 left-0 z-20 -translate-x-4 xl:-translate-x-10">
            <MultiplayerCursor
              name="v0rtex_88"
              side="left"
              offset={{ x: cursorOffset.x * 0.6, y: cursorOffset.y * 0.6 }}
            />
          </div>

          <div className="absolute right-0 bottom-4 z-20 translate-x-4 xl:translate-x-10">
            <MultiplayerCursor
              name="Michael Brooks"
              side="right"
              offset={{ x: -cursorOffset.x * 0.5, y: -cursorOffset.y * 0.5 }}
            />
          </div>

          <h1
            className="animate-reveal-up font-display text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-white sm:text-6xl lg:text-[66px]"
            style={{ animationDelay: '80ms' }}
          >
            Intelligent operations,
            <br />
            <span className="bg-gradient-to-r from-white via-rose-200 to-rose-400 bg-clip-text font-medium text-transparent">
              powered by Ada
            </span>
          </h1>

          <p
            className="animate-reveal-up mx-auto mt-5 max-w-xl text-sm leading-relaxed text-zinc-300/90 sm:text-base"
            style={{ animationDelay: '170ms' }}
          >
            One dark, focused workspace that remembers your project context,
            runs multi-step tasks, and shows every source behind its answers.
          </p>
        </div>

        {/* AI Prompt Composer with Outer Animated Border Beam + BorderBeam + BotAvatar */}
        <div
          className="animate-reveal-up mx-auto mt-10 max-w-2xl"
          style={{ animationDelay: '260ms' }}
        >
          <div className="ada-border-beam-wrap">
            <BorderBeam
              size="md"
              colorVariant="sunset"
              strength={0.8}
              theme="dark"
            >
              <div className="ada-composer-inner p-4 sm:p-5">
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleRunPrompt()
                  }}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 shrink-0 rounded-xl border border-rose-400/20 bg-rose-500/10 p-1.5 shadow-2xs">
                      <BotAvatar
                        type="clover"
                        state={isRunning ? 'working' : 'default'}
                      />
                    </div>
                    <textarea
                      ref={inputRef}
                      rows={2}
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault()
                          handleRunPrompt()
                        }
                      }}
                      placeholder="Ask Ada to plan a feature, review docs, or automate a workflow..."
                      className="w-full resize-none bg-transparent pt-1 text-[15px] leading-relaxed text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
                    />
                  </div>

                  {/* Bottom Controls Bar */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
                    {/* Left Pills */}
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <button
                        type="button"
                        title="Insert sample prompt"
                        onClick={() => {
                          const next =
                            QUICK_PROMPTS[
                              (QUICK_PROMPTS.indexOf(prompt) + 1) %
                                QUICK_PROMPTS.length
                            ]
                          setPrompt(next)
                          inputRef.current?.focus()
                        }}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-300 transition-colors hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-white"
                      >
                        <Plus className="h-4 w-4" />
                      </button>

                      {/* Model Selector */}
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() => setShowModelMenu((prev) => !prev)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 text-xs font-medium text-zinc-200 transition-all hover:border-rose-400/40 hover:bg-rose-500/10"
                        >
                          <Sparkles className="h-3.5 w-3.5 text-rose-400" />
                          <span>{selectedModel.label}</span>
                          <ChevronDown className="h-3 w-3 text-zinc-400" />
                        </button>

                        {showModelMenu && (
                          <div className="absolute bottom-10 left-0 z-30 w-52 rounded-2xl border border-white/12 bg-[#160D11] p-1.5 shadow-2xl">
                            {ADA_MODELS.map((m) => (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() => {
                                  setSelectedModel(m)
                                  setShowModelMenu(false)
                                }}
                                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                                  selectedModel.id === m.id
                                    ? 'bg-rose-500/20 font-semibold text-white'
                                    : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-200'
                                }`}
                              >
                                <span>{m.label}</span>
                                <span className="font-mono-tech text-[10px] text-zinc-500">
                                  {m.speed}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Memory Toggle */}
                      <button
                        type="button"
                        onClick={() => setMemoryOn((prev) => !prev)}
                        className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-all ${
                          memoryOn
                            ? 'border-rose-400/25 bg-rose-500/10 text-rose-100'
                            : 'border-white/[0.06] bg-transparent text-zinc-500'
                        }`}
                      >
                        <Globe className="h-3.5 w-3.5 text-rose-400" />
                        <span>{memoryOn ? 'Memory' : 'Stateless'}</span>
                      </button>

                      {/* Tone Cycle */}
                      <button
                        type="button"
                        onClick={cycleTone}
                        className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 text-xs font-medium text-zinc-200 transition-all hover:border-rose-400/40 hover:bg-rose-500/10"
                      >
                        <Palette className="h-3.5 w-3.5 text-rose-300" />
                        <span>{tone}</span>
                      </button>

                      {/* Aspect / Mode */}
                      <button
                        type="button"
                        onClick={cycleAspect}
                        className="hidden h-8 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 text-xs font-medium text-zinc-200 transition-all hover:border-rose-400/40 hover:bg-rose-500/10 sm:inline-flex"
                      >
                        <Square className="h-3 w-3 text-rose-300" />
                        <span>{aspect}</span>
                      </button>
                    </div>

                    {/* Right Credits, Mic & Send */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium text-zinc-400">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-rose-400" />
                        <span className="font-mono-tech">{credits}</span>
                      </div>

                      <button
                        type="button"
                        aria-label="Voice input"
                        onClick={() => handleRunPrompt(QUICK_PROMPTS[1])}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-300 transition-colors hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-white"
                      >
                        <Mic className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="submit"
                        disabled={isRunning}
                        aria-label="Run prompt with Ada"
                        className="flex h-8.5 w-8.5 items-center justify-center rounded-full bg-rose-600 text-white shadow-[0_0_22px_rgba(225,29,72,0.55)] transition-all duration-200 hover:scale-105 hover:bg-rose-500 disabled:opacity-60"
                      >
                        {isRunning ? (
                          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        ) : (
                          <Send className="h-3.5 w-3.5 -translate-x-[0.5px]" />
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </BorderBeam>
          </div>

          {/* Live Simulated Output Drawer */}
          {activeRun && (
            <div className="mt-3 rounded-2xl border border-rose-400/20 bg-[#140B0F]/95 p-5 text-left shadow-2xl backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-rose-200">
                    <Sparkles className="h-3 w-3 text-rose-400" />
                    {activeRun.model}
                  </span>
                  <span className="text-xs text-zinc-400">
                    {activeRun.memory ? 'Memory Active' : 'Stateless'} · {activeRun.tone}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveRun(null)}
                  className="rounded-full p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 space-y-1.5">
                {activeRun.steps.map((step) => (
                  <div
                    key={step}
                    className="flex items-center gap-2 text-xs text-zinc-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>

              <p className="mt-3.5 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5 text-sm leading-relaxed text-zinc-200">
                {activeRun.output}
              </p>
            </div>
          )}

          {/* Subtle quick prompt chips */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {QUICK_PROMPTS.map((item, idx) => (
              <button
                key={item}
                type="button"
                onClick={() => handleRunPrompt(item)}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-medium text-zinc-400 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-white"
              >
                {idx === 0
                  ? 'Campaign brief'
                  : idx === 1
                    ? 'Synthesize interviews'
                    : 'Triage workflow'}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Partner / Integration Row */}
        <PartnerLogos />
      </div>
    </section>
  )
}
