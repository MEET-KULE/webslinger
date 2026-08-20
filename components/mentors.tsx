'use client'

import Image from 'next/image'
import { Reveal, RevealStagger, RevealItem } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const PEOPLE = [
  { name: 'Aisha Rahman', role: 'Head Judge', org: 'Nexus Labs', image: '/mentors/aisha.png' },
  { name: 'Daniel Okafor', role: 'ML Mentor', org: 'Vertex AI', image: '/mentors/daniel.png' },
  { name: 'Priya Nair', role: 'Product Mentor', org: 'Skyline Studios', image: '/mentors/priya.png' },
  { name: 'Marcus Chen', role: 'Security Judge', org: 'Ironline Security', image: '/mentors/marcus.png' },
  { name: 'Sofia Alvarez', role: 'Design Mentor', org: 'Kinetic Design', image: '/mentors/sofia.png' },
  { name: 'Leo Fernandes', role: 'Impact Judge', org: 'Civic Futures', image: '/mentors/leo.png' },
]

export function Mentors() {
  return (
    <section id="mentors" className="relative border-y border-border/50 bg-night/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <SectionLabel>Judges & Mentors</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-foreground text-balance sm:text-6xl">
            Guided by the <span className="text-primary text-glow-red">best.</span>
          </h2>
        </Reveal>

        <RevealStagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PEOPLE.map((p) => (
            <RevealItem key={p.name}>
              <article className="group flex items-center gap-5 rounded-xl border border-border bg-card p-5 transition-colors duration-300 hover:border-primary/50">
                <div className="relative shrink-0">
                  {/* web ring */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    className="absolute inset-0 h-16 w-16 rotate-0 text-primary/30 transition-transform duration-700 group-hover:rotate-90"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    {Array.from({ length: 8 }, (_, i) => {
                      const a = (i / 8) * Math.PI * 2
                      return (
                        <line
                          key={i}
                          x1="50"
                          y1="50"
                          x2={50 + Math.cos(a) * 48}
                          y2={50 + Math.sin(a) * 48}
                        />
                      )
                    })}
                    <circle cx="50" cy="50" r="34" />
                  </svg>
                  <span className="relative flex h-16 w-16 overflow-hidden rounded-full ring-1 ring-border">
                    <Image
                      src={p.image || "/placeholder.svg"}
                      alt={`Portrait of ${p.name}`}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-foreground">
                    {p.name}
                  </h3>
                  <p className="text-sm font-medium text-primary">{p.role}</p>
                  <p className="text-sm text-muted-foreground">{p.org}</p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
