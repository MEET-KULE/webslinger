'use client'

import { motion } from 'motion/react'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'

const STEPS = [
  { label: 'Check-in', date: 'Aug 28 · 9:00 AM', note: 'Registration & badge pickup.' },
  { label: 'Opening Ceremony', date: 'Aug 28 · 10:00 AM', note: 'Kickoff & rules briefing.' },
  { label: 'Hackathon Begins', date: 'Aug 28 · 11:00 AM', note: 'The 24-hour clock starts.' },
  { label: 'Build Period', date: 'Aug 28 – 29 · Overnight', note: '24 hours of non-stop building.' },
  { label: 'Project Submission', date: 'Aug 29 · 11:00 AM', note: 'Tools down, submit your build.' },
  { label: 'Evaluation / Judging', date: 'Aug 29 · 12:00 PM', note: 'Judges review the projects.' },
  { label: 'Final Presentations', date: 'Aug 29 · 2:00 PM', note: 'Demo to the judges.' },
  { label: 'Winners Announced', date: 'Aug 29 · 4:00 PM', note: 'The city celebrates.' },
]

export function Timeline() {
  return (
    <section id="timeline" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <SectionLabel>The Route</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-foreground text-balance sm:text-6xl">
            Swing through the <span className="text-primary text-glow-red">schedule.</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            One city. 24 hours. Here&apos;s how 28–29 August 2026 unfolds.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* Desktop: horizontal web thread */}
          <div className="hidden lg:block">
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 40"
              preserveAspectRatio="none"
              className="absolute left-0 top-6 hidden h-10 w-full text-primary/40 xl:block"
              fill="none"
            >
              <motion.path
                d="M0 20 Q 75 4 150 20 T 300 20 T 450 20 T 600 20 T 750 20 T 900 20 T 1050 20 T 1200 20"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeDasharray="2 6"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: 'easeInOut' }}
              />
            </svg>

            <ol className="relative grid grid-cols-4 gap-4 xl:grid-cols-8">
              {STEPS.map((step, i) => (
                <motion.li
                  key={step.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                  className="group flex flex-col items-center text-center"
                >
                  <span className="relative z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary spider-pulse" />
                  <div className="mt-6 w-full rounded-xl border border-border bg-card p-4 transition-colors duration-300 group-hover:border-primary/50">
                    <p className="font-display text-xs font-medium uppercase tracking-widest text-primary">
                      {step.date}
                    </p>
                    <h3 className="mt-2 font-display text-base font-semibold uppercase tracking-wide text-foreground">
                      {step.label}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{step.note}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>

          {/* Mobile / tablet: vertical web thread */}
          <ol className="relative space-y-6 lg:hidden">
            <span
              aria-hidden="true"
              className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-[repeating-linear-gradient(to_bottom,var(--spider-red)_0_3px,transparent_3px_9px)] opacity-50"
            />
            {STEPS.map((step, i) => (
              <motion.li
                key={step.label}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative pl-8"
              >
                <span className="absolute left-0 top-1.5 flex h-3.5 w-3.5 rounded-full bg-primary" />
                <p className="font-display text-xs font-medium uppercase tracking-widest text-primary">
                  {step.date}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold uppercase tracking-wide text-foreground">
                  {step.label}
                </h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{step.note}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
