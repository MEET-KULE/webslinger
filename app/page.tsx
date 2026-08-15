import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Tracks } from '@/components/tracks'
import { Timeline } from '@/components/timeline'
import { Rules } from '@/components/rules'
import { Prizes } from '@/components/prizes'
import { Mentors } from '@/components/mentors'
import { Sponsors } from '@/components/sponsors'
import { Faq } from '@/components/faq'
import { FinalCta } from '@/components/final-cta'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main className="relative min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Tracks />
      <Timeline />
      <Rules />
      <Prizes />
      <Mentors />
      <Sponsors />
      <Faq />
      <FinalCta />
      <Footer />
    </main>
  )
}
