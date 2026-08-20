'use client'

import { Hexagon, Triangle, Shield, Building2, Zap, Landmark, Orbit, Activity } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

// Demo brand marks — placeholder logos to illustrate sponsor placement.
const SPONSORS = [
  { name: 'NEXUS', Icon: Hexagon },
  { name: 'VERTEX', Icon: Triangle },
  { name: 'IRONLINE', Icon: Shield },
  { name: 'SKYLINE', Icon: Building2 },
  { name: 'KINETIC', Icon: Zap },
  { name: 'CIVIC', Icon: Landmark },
  { name: 'ORBIT', Icon: Orbit },
  { name: 'PULSE', Icon: Activity },
]

export function Sponsors() {
  return (
    <section id="sponsors" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <SectionLabel className="justify-center before:hidden">Backed By</SectionLabel>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground text-pretty">
            Powered by teams who believe in the next generation of builders.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
            {SPONSORS.map(({ name, Icon }) => (
              <li
                key={name}
                className="group flex items-center justify-center gap-2.5 bg-card px-4 py-8 transition-colors duration-300 hover:bg-secondary sm:gap-3 sm:px-6"
              >
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary ring-1 ring-border transition-colors duration-300 group-hover:bg-primary/15 group-hover:text-primary"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-base font-bold uppercase tracking-[0.15em] text-muted-foreground transition-colors duration-300 group-hover:text-foreground sm:text-lg sm:tracking-[0.2em]">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
