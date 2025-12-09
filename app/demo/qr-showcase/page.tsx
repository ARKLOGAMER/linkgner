'use client'

import { QRCodeDisplay, qrDesigns, qrColors } from '@/components/ui/qr-code-display'
import { QRCodeAdvanced, gradientPresets } from '@/components/ui/qr-code-advanced'

export default function QRShowcase() {
  const demoUrl = 'https://connect.scify-tech.com/demo'

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2D3436] via-[#1e2426] to-[#2D3436] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#F5F3EF] mb-4">QR Code Design Showcase</h1>
          <p className="text-[#B2BEC3] text-lg">Explore all available QR code styles and colors</p>
        </div>

        {/* Design Styles */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#F5F3EF] mb-6">Design Styles</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {qrDesigns.map((design) => (
              <div key={design.value} className="bg-[#F5F3EF] rounded-xl p-6 text-center">
                <div className="text-3xl mb-3">{design.emoji}</div>
                <h3 className="font-bold text-lg mb-2">{design.label}</h3>
                <p className="text-sm text-gray-600 mb-4">{design.description}</p>
                <div className="flex justify-center">
                  <QRCodeDisplay
                    value={demoUrl}
                    size={150}
                    design={design.value as any}
                    color="#000000"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Color Options */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#F5F3EF] mb-6">Color Variations</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {qrColors.map((colorOption) => (
              <div key={colorOption.value} className="bg-[#F5F3EF] rounded-xl p-6 text-center">
                <div 
                  className="w-12 h-12 rounded-full mx-auto mb-3 shadow-lg" 
                  style={{ backgroundColor: colorOption.value }}
                ></div>
                <h3 className="font-bold mb-4">{colorOption.label}</h3>
                <div className="flex justify-center">
                  <QRCodeDisplay
                    value={demoUrl}
                    size={120}
                    design="dots"
                    color={colorOption.value}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Gradient Styles */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-[#F5F3EF] mb-6">Gradient Designs</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gradientPresets.map((preset) => (
              <div key={preset.name} className="bg-[#F5F3EF] rounded-xl p-6 text-center">
                <div 
                  className="h-12 rounded-lg mx-auto mb-3 shadow-lg"
                  style={{ 
                    background: `linear-gradient(135deg, ${preset.start}, ${preset.end})` 
                  }}
                ></div>
                <h3 className="font-bold mb-4">{preset.name}</h3>
                <div className="flex justify-center">
                  <QRCodeAdvanced
                    value={demoUrl}
                    size={150}
                    design="rounded"
                    colorType="gradient"
                    gradientStart={preset.start}
                    gradientEnd={preset.end}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Combined Examples */}
        <section>
          <h2 className="text-2xl font-bold text-[#F5F3EF] mb-6">Design Combinations</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#F5F3EF] rounded-xl p-6 text-center">
              <h3 className="font-bold mb-4">Classic Black</h3>
              <div className="flex justify-center">
                <QRCodeDisplay
                  value={demoUrl}
                  size={150}
                  design="squares"
                  color="#000000"
                />
              </div>
            </div>

            <div className="bg-[#F5F3EF] rounded-xl p-6 text-center">
              <h3 className="font-bold mb-4">Blue Dots</h3>
              <div className="flex justify-center">
                <QRCodeDisplay
                  value={demoUrl}
                  size={150}
                  design="dots"
                  color="#1e40af"
                />
              </div>
            </div>

            <div className="bg-[#F5F3EF] rounded-xl p-6 text-center">
              <h3 className="font-bold mb-4">Purple Rounded</h3>
              <div className="flex justify-center">
                <QRCodeDisplay
                  value={demoUrl}
                  size={150}
                  design="rounded"
                  color="#7c3aed"
                />
              </div>
            </div>

            <div className="bg-[#F5F3EF] rounded-xl p-6 text-center">
              <h3 className="font-bold mb-4">Green Fluid</h3>
              <div className="flex justify-center">
                <QRCodeDisplay
                  value={demoUrl}
                  size={150}
                  design="fluid"
                  color="#059669"
                />
              </div>
            </div>

            <div className="bg-[#F5F3EF] rounded-xl p-6 text-center">
              <h3 className="font-bold mb-4">Red Sharp</h3>
              <div className="flex justify-center">
                <QRCodeDisplay
                  value={demoUrl}
                  size={150}
                  design="sharp"
                  color="#dc2626"
                />
              </div>
            </div>

            <div className="bg-[#F5F3EF] rounded-xl p-6 text-center">
              <h3 className="font-bold mb-4">Ocean Gradient</h3>
              <div className="flex justify-center">
                <QRCodeAdvanced
                  value={demoUrl}
                  size={150}
                  design="dots"
                  colorType="gradient"
                  gradientStart="#0891b2"
                  gradientEnd="#1e40af"
                />
              </div>
            </div>

            <div className="bg-[#F5F3EF] rounded-xl p-6 text-center">
              <h3 className="font-bold mb-4">Sunset Gradient</h3>
              <div className="flex justify-center">
                <QRCodeAdvanced
                  value={demoUrl}
                  size={150}
                  design="rounded"
                  colorType="gradient"
                  gradientStart="#ea580c"
                  gradientEnd="#dc2626"
                />
              </div>
            </div>

            <div className="bg-[#F5F3EF] rounded-xl p-6 text-center">
              <h3 className="font-bold mb-4">Purple Haze</h3>
              <div className="flex justify-center">
                <QRCodeAdvanced
                  value={demoUrl}
                  size={150}
                  design="fluid"
                  colorType="gradient"
                  gradientStart="#7c3aed"
                  gradientEnd="#db2777"
                />
              </div>
            </div>
          </div>
        </section>

        <div className="text-center mt-12">
          <a 
            href="/dashboard/qr-codes" 
            className="inline-block bg-[#F5F3EF] text-[#2D3436] px-8 py-3 rounded-xl font-semibold hover:bg-white transition"
          >
            Create Your Own QR Code
          </a>
        </div>
      </div>
    </div>
  )
}
