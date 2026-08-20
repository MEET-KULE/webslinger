'use client'

import { Lightbulb, Hammer, Zap } from 'lucide-react'
import { Reveal, RevealStagger, RevealItem } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { WebCorner } from '@/components/web-pattern'

const CARDS = [
  {
    no: '01',
    title: 'Innovate',
    body: 'Turn unconventional ideas into practical solutions.',
    Icon: Lightbulb,
  },
  {
    no: '02',
    title: 'Build',
    body: 'Transform concepts into working prototypes.',
    Icon: Hammer,
  },
  {
    no: '03',
    title: 'Impact',
    body: 'Create technology that solves real problems.',
    Icon: Zap,
  },
]

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-3xl">
          <SectionLabel>The Mission</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-foreground text-balance sm:text-6xl">
            Every city needs
            <br />
            its <span className="text-primary text-glow-red">builders.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Webslinger Hack is a 24-hour student hackathon on 28–29 August 2026 for makers who move
            fast and think big.
            Assemble a crew, pick a track, and turn a spark of an idea into something real — with
            mentors, hardware, and caffeine on standby.
          </p>
        </Reveal>

        <RevealStagger className="mt-14 grid gap-5 md:grid-cols-3">
          {CARDS.map(({ no, title, body, Icon }) => (
            <RevealItem key={no}>
              <article className="group relative h-full overflow-hidden rounded-xl web-grad-border p-7 transition-transform duration-300 hover:-translate-y-1">
                <WebCorner className="right-0 top-0 -scale-x-100 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/12 text-primary ring-1 ring-primary/25 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-4xl font-bold text-border transition-colors duration-300 group-hover:text-primary/40">
                    {no}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold uppercase tracking-wide text-foreground">
                  {title}
                </h3>
                <p className="mt-2.5 leading-relaxed text-muted-foreground">{body}</p>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-7 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-primary to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
