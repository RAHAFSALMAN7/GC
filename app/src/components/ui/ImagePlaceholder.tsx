type ImagePlaceholderProps = {
  placeholder?: string
  src?: string
  className?: string
  alt?: string
}

export function ImagePlaceholder({
  placeholder = 'Drop an image',
  src,
  className = '',
  alt = '',
}: ImagePlaceholderProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-1.5 border border-dashed border-blueprint/40 bg-ink-2/80 p-3 text-center text-[13px] text-fg-dim ${className}`}
      role="img"
      aria-label={placeholder}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        className="opacity-45"
        aria-hidden
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
      <span className="max-w-[90%] font-medium tracking-wide">{placeholder}</span>
    </div>
  )
}
