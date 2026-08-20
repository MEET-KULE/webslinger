import { cn } from '@/lib/utils'

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-display text-xs font-medium uppercase tracking-[0.35em] text-primary',
        className,
      )}
    >
      <span className="h-px w-8 bg-primary/60" aria-hidden="true" />
      {children}
    </span>
  )
}
