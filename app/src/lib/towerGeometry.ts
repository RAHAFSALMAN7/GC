export const CX = 470
export const BASE = 882
export const N = 28
export const FH = 19
export const TOP = BASE - N * FH
export const DX = 78
export const DY = -46

export const wHalf = (i: number) => (i >= 24 ? 86 : i >= 20 ? 104 : 120)
export const yAt = (i: number) => BASE - i * FH

const y20 = yAt(20)
const y24 = yAt(24)

export const SIL: [number, number][] = [
  [CX - 120, BASE],
  [CX - 120, y20],
  [CX - 104, y20],
  [CX - 104, y24],
  [CX - 86, y24],
  [CX - 86, TOP],
  [CX + 86, TOP],
  [CX + 86, y24],
  [CX + 104, y24],
  [CX + 104, y20],
  [CX + 120, y20],
  [CX + 120, BASE],
]

export const silPath = 'M' + SIL.map((p) => p.join(',')).join(' L') + ' Z'

export const BX = CX - 120
export const BY = TOP
export const BW = 240
export const BH = BASE - TOP

export const silPct = SIL.map(([x, y]) =>
  `${(((x - BX) / BW) * 100).toFixed(2)}% ${(((y - BY) / BH) * 100).toFixed(2)}%`,
).join(', ')

export const PHASES = ['VISION', 'PLANNING', 'ENGINEERING', 'CONSTRUCTION', 'LANDMARK'] as const
export const COORDS = ['1:2000', '1:500', '1:100', '1:50', '1:1'] as const

export function phaseStep(p: number): number {
  if (p < 0.16) return 0
  if (p < 0.36) return 1
  if (p < 0.6) return 2
  if (p < 0.82) return 3
  return 4
}
