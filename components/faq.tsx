'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionLabel } from '@/components/section-label'
import { CornerWeb } from '@/components/web-pattern'

const FAQS = [
  {
    q: 'Who can participate?',
    a: 'Any currently enrolled student — undergraduate or postgraduate — from any discipline. Cross-disciplinary teams are strongly encouraged.',
  },
  {
    q: 'What technologies can we use?',
    a: 'Anything you like. Use any language, framework, API, or hardware. The only rule is that the core work must be built during the hackathon window.',
  },
  {
    q: 'Is the hackathon online or offline?',
    a: 'It runs as a hybrid event. The 24-hour build and final presentations happen on-site on 28–29 August 2026, while registration and check-in are handled online.',
  },
  {
    q: 'How many members can be in a team?',
    a: 'Teams can have 2 to 4 members. Solo builders can register and we will help match you with a crew before the build begins.',
  },
  {
    q: 'What are the judging criteria?',
    a: 'Projects are scored on innovation, technical execution, real-world impact, and the quality of your final demo. Each track has a specialist judge.',
  },
  {
    q: 'Are beginners allowed?',
    a: 'Absolutely. Mentors are on-site throughout, and we run beginner-friendly workshops on day one to get everyone up to speed.',
  },
]

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="font-display text-lg font-semibold uppercase tracking-wide text-foreground transition-colors duration-200 hover:text-primary">
          {q}
        </span>
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
            open ? 'rotate-45 border-primary bg-primary text-primary-foreground' : 'border-border text-primary'
          }`}
        >
          <Plus className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-6 leading-relaxed text-muted-foreground">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="relative overflow-hidden py-24 sm:py-32">
      <CornerWeb origin="bottom-right" className="bottom-0 right-0 opacity-40" />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="text-center">
          <SectionLabel className="justify-center before:hidden">Questions</SectionLabel>
          <h2 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-foreground text-balance sm:text-5xl">
            Untangle the <span className="text-primary text-glow-red">web.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          {FAQS.map((item, i) => (
            <FaqItem
              key={item.q}
              q={item.q}
              a={item.a}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  )
}
