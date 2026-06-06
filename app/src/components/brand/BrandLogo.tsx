type BrandLogoProps = {
  className?: string
  variant?: 'nav' | 'hero' | 'footer'
}

export function BrandLogo({ className = '', variant = 'nav' }: BrandLogoProps) {
  const fills =
    variant === 'hero'
      ? { a: '#1E4EB4', b: '#1E4EB4', c: '#1E4EB4', d: '#2C5ED0', e: '#5B92FF', opA: 0.7, opB: 0.55 }
      : { a: '#3B72E8', b: '#2C5ED0', c: '#1E4EB4', d: '#2C5ED0', e: '#5B92FF', opA: 1, opB: 1 }

  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M16 22 H84 L78 30 H22 Z"
        fill={fills.a}
        opacity={variant === 'hero' ? fills.opA : undefined}
      />
      <path
        d="M24 34 H76 L71 41 H29 Z"
        fill={fills.b}
        opacity={variant === 'hero' ? fills.opB : undefined}
      />
      <path d="M31 45 H69 L50 86 Z" fill={fills.c} />
      <path d="M50 86 L50 56 L69 45 Z" fill={fills.d} />
      <path d="M37 52 L50 52 L50 64 Z" fill={fills.e} />
    </svg>
  )
}
