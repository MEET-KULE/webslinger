import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Oswald } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'WEBSLINGER HACK — Build. Climb. Create.',
  description:
    'A futuristic student hackathon where bold ideas turn into real-world solutions. Register now and build something that matters.',
  generator: 'v0.app',
  keywords: ['hackathon', 'student hackathon', 'coding', 'web development', 'AI', 'innovation'],
  openGraph: {
    title: 'WEBSLINGER HACK — Build. Climb. Create.',
    description: 'Where bold ideas turn into real-world solutions.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0b12',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${oswald.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
