import Head from 'next/head'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: 'website' | 'profile' | 'article'
  handle?: string
}

export function SEOHead({
  title = 'Scify Connect - Your Link-in-Bio Platform',
  description = 'Create your personalized link-in-bio page with dynamic QR codes, social links, and beautiful profiles.',
  image = '/og-image.png',
  url,
  type = 'website',
  handle,
}: SEOProps) {
  const fullTitle = handle ? `${handle} | Scify Connect` : title
  const fullUrl = url || (typeof window !== 'undefined' ? window.location.href : 'https://connect.scify-tech.com')

  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullUrl} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />

      {/* Additional Meta Tags */}
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="theme-color" content="#2D3436" />
      <link rel="canonical" href={fullUrl} />
    </Head>
  )
}

// Metadata for Next.js 13+ App Router
export function generateMetadata({
  title = 'Scify Connect',
  description = 'Create your personalized link-in-bio page',
  handle,
}: Partial<SEOProps>) {
  return {
    title: handle ? `${handle} | Scify Connect` : title,
    description,
    openGraph: {
      title: handle ? `${handle} | Scify Connect` : title,
      description,
      type: 'website',
      images: ['/og-image.png'],
    },
    twitter: {
      card: 'summary_large_image',
      title: handle ? `${handle} | Scify Connect` : title,
      description,
      images: ['/og-image.png'],
    },
  }
}
