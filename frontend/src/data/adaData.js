export const ADA_MODELS = [
  { id: 'ada-2', label: 'Ada 2.0', badge: 'Flagship', speed: '140ms' },
  { id: 'ada-reason', label: 'Ada Reason', badge: 'Deep Think', speed: '2.4s' },
  { id: 'ada-flash', label: 'Ada Flash', badge: 'Instant', speed: '65ms' },
]

export const QUICK_PROMPTS = [
  'Launch a Q2 product campaign across docs, web, and social with brand guardrails',
  'Summarize 40 customer interviews into prioritized roadmap themes with citations',
  'Generate a multi-agent workflow that triages support tickets and drafts PR fixes',
]

export const SIMULATED_RESPONSES = {
  'ada-2': {
    steps: [
      'Loaded workspace memory & brand guidelines (14 tokens)',
      'Synthesized 3 structured deliverables with provenance links',
      'Verified tone, layout constraints, and zero-hallucination citations',
    ],
    output:
      'Ada 2.0 orchestrated your brief into a live workspace plan: 4 campaign assets staged, owner approvals assigned to Michael Brooks & v0rtex_88, and full source provenance attached.',
  },
  'ada-reason': {
    steps: [
      'Decomposed objective into 5 dependency-ordered sub-tasks',
      'Cross-checked historical experiment logs & latency budgets',
      'Compiled verifiable execution trace with confidence 98.4%',
    ],
    output:
      'Ada Reason completed deep verification across your project graph. Ready to execute step 1–5 autonomously or pause before external publishes.',
  },
  'ada-flash': {
    steps: [
      'Streamed instant context match in 65ms',
      'Formatted structured output ready for export',
    ],
    output:
      'Ada Flash generated a crisp first draft and tagged relevant teammates for instant multiplayer review.',
  },
}

export const SOLUTIONS_TABS = [
  {
    id: 'memory',
    label: 'Brand & Context Memory',
    headline: 'Your knowledge stays alive across every prompt.',
    description:
      'Stop re-explaining your product, architecture, or voice. Ada indexes docs, design systems, and past decisions into a live semantic memory layer.',
    trace: [
      'Connected workspace: Notion + Figma + GitHub',
      'Retrieved 8 canonical guidelines (updated 12m ago)',
      'Applied strict citation policy to generated output',
    ],
    metricLabel: 'Context Recall',
    metricValue: '99.4%',
  },
  {
    id: 'agents',
    label: 'Autonomous Workflows',
    headline: 'Delegate multi-step pipelines with human checkpoints.',
    description:
      'Turn a single natural-language brief into parallel research, drafting, and QA agents — with one-click approval gates before anything ships.',
    trace: [
      'Spawned Researcher, Architect, and Reviewer agents',
      'Completed 12 tool calls across internal APIs',
      'Awaiting final sign-off from @michael.brooks',
    ],
    metricLabel: 'Cycle Speedup',
    metricValue: '6.8×',
  },
  {
    id: 'provenance',
    label: 'Full Provenance',
    headline: 'Every claim, edit, and variant traced to its source.',
    description:
      'Built for teams that ship to production. Inspect exactly which prompt, model version, and source document shaped every single output.',
    trace: [
      'Signed artifact hash: ada_prov_98f2a4c1',
      'Model: ada-2.0-prod · Seed locked · Zero data retention',
      'Audit log exported to compliance vault',
    ],
    metricLabel: 'Audit Coverage',
    metricValue: '100%',
  },
]

export const PRICING_TIERS = [
  {
    name: 'Starter',
    monthly: 0,
    annual: 0,
    subtitle: 'For individuals exploring Ada workflows and fast synthesis.',
    cta: 'Start free',
    highlighted: false,
    features: [
      '100 monthly Ada 2.0 credits',
      'Shared prompt workspace',
      'Core integrations (Notion, GitHub)',
      '7-day version history',
    ],
  },
  {
    name: 'Pro',
    monthly: 29,
    annual: 24,
    subtitle: 'For product teams shipping daily with shared memory & multiplayer.',
    cta: 'Book a demo',
    highlighted: true,
    features: [
      'Unlimited Ada 2.0 & Ada Flash runs',
      'Multiplayer live cursors & approvals',
      'Persistent team memory graph',
      'Full reasoning provenance & exports',
    ],
  },
  {
    name: 'Enterprise',
    monthly: null,
    annual: null,
    subtitle: 'Dedicated VPC deployment, custom models, and SOC2 governance.',
    cta: 'Get in touch',
    highlighted: false,
    features: [
      'Zero data retention & SSO / SAML',
      'Custom fine-tuned Ada checkpoints',
      'Dedicated solutions architect',
      '99.98% uptime SLA guarantee',
    ],
  },
]
