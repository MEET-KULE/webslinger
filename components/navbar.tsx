'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Tracks', href: '/#tracks' },
  { label: 'Timeline', href: '/#timeline' },
  { label: 'Rules', href: '/#rules' },
  { label: 'Prizes', href: '/#prizes' },
  { label: 'Mentors', href: '/#mentors' },
  { label: 'Sponsors', href: '/#sponsors' },
  { label: 'FAQ', href: '/#faq' },
]

function SpiderMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7 text-primary" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.2">
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2
          return <line key={i} x1="16" y1="16" x2={16 + Math.cos(a) * 15} y2={16 + Math.sin(a) * 15} />
        })}
        {[5, 10, 15].map((r) => (
          <polygon
            key={r}
            points={Array.from({ length: 8 }, (_, i) => {
              const a = (i / 8) * Math.PI * 2
              return `${16 + Math.cos(a) * r},${16 + Math.sin(a) * r}`
            }).join(' ')}
          />
        ))}
      </g>
      <circle cx="16" cy="16" r="2.4" fill="currentColor" />
    </svg>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled
          ? 'border-b border-border/60 bg-background/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="/#top" className="group flex items-center gap-2.5">
          <span className="transition-transform duration-300 group-hover:rotate-90">
            <SpiderMark />
          </span>
          <span className="font-display text-lg font-bold uppercase tracking-widest text-foreground">
            Web<span className="text-primary">slinger</span>
          </span>
        </a>

        <div className="hidden items-center gap-4 md:flex lg:gap-5 xl:gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap font-display text-[0.8rem] font-medium uppercase tracking-wide text-muted-foreground transition-colors hover:text-foreground after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full lg:text-sm lg:tracking-wider"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/register"
            className="hidden rounded-md bg-primary px-5 py-2 font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all duration-300 hover:glow-red hover:brightness-110 sm:inline-block"
          >
            Register
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-border/60 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 font-display text-sm font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/register"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-md bg-primary px-3 py-3 text-center font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground"
              >
                Register
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
