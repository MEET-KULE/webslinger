import type { Metadata } from 'next'
import { CalendarDays, Clock, ArrowLeft } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CornerWeb } from '@/components/web-pattern'

export const metadata: Metadata = {
  title: 'Register — WEBSLINGER HACK',
  description:
    'Register for Webslinger Hack, a 24-hour student hackathon on 28–29 August 2026. Suit up and secure your spot.',
}

export default function RegisterPage() {
  return (
    <main className="relative min-h-screen bg-background">
      <Navbar />

      <section className="relative overflow-hidden bg-gradient-to-b from-night via-background to-background pb-20 pt-32 sm:pt-36">
        {/* Atmospheric glows */}
        <div
          aria-hidden="true"
          className="absolute -left-20 top-16 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="absolute right-0 top-24 h-[26rem] w-[26rem] rounded-full bg-accent/15 blur-[130px]"
        />
        <CornerWeb origin="top-left" className="left-0 top-16 opacity-60" />
        <CornerWeb origin="top-right" className="right-0 top-16 opacity-40" />

        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
          <a
            href="/"
            className="inline-flex items-center gap-2 font-display text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </a>

          <div className="mt-8 max-w-2xl">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span className="font-display text-xs font-medium uppercase tracking-[0.3em] text-foreground">
                Registration Open
              </span>
            </span>

            <h1 className="mt-6 font-display text-5xl font-bold uppercase leading-[0.92] tracking-tight text-foreground text-balance sm:text-6xl lg:text-7xl">
              Secure your <span className="text-primary text-glow-red">spot.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty">
              Suit up for a 24-hour build. Fill out the form below to lock in your place — solo or
              with your crew.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 font-display text-sm font-medium uppercase tracking-wider text-foreground">
                <CalendarDays className="h-4 w-4 text-primary" />
                28–29 August 2026
              </span>
              <span className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-4 py-2 font-display text-sm font-medium uppercase tracking-wider text-foreground">
                <Clock className="h-4 w-4 text-primary" />
                24 Hours
              </span>
            </div>
          </div>

          {/* Embedded registration form */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card glow-red">
            <div className="flex items-center justify-between gap-3 border-b border-border bg-secondary/50 px-5 py-3">
              <span className="font-display text-sm font-semibold uppercase tracking-widest text-foreground">
                Registration Form
              </span>
              <a
                href="https://forms.gle/Kf7XYj6QKkEpXo599"
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xs font-medium uppercase tracking-widest text-primary transition-colors hover:text-foreground"
              >
                Open in new tab
              </a>
            </div>
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSeYealJYHRESwoXhOPu9mueMOWxpmmdj-CJU-NYT0wMaugciw/viewform?embedded=true"
              title="Webslinger Hack registration form"
              className="h-[70vh] min-h-[640px] w-full bg-background"
              loading="lazy"
            >
              Loading…
            </iframe>
          </div>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            Having trouble with the embedded form?{' '}
            <a
              href="https://forms.gle/Kf7XYj6QKkEpXo599"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              Open it in a new tab
            </a>
            .
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
