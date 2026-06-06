export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v)

export const map = (v: number, a: number, b: number) => clamp((v - a) / (b - a))

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

function hx(h: string): [number, number, number] {
  const c = h.replace('#', '')
  return [
    parseInt(c.slice(0, 2), 16),
    parseInt(c.slice(2, 4), 16),
    parseInt(c.slice(4, 6), 16),
  ]
}

export function mix(c1: string, c2: string, t: number): string {
  const a = hx(c1)
  const b = hx(c2)
  return `rgb(${Math.round(lerp(a[0], b[0], t))},${Math.round(lerp(a[1], b[1], t))},${Math.round(lerp(a[2], b[2], t))})`
}
