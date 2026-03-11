import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Performative 3D - Pakistan\'s First 3D Printing Brand',
  description: 'Professional 3D printing services in Islamabad, Pakistan. Custom prints, filaments, and modeling. PKR 20/gram.',
  keywords: ['3D printing Pakistan', '3D print Islamabad', 'custom 3D print', 'PLA filament', '3D printing service'],
  openGraph: {
    title: 'Performative 3D - Pakistan\'s First 3D Printing Brand',
    description: 'Professional 3D printing services in Islamabad, Pakistan',
    url: 'https://performative3d.com',
    siteName: 'Performative 3D',
    locale: 'en_PK',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
