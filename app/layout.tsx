import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Premium SaaS - Transform Your Business',
  description: 'The ultimate SaaS solution for modern businesses',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

