'use client'

import { UserCheck, ScrollText, Check } from 'lucide-react'
import { Reveal, RevealStagger, RevealItem } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const ELIGIBILITY = [
  'Open to all eligible students and participants.',
  'Participate individually or as a team, based on your registration.',
  'Teams must follow the permitted team-size rules.',
  'Complete your registration before the deadline to take part.',
]

const RULES = [
  'Projects should be developed during the hackathon unless otherwise permitted.',
  'Participants must follow the event code of conduct at all times.',
  'Submitted projects must be original work.',
  'Teams must submit their project before the deadline.',
  "Judges' decisions will be final.",
]

function RuleCard({
  label,
  title,
  Icon,
  items,
}: {
  label: string
  title: string
  Icon: typeof UserCheck
  items: string[]
}) {
  return (
    <RevealItem>
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-7 transition-colors duration-300 hover:border-primary/50 sm:p-8">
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

        <div className="relative flex items-center gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary ring-1 ring-primary/25 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display text-xs font-medium uppercase tracking-[0.3em] text-primary">
              {label}
            </p>
            <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-foreground">
              {title}
            </h3>
          </div>
        </div>

        <ul className="relative mt-6 space-y-3.5">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-3 leading-relaxed text-muted-foreground">
              <span
                aria-hidden="true"
                className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary"
              >
                <Check className="h-3 w-3" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </article>
    </RevealItem>
  )
}

export function Rules() {
  return (
    <section id="rules" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <SectionLabel>The Fine Print</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-foreground text-balance sm:text-6xl">
            Rules &amp; <span className="text-primary text-glow-red">Eligibility.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Know before you swing in. Here&apos;s who can join the 24-hour build on 28–29 August 2026
            and how the game is played.
          </p>
        </Reveal>

        <RevealStagger className="mt-14 grid gap-5 md:grid-cols-2">
          <RuleCard label="Who can join" title="Eligibility" Icon={UserCheck} items={ELIGIBILITY} />
          <RuleCard label="How it works" title="Rules" Icon={ScrollText} items={RULES} />
        </RevealStagger>
      </div>
    </section>
  )
}
