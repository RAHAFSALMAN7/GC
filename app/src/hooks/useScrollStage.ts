import { useEffect, useRef, type RefObject } from 'react'
import {
  BASE,
  COORDS,
  CX,
  DX,
  DY,
  N,
  FH,
  PHASES,
  TOP,
  silPath,
  wHalf,
  yAt,
  phaseStep,
} from '../lib/towerGeometry'
import { clamp, ease, lerp, map, mix } from '../lib/math'

const SVGNS = 'http://www.w3.org/2000/svg'

function el<T extends SVGElement>(tag: string, attrs: Record<string, string>) {
  const n = document.createElementNS(SVGNS, tag) as T
  for (const k in attrs) n.setAttribute(k, attrs[k])
  return n
}

export interface ScrollStageRefs {
  cinema: RefObject<HTMLElement | null>
  atmos: RefObject<HTMLDivElement | null>
  gridLayer: RefObject<HTMLDivElement | null>
  stage: RefObject<SVGSVGElement | null>
  spine: RefObject<HTMLDivElement | null>
  spineSteps: RefObject<HTMLDivElement[]>
  caps: RefObject<HTMLDivElement[]>
  impact: RefObject<HTMLDivElement | null>
  projTag: RefObject<HTMLDivElement | null>
  videoChip: RefObject<HTMLDivElement | null>
  readoutTx: RefObject<HTMLDivElement | null>
  readoutBar: RefObject<HTMLSpanElement | null>
  readoutEl: RefObject<HTMLDivElement | null>
  topCoord: RefObject<HTMLDivElement | null>
  nav: RefObject<HTMLElement | null>
  photoHost: RefObject<HTMLDivElement | null>
  onStepChange?: (step: number, progress: number, warm: number) => void
  onImpactProgress?: (t: number, visible: boolean) => void
}

