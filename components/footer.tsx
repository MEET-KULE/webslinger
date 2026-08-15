export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 32 32" className="h-6 w-6 text-primary" fill="none" aria-hidden="true">
            <g stroke="currentColor" strokeWidth="1.2">
              {Array.from({ length: 8 }, (_, i) => {
                const a = (i / 8) * Math.PI * 2
                return <line key={i} x1="16" y1="16" x2={16 + Math.cos(a) * 15} y2={16 + Math.sin(a) * 15} />
              })}
              {[6, 11, 15].map((r) => (
                <polygon
                  key={r}
                  points={Array.from({ length: 8 }, (_, i) => {
                    const a = (i / 8) * Math.PI * 2
                    return `${16 + Math.cos(a) * r},${16 + Math.sin(a) * r}`
                  }).join(' ')}
                />
              ))}
            </g>
          </svg>
          <span className="font-display text-base font-bold uppercase tracking-widest text-foreground">
            Web<span className="text-primary">slinger</span> Hack
          </span>
        </div>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Webslinger Hack. An original student hackathon.
        </p>

        <div className="flex items-center gap-6">
          {['Twitter', 'Discord', 'Instagram'].map((s) => (
            <a
              key={s}
              href="#"
              className="font-display text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
