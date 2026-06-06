import { useCallback, useMemo, useRef, useState } from 'react'
import { CAPTIONS, IMPACT_STATS, SPINE_STEPS } from '../../data/cinemaCaptions'
import { ImpactStatCounter } from '../cinema/ImpactStatCounter'
import { useScrollStage, type ScrollStageRefs } from '../../hooks/useScrollStage'
import { ImagePlaceholder } from '../ui/ImagePlaceholder'
import { Mono } from '../ui/Mono'
import { TowerPhoto } from './TowerPhoto'

type CinemaSectionProps = {
  cinemaRef: React.RefObject<HTMLElement | null>
  navRef: React.RefObject<HTMLElement | null>
}

export function CinemaSection({ cinemaRef, navRef }: CinemaSectionProps) {
  const atmosRef = useRef<HTMLDivElement>(null)
  const gridLayerRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<SVGSVGElement>(null)
  const spineRef = useRef<HTMLDivElement>(null)
  const spineStepRefs = useRef<HTMLDivElement[]>([])
  const capRefs = useRef<HTMLDivElement[]>([])
  const impactRef = useRef<HTMLDivElement>(null)
  const projTagRef = useRef<HTMLDivElement>(null)
  const videoChipRef = useRef<HTMLDivElement>(null)
  const readoutTxRef = useRef<HTMLDivElement>(null)
  const readoutBarRef = useRef<HTMLSpanElement>(null)
  const readoutElRef = useRef<HTMLDivElement>(null)
  const topCoordRef = useRef<HTMLDivElement>(null)
  const photoHostRef = useRef<HTMLDivElement>(null)
  const [impactProgress, setImpactProgress] = useState(0)
  const [impactVisible, setImpactVisible] = useState(false)

  const onImpactProgress = useCallback((t: number, visible: boolean) => {
    setImpactProgress(t)
    setImpactVisible(visible)
  }, [])

  const scrollRefs: ScrollStageRefs = useMemo(
    () => ({
      cinema: cinemaRef,
      atmos: atmosRef,
      gridLayer: gridLayerRef,
      stage: stageRef,
      spine: spineRef,
      spineSteps: spineStepRefs,
      caps: capRefs,
      impact: impactRef,
      projTag: projTagRef,
      videoChip: videoChipRef,
      readoutTx: readoutTxRef,
      readoutBar: readoutBarRef,
      readoutEl: readoutElRef,
      topCoord: topCoordRef,
      nav: navRef,
      photoHost: photoHostRef,
      onImpactProgress,
    }),
    [cinemaRef, navRef, onImpactProgress],
  )

  useScrollStage(scrollRefs)

  return (
    <section
      ref={cinemaRef}
      id="cinema"
      className="relative h-[620vh] bg-ink"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div ref={atmosRef} className="absolute inset-0 z-0" id="atmos" />
        <div
          ref={gridLayerRef}
          id="gridLayer"
          className="absolute inset-0 z-[1] bg-[length:48px_48px] opacity-0 [background-image:linear-gradient(rgba(127,176,240,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(127,176,240,0.5)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_95%_95%_at_46%_56%,#000_40%,transparent_86%)]"
        />
        <div ref={photoHostRef} className="absolute inset-0 z-[2] opacity-0">
          <TowerPhoto />
        </div>
        <svg
          ref={stageRef}
          id="stage"
          className="absolute inset-0 z-[3] h-full w-full"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-[5]"
          style={{
            background:
              'radial-gradient(ellipse 80% 80% at 50% 45%, transparent 52%, rgba(3,5,11,0.66) 100%)',
          }}
        />

        <div className="pointer-events-none absolute inset-0 z-[8]">
          <div className="relative mx-auto h-full max-w-[1320px] px-6 md:px-11">
            <div
              ref={spineRef}
              id="spine"
              className="absolute left-6 top-1/2 hidden -translate-y-1/2 flex-col md:left-11 md:flex [&.warm_.step.on_.num]:text-amber-br [&.warm_.step.on_.tick]:bg-amber-br"
            >
              {SPINE_STEPS.map((step, i) => (
                <div
                  key={step.label}
                  ref={(el) => {
                    if (el) spineStepRefs.current[i] = el
                  }}
                  data-step={i}
                  className="step flex items-center gap-3.5 py-[13px] opacity-[0.34] transition-opacity duration-500 [&.on]:opacity-100 [&.on_.label]:text-white [&.on_.num]:text-gc-blue-gl [&.on_.tick]:w-10 [&.on_.tick]:bg-gc-blue-gl"
                >
                  <span className="num w-[26px] font-mono text-[11px] tracking-[0.1em] text-fg-dim">
                    {step.num}
                  </span>
                  <span className="tick h-px w-[22px] bg-[var(--line-2)] transition-all duration-500" />
                  <span className="label font-mono text-[10px] tracking-[0.22em] uppercase text-fg-dim">
                    {step.label}
                  </span>
                </div>
              ))}
            </div>

            <div
              ref={projTagRef}
              id="projTag"
              className="proj-tag absolute left-6 top-24 translate-y-3.5 opacity-0 transition-all duration-[600ms] md:left-11 [&.on]:translate-y-0 [&.on]:opacity-100"
            >
              <div className="text-[22px] font-semibold tracking-[-0.01em] text-white">
                Marsa Tower
              </div>
              <Mono className="mt-[7px] block text-[11px] tracking-[0.16em] text-gold">
                Representative flagship · Al Khobar Waterfront
              </Mono>
            </div>

            <div
              ref={videoChipRef}
              id="videoChip"
              className="video-chip pointer-events-auto absolute right-6 top-[118px] w-[230px] translate-y-3.5 opacity-0 transition-all duration-[600ms] max-md:hidden md:right-11 [&.on]:translate-y-0 [&.on]:opacity-100"
            >
              <ImagePlaceholder
                placeholder="Drop drone / project film"
                className="h-[130px] w-full border border-[rgba(240,194,122,0.4)]"
              />
              <div className="mt-2.5 flex items-center gap-2.5 font-mono text-[10px] tracking-[0.14em] uppercase text-gold">
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-gold after:ml-0.5 after:border-y-4 after:border-l-[6px] after:border-y-transparent after:border-l-gold after:content-['']" />
                Project film · 02:14
              </div>
            </div>

            <div
              id="captions"
              className="captions absolute bottom-40 left-6 right-6 w-auto text-right md:right-11 md:left-auto md:w-[min(480px,42vw)]"
            >
              {CAPTIONS.map((cap, i) => (
                <div
                  key={cap.idx}
                  ref={(el) => {
                    if (el) capRefs.current[i] = el
                  }}
                  data-cap={i}
                  className={`cap absolute bottom-0 right-0 translate-y-[22px] opacity-0 transition-[opacity,transform] duration-[600ms] [&.on]:translate-y-0 [&.on]:opacity-100 ${cap.warm ? 'warm' : ''}`}
                >
                  <div
                    className={`mb-4 font-mono text-xs tracking-[0.2em] ${cap.warm ? 'text-gold' : 'text-blueprint'}`}
                  >
                    {cap.idx}
                  </div>
                  <h2 className="text-[clamp(34px,5vw,62px)] font-semibold leading-[0.96] tracking-[-0.03em] text-white">
                    {cap.title}{' '}
                    <span className="font-serif font-light italic">{cap.italic}</span>
                    {cap.suffix}
                  </h2>
                  <p className="mt-4 text-base leading-normal text-fg-dim">{cap.body}</p>
                </div>
              ))}
            </div>

            <div
              ref={impactRef}
              id="impact"
              className={`impact pointer-events-none absolute inset-x-6 bottom-[34px] grid translate-y-0 grid-cols-2 gap-y-[30px] border-t border-[rgba(240,194,122,0.28)] pt-6 transition-opacity duration-[600ms] max-md:[&_.stat:nth-child(3)]:border-l-0 md:inset-x-11 md:grid-cols-4 md:gap-0 ${
                impactVisible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {IMPACT_STATS.map((stat, i) => (
                <ImpactStatCounter
                  key={stat.label}
                  stat={stat}
                  progress={impactProgress}
                  index={i}
                />
              ))}
            </div>

            <div ref={readoutElRef} className="readout absolute bottom-10 left-6 text-fg-faint transition-opacity duration-500 md:left-11">
              <div
                ref={readoutTxRef}
                id="readoutTx"
                className="font-mono text-[11px] tracking-[0.2em] uppercase"
              >
                PHASE 01 / VISION
              </div>
              <div className="relative mt-2.5 h-0.5 w-[200px] bg-[var(--line)]">
                <span
                  ref={readoutBarRef}
                  id="readoutBar"
                  className="absolute left-0 top-0 h-full w-0 bg-gc-blue-gl"
                />
              </div>
            </div>
            <div
              ref={topCoordRef}
              id="topCoord"
              className="absolute right-6 top-10 text-right font-mono text-[11px] tracking-[0.2em] uppercase text-fg-faint md:right-11"
            >
              N 26.28° · E 50.20° &nbsp; SCALE 1:1
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
