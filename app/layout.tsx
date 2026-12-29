import type { Metadata } from 'next'
import type { ReactNode } from 'react'
export const metadata: Metadata = { title: 'ASTRA Trading AI PRO', description: 'Trading automatise par IA' }
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-black text-white">{children}</body>
    </html>
  )
}
