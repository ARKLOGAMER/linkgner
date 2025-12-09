interface StructuredDataProps {
  type: 'WebApplication' | 'Organization' | 'Person' | 'FAQPage' | 'HowTo'
  data: any
}

export function StructuredData({ type, data }: StructuredDataProps) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

// Pre-built structured data for common pages

export function WebApplicationSchema() {
  return (
    <StructuredData
      type="WebApplication"
      data={{
        name: 'Scify Connect',
        description: 'Modern link-in-bio platform with dynamic QR codes and beautiful profiles',
        url: 'https://connect.scify-tech.com',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: [
          'Custom link-in-bio pages',
          'Dynamic QR code generation',
          'Social media link management',
          'Profile customization',
          'Analytics tracking',
        ],
      }}
    />
  )
}

export function OrganizationSchema() {
  return (
    <StructuredData
      type="Organization"
      data={{
        name: 'Scify Technologies',
        url: 'https://connect.scify-tech.com',
        logo: 'https://connect.scify-tech.com/logo.png',
        description: 'Innovation-driven technology company specializing in IoT, automation, and digital solutions',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Trivandrum',
          addressRegion: 'Kerala',
          addressCountry: 'IN',
        },
        sameAs: [
          'https://www.linkedin.com/company/scify-technologies',
          'https://github.com/scify-tech',
          'https://twitter.com/scifytech',
        ],
      }}
    />
  )
}

export function PersonSchema({ profile }: { profile: any }) {
  return (
    <StructuredData
      type="Person"
      data={{
        name: profile.full_name,
        url: `https://connect.scify-tech.com/${profile.handle}`,
        image: profile.avatar_url,
        jobTitle: profile.role,
        description: profile.bio,
        sameAs: profile.links?.map((link: any) => link.url) || [],
      }}
    />
  )
}

export function FAQSchema({ faqs }: { faqs: Array<{ question: string; answer: string }> }) {
  return (
    <StructuredData
      type="FAQPage"
      data={{
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      }}
    />
  )
}
