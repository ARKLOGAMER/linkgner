import { FAQSchema } from '@/components/structured-data'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'What is Scify Connect?',
    answer: 'Scify Connect is a modern link-in-bio platform that helps you create a personalized landing page with all your social links, dynamic QR codes, and a beautiful profile. Perfect for social media profiles, business cards, and personal branding.',
  },
  {
    question: 'How do dynamic QR codes work?',
    answer: 'Dynamic QR codes allow you to change the destination URL without reprinting the code. This means you can update where your QR code points to anytime, making them perfect for marketing campaigns, business cards, and events.',
  },
  {
    question: 'What QR code designs are available?',
    answer: 'We offer 5 unique QR code designs (Classic Squares, Dots, Rounded, Fluid, and Sharp) in 10 different colors, giving you 50 possible combinations to match your brand.',
  },
  {
    question: 'Is Scify Connect free?',
    answer: 'Yes! Scify Connect is currently free to use. You can create your profile, add unlimited links, and generate as many QR codes as you need.',
  },
  {
    question: 'Can I customize my profile URL?',
    answer: 'Absolutely! You can choose your own custom handle (e.g., connect.scify-tech.com/yourname) to create a memorable and professional link.',
  },
  {
    question: 'How do I add social media links?',
    answer: 'Simply go to your dashboard, click "Manage Links," and add your social media URLs. You can add unlimited links, reorder them, and toggle their visibility.',
  },
  {
    question: 'Can I track my profile views?',
    answer: 'Yes! We provide analytics to track profile views, link clicks, and QR code scans, helping you understand your audience better.',
  },
  {
    question: 'How do I download my QR code?',
    answer: 'Go to the QR Codes section in your dashboard, create or select a QR code, and click the "Download" button to save it as a high-quality PNG image (1000x1000px).',
  },
  {
    question: 'Can I use Scify Connect for my business?',
    answer: 'Yes! Scify Connect is perfect for businesses, freelancers, creators, and professionals who want to consolidate their online presence in one place.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We use industry-standard security practices including encrypted connections (HTTPS), secure authentication, and row-level security in our database.',
  },
]

export default function FAQPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      
      <div className="min-h-screen bg-gradient-to-br from-[#2D3436] via-[#1e2426] to-[#2D3436] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-[#F5F3EF] mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-[#B2BEC3] text-xl">
              Everything you need to know about Scify Connect
            </p>
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-[#F5F3EF] rounded-2xl shadow-lg hover:shadow-2xl transition-all"
              >
                <summary className="flex justify-between items-center cursor-pointer p-6 font-semibold text-lg text-[#2D3436]">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
                </summary>
                <div className="px-6 pb-6 text-[#636E72]">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-bold text-[#F5F3EF] mb-4">
              Still have questions?
            </h2>
            <p className="text-[#B2BEC3] mb-6">
              We're here to help! Get in touch with our team.
            </p>
            <a
              href="/login"
              className="inline-block bg-[#F5F3EF] text-[#2D3436] px-8 py-3 rounded-xl hover:bg-white transition font-semibold shadow-lg hover:shadow-2xl hover:scale-105"
            >
              Get Started Free
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

export const metadata = {
  title: 'FAQ - Scify Connect | Frequently Asked Questions',
  description: 'Find answers to common questions about Scify Connect, our link-in-bio platform, dynamic QR codes, and features.',
  openGraph: {
    title: 'Frequently Asked Questions - Scify Connect',
    description: 'Everything you need to know about Scify Connect',
  },
}
