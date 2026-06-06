export const SPINE_STEPS = [
  { num: '01', label: 'Vision' },
  { num: '02', label: 'Planning' },
  { num: '03', label: 'Engineering' },
  { num: '04', label: 'Construction' },
  { num: '05', label: 'Landmark' },
] as const

export const CAPTIONS = [
  {
    idx: '01 / 05 — VISION',
    title: 'It begins as an',
    italic: 'idea',
    suffix: '.',
    body: 'A site, a brief, and an ambition bigger than the plot. Before anything is drawn, we frame what the place could become.',
    warm: false,
  },
  {
    idx: '02 / 05 — PLANNING',
    title: 'The idea finds its',
    italic: 'ground',
    suffix: '.',
    body: 'Master planning, orientation, circulation, context. The blueprint sets the rules the entire project will live by.',
    warm: false,
  },
  {
    idx: '03 / 05 — ENGINEERING',
    title: 'Every line becomes a',
    italic: 'decision',
    suffix: '.',
    body: 'Structure, systems, loads and tolerances. Civil, structural, MEP — the disciplines that turn a drawing into something that stands.',
    warm: false,
  },
  {
    idx: '04 / 05 — CONSTRUCTION',
    title: 'The drawing',
    italic: 'rises',
    suffix: '.',
    body: 'Floor by floor, the model becomes mass. We supervise the build so the thing that gets made is the thing that was designed.',
    warm: false,
  },
  {
    idx: '05 / 05 — LANDMARK',
    title: 'A vision the city now',
    italic: 'lives in',
    suffix: '.',
    body: 'Delivered, occupied, real. This is what forty years of Gulf Consult looks like — multiplied across the Kingdom.',
    warm: true,
  },
] as const

export const IMPACT_STATS = [
  { to: 304, from: 0, label: 'Tower height', format: 'meters' as const },
  { to: 72, from: 0, label: 'Floors delivered', format: 'number' as const },
  { to: 181, from: 0, label: 'Gross floor area', format: 'area' as const },
  { to: 2025, from: 1980, label: 'Year completed', format: 'year' as const },
] as const
