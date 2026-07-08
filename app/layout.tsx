import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'All Aks — Un experto te enseña el camino',
  description: 'Seminarios online con expertos reales. Aprendé de quienes ya lograron lo que vos querés lograr.',
  keywords: 'seminarios online, expertos, aprendizaje, nutrición, empleo, ventas, inmobiliario',
  openGraph: {
    title: 'All Aks — Un experto te enseña el camino',
    description: 'Aprendé de quienes ya lo lograron. Seminarios online con expertos reales.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body>{children}</body>
    </html>
  )
}
