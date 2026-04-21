import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Auto61',
  description: 'Auto61 - Fahrzeugplattform für Händler und Privatkunden',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}
