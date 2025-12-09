'use client'

import { useState } from 'react'
import { QRCodeDisplay, qrDesigns, qrColors } from '@/components/ui/qr-code-display'

interface QRCodeGeneratorProps {
  url: string
  handle: string
}

export function QRCodeGenerator({ url, handle }: QRCodeGeneratorProps) {
  const [showQR, setShowQR] = useState(false)
  const [design, setDesign] = useState<'squares' | 'dots' | 'rounded' | 'fluid' | 'sharp'>('squares')
  const [color, setColor] = useState('#000000')

  const downloadQR = () => {
    const svg = document.getElementById('profile-qr-code')
    if (!svg) return

    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()

    canvas.width = 1000
    canvas.height = 1000

    img.onload = () => {
      ctx?.drawImage(img, 0, 0, 1000, 1000)
      const pngFile = canvas.toDataURL('image/png')
      const downloadLink = document.createElement('a')
      downloadLink.download = `${handle}-qr-code.png`
      downloadLink.href = pngFile
      downloadLink.click()
    }

    img.src = 'data:image/svg+xml;base64,' + btoa(svgData)
  }

  return (
    <div>
      <button
        onClick={() => setShowQR(!showQR)}
        className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition border border-white/20"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
        QR Code
      </button>

      {showQR && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowQR(false)}>
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-black">Your QR Code</h3>
              <button onClick={() => setShowQR(false)} className="text-gray-500 hover:text-black">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="bg-gray-50 p-6 rounded-2xl mb-6 flex justify-center">
              <QRCodeDisplay
                id="profile-qr-code"
                value={url}
                size={256}
                design={design}
                color={color}
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Design Style</label>
              <div className="grid grid-cols-3 gap-2">
                {qrDesigns.map((d) => (
                  <button
                    key={d.value}
                    onClick={() => setDesign(d.value as any)}
                    className={`p-3 border-2 rounded-lg transition text-center ${
                      design === d.value 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-xl mb-1">{d.emoji}</div>
                    <div className="text-xs font-medium">{d.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">Color</label>
              <div className="grid grid-cols-5 gap-2">
                {qrColors.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setColor(c.value)}
                    className={`p-2 border-2 rounded-lg transition ${
                      color === c.value 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    title={c.label}
                  >
                    <div 
                      className="w-full h-8 rounded-md" 
                      style={{ backgroundColor: c.value }}
                    ></div>
                  </button>
                ))}
              </div>
            </div>

            <p className="text-sm text-gray-600 mb-4 text-center">
              Scan this code to visit your profile
            </p>

            <button
              onClick={downloadQR}
              className="w-full bg-black text-white py-3 px-4 rounded-xl hover:bg-gray-800 transition font-semibold"
            >
              Download QR Code
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
