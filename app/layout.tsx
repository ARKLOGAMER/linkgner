import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import './qr-styles.css'
import { WebApplicationSchema, OrganizationSchema } from '@/components/structured-data'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Scify Connect - Modern Link-in-Bio Platform with Dynamic QR Codes',
  description: 'Create your personalized link-in-bio page with dynamic QR codes, social links, and beautiful profiles. Free, fast, and easy to use.',
  keywords: ['link in bio', 'QR code generator', 'social media links', 'digital business card', 'personal branding'],
  authors: [{ name: 'Scify Technologies' }],
  creator: 'Scify Technologies',
  publisher: 'Scify Technologies',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://connect.scify-tech.com',
    title: 'Scify Connect - Modern Link-in-Bio Platform',
    description: 'Create your personalized link-in-bio page with dynamic QR codes',
    siteName: 'Scify Connect',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scify Connect - Modern Link-in-Bio Platform',
    description: 'Create your personalized link-in-bio page with dynamic QR codes',
    creator: '@scifytech',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <WebApplicationSchema />
        <OrganizationSchema />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
