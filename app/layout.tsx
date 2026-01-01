import './globals.css'
import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Christian Koffi - Transformation Digitale & IA en Afrique',
  description: 'Expert en transformation digitale, intelligence artificielle et data science. Spécialisé dans les projets de transformation en Afrique francophone.',
  keywords: ['transformation digitale', 'intelligence artificielle', 'data science', 'Côte d\'Ivoire', 'Afrique', 'consulting', 'formation'],
  authors: [{ name: 'Christian Koffi' }],
  openGraph: {
    title: 'Christian Koffi - Transformation Digitale & IA',
    description: 'Expert en transformation digitale et intelligence artificielle pour l\'Afrique francophone',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body>
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
