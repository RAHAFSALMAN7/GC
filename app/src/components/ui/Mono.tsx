import type { ReactNode } from 'react'

type MonoProps = {
  children: ReactNode
  className?: string
  as?: 'span' | 'div' | 'p'
}

export function Mono({ children, className = '', as: Tag = 'span' }: MonoProps) {
  return (
    <Tag
      className={`font-mono text-[11px] tracking-[0.2em] uppercase ${className}`}
    >
      {children}
    </Tag>
  )
}
