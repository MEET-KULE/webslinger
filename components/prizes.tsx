'use client'

import { Trophy, Medal, Award } from 'lucide-react'
import { Reveal, RevealStagger, RevealItem } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { cn } from '@/lib/utils'

const PRIZES = [
  {
    rank: '02',
    place: '2nd Place',
    title: 'Runner-up',
    amount: '₹30,000',
    perks: ['Mentorship sessions', 'Sponsor swag kit', 'Featured demo'],
    Icon: Medal,
    dominant: false,
    order: 'md:order-1',
  },
  {
    rank: '01',
    place: '1st Place',
    title: 'Winner',
    amount: '₹75,000',
    perks: ['Cash grand prize', 'Incubation fast-track', 'Hardware credits', 'City-wide feature'],
    Icon: Trophy,
    dominant: true,
    order: 'md:order-2',
  },
  {
    rank: '03',
    place: '3rd Place',
    title: 'Third Prize',
    amount: '₹15,000',
    perks: ['Sponsor swag kit', 'Certificate of merit', 'Community shoutout'],
    Icon: Award,
    dominant: false,
    order: 'md:order-3',
  },
]

export function Prizes() {
  return (
    <section id="prizes" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <SectionLabel className="justify-center before:hidden">Prize Pool</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-foreground text-balance sm:text-6xl">
            Claim the <span className="text-primary text-glow-red">skyline.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            Over ₹1,20,000 in prizes, plus incubation and hardware for the teams that build boldest.
          </p>
        </Reveal>

        <RevealStagger className="mt-16 grid items-end gap-5 md:grid-cols-3">
          {PRIZES.map(({ rank, place, title, amount, perks, Icon, dominant, order }) => (
            <RevealItem key={place} className={cn(order, dominant && 'md:-mt-8')}>
              <article
                className={cn(
                  'group relative flex h-full flex-col overflow-hidden rounded-2xl border p-8 text-center transition-transform duration-300 hover:-translate-y-1.5',
                  dominant
                    ? 'border-primary/60 bg-gradient-to-b from-primary/15 via-card to-card glow-red'
                    : 'border-border bg-card',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute right-4 top-3 font-display font-bold leading-none',
                    dominant ? 'text-6xl text-primary/25' : 'text-5xl text-border',
                  )}
                >
                  {rank}
                </span>
                {dominant && (
                  <span className="mx-auto mb-4 inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 font-display text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-primary-foreground">
                    Champion
                  </span>
                )}
                <span
                  className={cn(
                    'mx-auto inline-flex items-center justify-center rounded-2xl ring-1 transition-transform duration-300 group-hover:scale-105',
                    dominant
                      ? 'h-20 w-20 bg-primary/15 text-primary ring-primary/30'
                      : 'h-16 w-16 bg-secondary text-accent ring-border',
                  )}
                >
                  <Icon className={dominant ? 'h-9 w-9' : 'h-7 w-7'} />
                </span>

                <h3 className="mt-6 font-display text-sm font-medium uppercase tracking-[0.3em] text-muted-foreground">
                  {place}
                </h3>
                <p
                  className={cn(
                    'mt-1 font-display font-semibold uppercase tracking-wide',
                    dominant ? 'text-primary' : 'text-accent',
                  )}
                >
                  {title}
                </p>
                <p
                  className={cn(
                    'mt-2 font-display font-bold tracking-tight text-foreground',
                    dominant ? 'text-6xl text-glow-red' : 'text-4xl',
                  )}
                >
                  {amount}
                </p>

                <ul className="mt-6 space-y-2 text-left">
                  {perks.map((perk) => (
                    <li key={perk} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                      <span
                        aria-hidden="true"
                        className={cn('h-1.5 w-1.5 rounded-full', dominant ? 'bg-primary' : 'bg-accent')}
                      />
                      {perk}
                    </li>
                  ))}
                </ul>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
