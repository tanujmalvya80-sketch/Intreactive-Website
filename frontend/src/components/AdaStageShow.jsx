import { useMemo, useState } from 'react'
import {
  Bar,
  Collapse,
  Field,
  Stage,
  Stream,
  Text,
  Window,
} from '../stageshow-kit'
import './AdaStageShow.css'

const SCENARIOS = [
  {
    id: 'checkout',
    label: 'Debug Drop',
    title: 'Ada Assistant — Analytics',
    question: 'Why did checkout conversion drop last week?',
    answer:
      'Conversion fell from 3.4% to 2.7% after Tuesday’s address update. Mobile Safari rejects spaces in UK postcodes, causing form errors. Allowing spaces recovers the drop.',
    sources: ['Checkout funnel, 14d', 'Safari error logs'],
  },
  {
    id: 'launch',
    label: 'Plan Launch',
    title: 'Ada Assistant — Workspace',
    question: 'What is blocking the Q3 mobile release?',
    answer:
      'Two items remain open: OAuth token refresh tests on iOS 18 and updated App Store screenshots. All backend migrations passed staging checks this morning.',
    sources: ['Release checklist', 'PR #418 staging'],
  },
  {
    id: 'security',
    label: 'Review PR',
    title: 'Ada Assistant — Code Review',
    question: 'Is the new auth middleware safe to merge?',
    answer:
      'JWT signature validation and rate limiting look solid. Add an explicit expiry check on refresh tokens in auth.ts line 84 before merging to production.',
    sources: ['src/auth.ts:84', 'Security policy v2'],
  },
]

export default function AdaStageShow() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id)
  const scenario =
    SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0]

  const wordsCount = useMemo(
    () => scenario.answer.split(' ').length,
    [scenario.answer],
  )

  const initial = useMemo(
    () => ({
      draft: '',
      sent: false,
      phase: 'idle',
      words: 0,
      sources: false,
    }),
    [],
  )

  const poster = useMemo(
    () => ({
      draft: '',
      sent: true,
      phase: 'answer',
      words: wordsCount,
      sources: true,
    }),
    [wordsCount],
  )

  const script = useMemo(() => {
    const q = scenario.question
    const total = wordsCount
    return async (a) => {
      await a.wait(600)
      await a.type('draft', q, { interval: 34 })
      await a.wait(350)
      a.put({ sent: true, draft: '' })
      await a.wait(400)
      a.put({ phase: 'thinking' })
      await a.wait(950)
      a.put({ phase: 'answer' })
      for (let i = 1; i <= total; i++) {
        a.put({ words: i })
        await a.wait(38)
      }
      await a.wait(280)
      a.put({ sources: true })
      await a.wait(2800)
    }
  }, [scenario.question, wordsCount])

  return (
    <div className="mx-auto max-w-6xl px-6 lg:px-10">
      <div className="flex flex-col items-center text-center">
        <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-rose-400">
          Interactive Demo
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
          Watch Ada think{' '}
          <span className="text-zinc-400">and cite every answer.</span>
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          Pick a real-world prompt below to watch Ada type, reason, stream its
          response, and attach verified sources.
        </p>

        {/* Interactive Scenario Selector */}
        <div className="mt-8 inline-flex flex-wrap justify-center gap-2 rounded-full border border-white/10 bg-[#140C10] p-1.5">
          {SCENARIOS.map((item) => {
            const active = item.id === scenarioId
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScenarioId(item.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-rose-600 text-white shadow-[0_0_18px_rgba(225,29,72,0.45)]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Stageshow Canvas */}
      <div className="mx-auto mt-10 max-w-3xl">
        <Stage
          key={scenario.id}
          width={680}
          height={420}
          compact={{ below: 600, width: 358, height: 500 }}
          theme="dark"
          accent="#e11d48"
          initial={initial}
          poster={poster}
          script={script}
          play="loop"
          className="ada-ss"
        >
          {(s) => (
            <Window title={scenario.title} className="ada-ss-win">
              <div className="ada-ss-body">
                <div className="ada-ss-thread">
                  <div className="ada-ss-past">
                    <Bar w={175} h={28} r={14} tone={1} className="ada-ss-past-q" />
                    <Bar w="84%" h={8} r={4} tone={2} />
                    <Bar w="58%" h={8} r={4} tone={2} />
                  </div>

                  <Collapse open={s.sent} reveal="drop" from="below">
                    <div className="ada-ss-q">
                      <Text>{scenario.question}</Text>
                    </div>
                  </Collapse>

                  <Collapse open={s.phase === 'thinking'}>
                    <Text className="ada-ss-thinking">
                      Searching workspace & checking sources...
                    </Text>
                  </Collapse>

                  <Collapse open={s.phase === 'answer'}>
                    <div className="ada-ss-a" data-on>
                      <Stream
                        className="ada-ss-stream"
                        text={scenario.answer}
                        count={s.words}
                      />
                      <div
                        className="ada-ss-sources"
                        data-on={s.sources || undefined}
                      >
                        {scenario.sources.map((src) => (
                          <span key={src} className="ada-ss-source">
                            {src}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Collapse>
                </div>

                <Field
                  className="ada-ss-composer"
                  value={s.draft}
                  placeholder="Ask Ada about your project..."
                  focused={!s.sent}
                />
              </div>
            </Window>
          )}
        </Stage>
      </div>
    </div>
  )
}
