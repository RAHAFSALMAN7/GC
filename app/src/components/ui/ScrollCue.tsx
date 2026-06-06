import { Mono } from './Mono'

type ScrollCueProps = {
  label: string
}

export function ScrollCue({ label }: ScrollCueProps) {
  return (
    <div className="flex items-center gap-3 text-fg-faint">
      <span className="relative h-[46px] w-px overflow-hidden bg-[var(--line-2)]">
        <span className="absolute left-0 h-[46px] w-px animate-scroll-cue bg-gc-blue-gl" />
      </span>
      <Mono>{label}</Mono>
    </div>
  )
}