export function useScrollStage(refs: ScrollStageRefs) {
  const groupsRef = useRef<{
    gVision: SVGGElement
    gPlan: SVGGElement
    gElev: SVGGElement
    gMass: SVGGElement
    gFrame: SVGGElement
    elevPaths: SVGPathElement[]
    floors: SVGGElement[]
    seedRing: SVGCircleElement
    ghost: SVGPathElement
    frame: SVGPathElement
    cMast: SVGLineElement
    cJibL: SVGLineElement
    cJibR: SVGLineElement
    cHoist: SVGLineElement
    crane: SVGGElement
  } | null>(null)

  const lastStepRef = useRef(-1)
  const progressRef = useRef(0)

  useEffect(() => {
    const stage = refs.stage.current
    const sticky = refs.cinema.current
    if (!stage || !sticky) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const gPlan = el<SVGGElement>('g', {})
    const gVision = el<SVGGElement>('g', {})
    const gElev = el<SVGGElement>('g', {})
    const gMass = el<SVGGElement>('g', {})
    const gFrame = el<SVGGElement>('g', {})
    stage.append(gPlan, gVision, gElev, gMass, gFrame)

    const ghost = el<SVGPathElement>('path', {
      d: silPath,
      fill: 'none',
      stroke: 'rgba(127,176,240,0.4)',
      'stroke-width': '1',
      'stroke-dasharray': '3 7',
    })
    const seed = el<SVGCircleElement>('circle', { cx: String(CX), cy: '612', r: '5', fill: '#5B92FF' })
    const seedRing = el<SVGCircleElement>('circle', {
      cx: String(CX),
      cy: '612',
      r: '5',
      fill: 'none',
      stroke: '#5B92FF',
      'stroke-width': '1.4',
    })
    gVision.append(ghost, seed, seedRing)

    const pcx = CX
    const pcy = 588
    gPlan.append(
      el('rect', {
        x: String(pcx - 250),
        y: String(pcy - 170),
        width: '500',
        height: '340',
        fill: 'none',
        stroke: 'rgba(127,176,240,0.28)',
        'stroke-width': '1',
      }),
    )
    gPlan.append(
      el('circle', {
        cx: String(pcx),
        cy: String(pcy),
        r: '150',
        fill: 'none',
        stroke: 'rgba(127,176,240,0.22)',
        'stroke-width': '1',
        'stroke-dasharray': '2 6',
      }),
    )
    gPlan.append(
      el('line', {
        x1: String(pcx - 250),
        y1: String(pcy + 120),
        x2: String(pcx + 250),
        y2: String(pcy + 120),
        stroke: 'rgba(127,176,240,0.2)',
        'stroke-width': '1',
      }),
    )
    gPlan.append(
      el('line', {
        x1: String(pcx + 150),
        y1: String(pcy - 170),
        x2: String(pcx + 150),
        y2: String(pcy + 170),
        stroke: 'rgba(127,176,240,0.2)',
        'stroke-width': '1',
      }),
    )
    gPlan.append(
      el('rect', {
        x: String(pcx - 120),
        y: String(pcy - 78),
        width: '240',
        height: '156',
        fill: 'rgba(30,78,180,0.18)',
        stroke: '#5B92FF',
        'stroke-width': '1.5',
      }),
    )
    gPlan.append(
      el('rect', {
        x: String(pcx - 34),
        y: String(pcy - 24),
        width: '68',
        height: '48',
        fill: 'none',
        stroke: 'rgba(127,176,240,0.6)',
        'stroke-width': '1',
      }),
    )
    for (let k = -2; k <= 2; k++) {
      gPlan.append(
        el('line', {
          x1: String(pcx + k * 50),
          y1: String(pcy - 78),
          x2: String(pcx + k * 50),
          y2: String(pcy + 78),
          stroke: 'rgba(127,176,240,0.16)',
          'stroke-width': '0.8',
        }),
      )
      if (k >= -1 && k <= 1) {
        gPlan.append(
          el('line', {
            x1: String(pcx - 120),
            y1: String(pcy + k * 45),
            x2: String(pcx + 120),
            y2: String(pcy + k * 45),
            stroke: 'rgba(127,176,240,0.16)',
            'stroke-width': '0.8',
          }),
        )
      }
    }
    gPlan.append(
      el('line', {
        x1: String(pcx - 120),
        y1: String(pcy - 100),
        x2: String(pcx + 120),
        y2: String(pcy - 100),
        stroke: 'rgba(127,176,240,0.4)',
        'stroke-width': '1',
      }),
    )
    ;[pcx - 120, pcx + 120].forEach((x) => {
      gPlan.append(
        el('line', {
          x1: String(x),
          y1: String(pcy - 106),
          x2: String(x),
          y2: String(pcy - 94),
          stroke: 'rgba(127,176,240,0.4)',
          'stroke-width': '1',
        }),
      )
    })
    const dim = el('text', {
      x: String(pcx),
      y: String(pcy - 108),
      fill: '#7FB0F0',
      'font-family': 'Space Mono, monospace',
      'font-size': '13',
      'text-anchor': 'middle',
    })
    dim.textContent = '48.0 m'
    gPlan.append(dim)
    const ncx = pcx + 210
    const ncy = pcy - 140
    gPlan.append(
      el('path', {
        d: `M${ncx},${ncy - 14} L${ncx + 7},${ncy + 6} L${ncx},${ncy} L${ncx - 7},${ncy + 6} Z`,
        fill: '#7FB0F0',
      }),
    )
    const nt = el('text', {
      x: String(ncx),
      y: String(ncy - 18),
      fill: '#7FB0F0',
      'font-family': 'Space Mono, monospace',
      'font-size': '12',
      'text-anchor': 'middle',
    })
    nt.textContent = 'N'
    gPlan.append(nt)

    const elevPaths: SVGPathElement[] = []
    const addElev = (d: string, w = '1.4') => {
      const p = el<SVGPathElement>('path', {
        d,
        fill: 'none',
        stroke: '#7FB0F0',
        'stroke-width': w,
        'stroke-linejoin': 'round',
      })
      const len = 1400
      p.style.strokeDasharray = String(len)
      p.style.strokeDashoffset = String(len)
      ;(p as SVGPathElement & { __len: number }).__len = len
      gElev.append(p)
      elevPaths.push(p)
      return p
    }
    addElev(silPath, '1.8')
    for (let i = 1; i < N; i++) {
      const y = yAt(i)
      const w = wHalf(i)
      addElev(`M${CX - w},${y} L${CX + w},${y}`, '0.8')
    }
    for (let m = -2; m <= 2; m++) {
      addElev(`M${CX + m * 48},${BASE} L${CX + m * 48},${TOP + 10}`, '0.7')
    }
    addElev(`M${CX - 220},${BASE} L${CX + 260},${BASE}`, '1.2')

    const floors: SVGGElement[] = []
    for (let i = 0; i < N; i++) {
      const yB = yAt(i)
      const yT = yAt(i + 1)
      const w = wHalf(i)
      const xL = CX - w
      const xR = CX + w
      const g = el<SVGGElement>('g', {})
      const front = el<SVGPolygonElement>('polygon', {
        points: `${xL},${yB} ${xR},${yB} ${xR},${yT} ${xL},${yT}`,
        fill: 'rgba(38,94,208,0.5)',
        stroke: 'rgba(127,176,240,0.7)',
        'stroke-width': '0.8',
      })
      const side = el<SVGPolygonElement>('polygon', {
        points: `${xR},${yB} ${xR + DX},${yB + DY} ${xR + DX},${yT + DY} ${xR},${yT}`,
        fill: 'rgba(15,40,96,0.78)',
        stroke: 'rgba(127,176,240,0.45)',
        'stroke-width': '0.8',
      })
      g.append(side, front)
      if (i === N - 1 || i === 19 || i === 23) {
        const top = el<SVGPolygonElement>('polygon', {
          points: `${xL},${yT} ${xR},${yT} ${xR + DX},${yT + DY} ${xL + DX},${yT + DY}`,
          fill: 'rgba(91,146,255,0.55)',
          stroke: 'rgba(127,176,240,0.7)',
          'stroke-width': '0.8',
        })
        g.append(top)
      }
      gMass.append(g)
      floors.push(g)
    }

    const crane = el<SVGGElement>('g', {})
    const cMast = el<SVGLineElement>('line', {
      x1: String(CX + 150),
      y1: String(BASE),
      x2: String(CX + 150),
      y2: String(TOP - 40),
      stroke: 'rgba(127,176,240,0.55)',
      'stroke-width': '2',
    })
    const cJibL = el<SVGLineElement>('line', {
      x1: String(CX + 150),
      y1: String(TOP - 30),
      x2: String(CX - 40),
      y2: String(TOP - 30),
      stroke: 'rgba(127,176,240,0.55)',
      'stroke-width': '2',
    })
    const cJibR = el<SVGLineElement>('line', {
      x1: String(CX + 150),
      y1: String(TOP - 30),
      x2: String(CX + 220),
      y2: String(TOP - 30),
      stroke: 'rgba(127,176,240,0.55)',
      'stroke-width': '2',
    })
    const cHoist = el<SVGLineElement>('line', {
      x1: String(CX + 40),
      y1: String(TOP - 30),
      x2: String(CX + 40),
      y2: String(TOP + 10),
      stroke: 'rgba(127,176,240,0.45)',
      'stroke-width': '1',
    })
    crane.append(cMast, cJibL, cJibR, cHoist)
    gMass.append(crane)

    const frame = el<SVGPathElement>('path', {
      d: silPath,
      fill: 'none',
      stroke: 'rgba(240,194,122,0)',
      'stroke-width': '2',
    })
    gFrame.append(frame)

    groupsRef.current = {
      gVision,
      gPlan,
      gElev,
      gMass,
      gFrame,
      elevPaths,
      floors,
      seedRing,
      ghost,
      frame,
      cMast,
      cJibL,
      cJibR,
      cHoist,
      crane,
    }

    let p = 0
    let ticking = false

    const render = () => {
      const g = groupsRef.current
      const atmos = refs.atmos.current
      const gridLayer = refs.gridLayer.current
      if (!g || !sticky || !atmos || !gridLayer) return

      const rect = sticky.getBoundingClientRect()
      const total = sticky.offsetHeight - window.innerHeight
      p = clamp(-rect.top / total)
      progressRef.current = p

      const step = phaseStep(p)
      const warm = clamp(map(p, 0.66, 0.92))

      const bgTop = mix('#0B1838', '#241204', warm)
      const bgMid = mix('#070C18', '#150A04', warm)
      const glow =
        warm < 0.5
          ? `radial-gradient(ellipse 60% 55% at 48% 56%, rgba(30,78,180,${0.28 + 0.2 * (1 - warm)}), transparent 70%)`
          : `radial-gradient(ellipse 70% 60% at 48% 52%, rgba(230,139,62,${0.18 + 0.22 * warm}), transparent 72%)`
      atmos.style.background = `${glow}, linear-gradient(180deg, ${bgTop}, ${bgMid})`

      const gridOp =
        lerp(0, 0.42, map(p, 0.02, 0.18)) * (1 - 0.7 * warm) + 0.02
      gridLayer.style.opacity = String(gridOp)
      gridLayer.style.transform = `translateY(${-p * 40}px)`

      const vOut = 1 - map(p, 0.13, 0.2)
      g.gVision.style.opacity = (map(p, 0, 0.04) * vOut).toFixed(3)
      const ringR = 5 + map(p, 0, 0.16) * 120
      g.seedRing.setAttribute('r', String(ringR))
      g.seedRing.setAttribute('stroke', `rgba(91,146,255,${(0.6 * vOut).toFixed(3)})`)
      g.ghost.style.opacity = (map(p, 0.06, 0.15) * vOut * 0.8).toFixed(3)

      const planIn = map(p, 0.13, 0.22)
      const planOut = 1 - map(p, 0.32, 0.4)
      g.gPlan.style.opacity = (planIn * planOut).toFixed(3)
      g.gPlan.style.transform = `scale(${lerp(0.95, 1, planIn)})`
      g.gPlan.style.transformOrigin = '470px 588px'

      const elevDraw = map(p, 0.36, 0.56)
      const elevOut = 1 - map(p, 0.6, 0.67)
      g.gElev.style.opacity = (clamp(map(p, 0.34, 0.4)) * elevOut).toFixed(3)
      g.elevPaths.forEach((pp, i) => {
        const len = (pp as SVGPathElement & { __len: number }).__len
        const stag = (i / g.elevPaths.length) * 0.5
        const dt = ease(clamp((elevDraw - stag) / (1 - stag)))
        pp.style.strokeDashoffset = String(len * (1 - dt))
      })

      const massGrow = map(p, 0.58, 0.8)
      const massFade = 1 - 0.72 * map(p, 0.86, 0.97)
      g.gMass.style.opacity = (clamp(map(p, 0.56, 0.62)) * massFade).toFixed(3)
      const built = clamp(massGrow * (N + 3), 0, N)
      g.floors.forEach((fg, i) => {
        const t = clamp(built - i)
        fg.style.opacity = t.toFixed(3)
        fg.style.transform = `translateY(${((1 - t) * 12).toFixed(2)}px)`
      })
      const cTop = BASE - built * FH - 46
      g.cMast.setAttribute('y2', String(cTop))
      g.cJibL.setAttribute('y1', String(cTop + 10))
      g.cJibL.setAttribute('y2', String(cTop + 10))
      g.cJibR.setAttribute('y1', String(cTop + 10))
      g.cJibR.setAttribute('y2', String(cTop + 10))
      g.cHoist.setAttribute('y1', String(cTop + 10))
      g.cHoist.setAttribute('y2', String(BASE - built * FH + 6))
      g.crane.style.opacity = (
        clamp(map(p, 0.6, 0.66)) *
        (1 - map(p, 0.8, 0.88))
      ).toFixed(3)

      const photoIn = ease(map(p, 0.84, 0.965))
      const photoEl = refs.photoHost.current
      if (photoEl) {
        photoEl.style.opacity = photoIn.toFixed(3)
        photoEl.style.transform = `scale(${lerp(1.04, 1, photoIn)})`
        photoEl.style.transformOrigin = '50% 100%'
      }
      g.frame.setAttribute('stroke', `rgba(240,194,122,${(0.7 * photoIn).toFixed(3)})`)

      const spineSteps = refs.spineSteps.current
      const caps = refs.caps.current
      const spineEl = refs.spine.current
      const readoutTx = refs.readoutTx.current
      const readoutBar = refs.readoutBar.current
      const readoutEl = refs.readoutEl.current
      const topCoord = refs.topCoord.current
      const projTag = refs.projTag.current
      const videoChip = refs.videoChip.current
      const nav = refs.nav.current

      if (step !== lastStepRef.current) {
        spineSteps?.forEach((s, i) => s.classList.toggle('on', i === step))
        caps?.forEach((c, i) => c.classList.toggle('on', i === step))
        spineEl?.classList.toggle('warm', step === 4)
        if (readoutTx) readoutTx.textContent = `PHASE 0${step + 1} / ${PHASES[step]}`
        if (topCoord) {
          topCoord.innerHTML = `N 26.28° · E 50.20° &nbsp; SCALE ${COORDS[step]}`
        }
        lastStepRef.current = step
        refs.onStepChange?.(step, p, warm)
      }

      if (readoutBar) {
        readoutBar.style.width = `${(p * 100).toFixed(1)}%`
        readoutBar.style.background = warm > 0.6 ? '#FFB061' : '#5B92FF'
      }

      const done = p > 0.85
      projTag?.classList.toggle('on', done)
      videoChip?.classList.toggle('on', done)
      const cTo = ease(map(p, 0.85, 0.98))
      if (readoutEl) readoutEl.style.opacity = (1 - cTo).toFixed(2)
      refs.onImpactProgress?.(cTo, done)

      nav?.classList.toggle('solid', window.scrollY > 40)
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(() => {
          render()
          ticking = false
        })
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', render)
    render()

    let loopId = 0
    const loop = () => {
      if (p < 0.18) render()
      loopId = requestAnimationFrame(loop)
    }
    if (!reduce) loopId = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', render)
      cancelAnimationFrame(loopId)
      while (stage.firstChild) stage.removeChild(stage.firstChild)
      groupsRef.current = null
    }
  }, [refs])

  return progressRef
}
