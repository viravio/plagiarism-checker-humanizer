import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Plagiarism Checker & AI Humanizer',
  description: 'Detect plagiarism, identify AI-generated content, and humanize text',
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
