'use client'

import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { WebField } from '@/components/web-pattern'

export function FinalCta() {
  return (
    <section
      id="register"
      className="relative overflow-hidden bg-night py-28 sm:py-36"
    >
      <WebField className="text-primary/30 opacity-70" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[150px]"
      />
      {/* fade edges into darkness */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,var(--night)_85%)]"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-foreground text-balance sm:text-6xl lg:text-7xl"
        >
          Your web. Your code.
          <br />
          <span className="text-primary text-glow-red">Your city.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty"
        >
          Ready to build something that matters? Grab your crew and take the leap. A 24-hour
          hackathon on 28–29 August 2026.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="/register"
            className="group relative inline-flex items-center gap-2.5 rounded-md bg-primary px-9 py-4 font-display text-base font-semibold uppercase tracking-widest text-primary-foreground transition-all duration-300 hover:brightness-110 spider-pulse"
          >
            Enter the Hackathon
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
