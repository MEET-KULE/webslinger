'use client'

import { Brain, Code2, ShieldCheck, HeartHandshake, Sparkles, ArrowUpRight } from 'lucide-react'
import { Reveal, RevealStagger, RevealItem } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const TRACKS = [
  {
    no: '01',
    title: 'AI & Machine Learning',
    body: 'Train models, build agents, and put intelligence to work on messy real problems.',
    Icon: Brain,
  },
  {
    no: '02',
    title: 'Web & App Development',
    body: 'Full-stack products, delightful interfaces, and tools people actually want to use.',
    Icon: Code2,
  },
  {
    no: '03',
    title: 'Cybersecurity',
    body: 'Defend the grid — threat detection, privacy tooling, and resilient systems.',
    Icon: ShieldCheck,
  },
  {
    no: '04',
    title: 'Social Impact',
    body: 'Technology for your community: accessibility, sustainability, and civic good.',
    Icon: HeartHandshake,
  },
  {
    no: '05',
    title: 'Open Innovation',
    body: 'No boundaries. Bring the wild idea that does not fit in any other box.',
    Icon: Sparkles,
  },
]

export function Tracks() {
  return (
    <section id="tracks" className="relative border-y border-border/50 bg-night/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel>Challenge Tracks</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-foreground text-balance sm:text-6xl">
              Pick your <span className="text-primary text-glow-red">thread.</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground text-pretty">
            Five directions, one goal: build something that swings. Choose the track that fits your
            crew&apos;s superpower.
          </p>
        </Reveal>

        <RevealStagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TRACKS.map(({ no, title, body, Icon }) => (
            <RevealItem key={no}>
              <a
                href="/register"
                className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/60"
              >
                {/* web overlay appears on hover */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 text-primary/0 transition-colors duration-500 group-hover:text-primary/20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.6"
                >
                  {Array.from({ length: 7 }, (_, i) => {
                    const a = (i / 6) * (Math.PI / 2)
                    return <line key={i} x1="200" y1="0" x2={200 - Math.cos(a) * 220} y2={Math.sin(a) * 220} />
                  })}
                  {[40, 80, 120, 160].map((r) => (
                    <polyline
                      key={r}
                      points={Array.from({ length: 7 }, (_, i) => {
                        const a = (i / 6) * (Math.PI / 2)
                        return `${200 - Math.cos(a) * r},${Math.sin(a) * r}`
                      }).join(' ')}
                    />
                  ))}
                </svg>

                <div className="flex items-start justify-between">
                  <span className="font-display text-5xl font-bold text-border transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-primary">
                    {no}
                  </span>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors duration-300 group-hover:bg-primary/15 group-hover:text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>

                <h3 className="mt-8 font-display text-2xl font-semibold uppercase tracking-wide text-foreground">
                  {title}
                </h3>
                <p className="mt-2.5 flex-1 leading-relaxed text-muted-foreground">{body}</p>

                <span className="mt-6 inline-flex items-center gap-1.5 font-display text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors duration-300 group-hover:text-primary">
                  Choose track
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>

                {/* expanding red accent bar */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100"
                />
              </a>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
