import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const poppins = Poppins({
  weight: ['600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  title: 'HoyMismo AutoTransport - Transporte de Autos Rápido y Seguro',
  description: 'Transportamos tu vehículo a cualquier parte de USA y México con garantía total. Servicio profesional, rastreo GPS 24/7 y los mejores precios del mercado.',
  keywords: 'transporte de autos, car shipping, auto transport, transporte de vehículos, USA, México',
  openGraph: {
    title: 'HoyMismo AutoTransport',
    description: 'Transporte de Autos Profesional USA-México',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} ${poppins.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
