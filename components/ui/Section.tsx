import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  className?: string
  background?: 'white' | 'gray' | 'dark' | 'gradient'
  id?: string
}

export default function Section({
  children,
  className,
  background = 'white',
  id
}: SectionProps) {
  const backgrounds = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    dark: 'bg-gray-900 text-white',
    gradient: 'bg-gradient-to-br from-primary/5 via-white to-accent/5',
  }

  return (
    <section
      id={id}
      className={cn('py-16 md:py-24 lg:py-32', backgrounds[background], className)}
    >
      {children}
    </section>
  )
}
