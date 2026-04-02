import type { Metadata } from 'next'
import { Providers } from '@/app/providers/mantine-provider'

export const metadata: Metadata = {
  title: 'Mini Course Tracker',
  description: 'Learning Next.js + Zustand + Mantine',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}