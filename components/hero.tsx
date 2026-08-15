'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { CornerWeb } from '@/components/web-pattern'

function Skyline() {
  // Abstract skyscraper silhouette — original geometry, not a real skyline.
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 320"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-x-0 bottom-0 h-[45vh] w-full text-night"
      fill="currentColor"
    >
      <g opacity="0.9">
        <rect x="0" y="180" width="90" height="140" />
        <rect x="70" y="120" width="70" height="200" />
        <rect x="150" y="200" width="60" height="120" />
        <rect x="205" y="90" width="80" height="230" />
        <rect x="285" y="160" width="55" height="160" />
        <rect x="340" y="210" width="90" height="110" />
        <rect x="430" y="130" width="66" height="190" />
        <rect x="500" y="70" width="74" height="250" />
        <rect x="580" y="180" width="60" height="140" />
        <rect x="640" y="40" width="90" height="280" />
        <rect x="735" y="150" width="64" height="170" />
        <rect x="800" y="200" width="80" height="120" />
        <rect x="885" y="110" width="70" height="210" />
        <rect x="960" y="60" width="84" height="260" />
        <rect x="1050" y="170" width="60" height="150" />
        <rect x="1110" y="120" width="76" height="200" />
        <rect x="1190" y="200" width="66" height="120" />
        <rect x="1255" y="90" width="80" height="230" />
        <rect x="1340" y="160" width="100" height="160" />
      </g>
      {/* window specks */}
      <g fill="oklch(0.62 0.17 250)" opacity="0.5">
        {Array.from({ length: 60 }, (_, i) => (
          <rect
            key={i}
            x={30 + (i * 137) % 1400}
            y={110 + ((i * 53) % 180)}
            width="3"
            height="4"
            opacity={(i % 5) / 6 + 0.2}
          />
        ))}
      </g>
    </svg>
  )
}

function Particles() {
  const dots = Array.from({ length: 22 })
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const left = (i * 47) % 100
        const size = (i % 3) + 1
        const delay = (i % 7) * 0.9
        const duration = 6 + (i % 5)
        return (
          <span
            key={i}
            className="absolute rounded-full bg-primary/50"
            style={{
              left: `${left}%`,
              bottom: `${(i * 13) % 60}%`,
              width: size,
              height: size,
              animation: `drift ${duration}s ${delay}s ease-in-out infinite`,
            }}
          />
        )
      })}
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yFigure = useTransform(scrollYProgress, [0, 1], [0, 120])
  const ySkyline = useTransform(scrollYProgress, [0, 1], [0, 60])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-b from-night via-background to-background"
    >
      {/* Atmospheric glows */}
      <div
        aria-hidden="true"
        className="absolute -left-20 top-24 h-[32rem] w-[32rem] rounded-full bg-primary/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute right-0 top-40 h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-[130px]"
      />

      <CornerWeb origin="top-left" className="left-0 top-16 opacity-70" />
      <CornerWeb origin="top-right" className="right-0 top-16 opacity-50" />

      <motion.div style={{ y: ySkyline }} className="absolute inset-0">
        <Skyline />
      </motion.div>

      <Particles />

      {/* Superhero silhouette */}
      <motion.div
        style={{ y: yFigure, opacity }}
        className="pointer-events-none absolute right-0 top-1/2 hidden h-[70%] w-[55%] -translate-y-1/2 mix-blend-screen md:block lg:h-[92%] lg:w-[52%]"
      >
        <div className="relative h-full w-full">
          <Image
            src="/hero-web-slinger.png"
            alt=""
            fill
            priority
            unoptimized
            sizes="55vw"
            aria-hidden="true"
            className="object-contain object-center"
          />
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 sm:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="font-display text-xs font-medium uppercase tracking-[0.3em] text-foreground">
              24 HRS · 28–29 AUG 2026 · REGISTRATION OPEN
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-6xl font-bold uppercase leading-[0.92] tracking-tight text-foreground sm:text-7xl lg:text-8xl"
          >
            Build.
            <br />
            Climb.
            <br />
            <span className="text-primary text-glow-red">Create.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground text-pretty"
          >
            Where bold ideas turn into real-world solutions. Suit up, scale the skyline, and ship
            something the whole city will feel.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="/register"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-all duration-300 hover:glow-red hover:brightness-110"
            >
              Register Now
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#tracks"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-background/40 px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-widest text-foreground backdrop-blur transition-colors duration-300 hover:border-accent hover:text-accent"
            >
              Explore Hackathon
            </a>
          </motion.div>
        </div>
      </div>

      {/* fade to next section */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent"
      />
    </section>
  )
}
