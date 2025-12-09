'use client'

import { useEffect, useRef } from 'react'
import QRCode from 'qrcode'

interface QRCodeDisplayProps {
  value: string
  size?: number
  design?: 'squares' | 'dots' | 'rounded' | 'fluid' | 'sharp'
  color?: string
  id?: string
}

export function QRCodeDisplay({ 
  value, 
  size = 256, 
  design = 'squares',
  color = '#000000',
  id 
}: QRCodeDisplayProps) {
  
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Generate QR code data
    QRCode.toDataURL(value, {
      width: size,
      margin: 2,
      color: {
        dark: color,
        light: '#FFFFFF'
      },
      errorCorrectionLevel: 'H'
    }).then(url => {
      const img = new Image()
      img.onload = () => {
        // Clear canvas
        ctx.clearRect(0, 0, size, size)
        
        if (design === 'squares') {
          // Just draw the standard QR code
          ctx.drawImage(img, 0, 0, size, size)
        } else {
          // Draw to get pixel data
          ctx.drawImage(img, 0, 0, size, size)
          const imageData = ctx.getImageData(0, 0, size, size)
          
          // Clear and redraw with custom shapes
          ctx.clearRect(0, 0, size, size)
          ctx.fillStyle = color
          
          // Calculate module size
          const moduleSize = size / 33 // Approximate QR code grid size
          
          for (let y = 0; y < size; y += moduleSize) {
            for (let x = 0; x < size; x += moduleSize) {
              // Check if this pixel is dark
              const pixelIndex = (Math.floor(y) * size + Math.floor(x)) * 4
              const isDark = imageData.data[pixelIndex] < 128
              
              if (isDark) {
                ctx.beginPath()
                
                switch (design) {
                  case 'dots':
                    // Draw circles
                    ctx.arc(x + moduleSize / 2, y + moduleSize / 2, moduleSize / 2.2, 0, Math.PI * 2)
                    break
                  case 'rounded':
                    // Draw rounded rectangles
                    drawRoundedRect(ctx, x, y, moduleSize * 0.95, moduleSize * 0.95, moduleSize * 0.25)
                    break
                  case 'fluid':
                    // Draw very rounded shapes
                    ctx.arc(x + moduleSize / 2, y + moduleSize / 2, moduleSize / 2.5, 0, Math.PI * 2)
                    break
                  case 'sharp':
                    // Draw small squares with tiny radius
                    drawRoundedRect(ctx, x, y, moduleSize * 0.9, moduleSize * 0.9, moduleSize * 0.1)
                    break
                }
                
                ctx.fill()
              }
            }
          }
        }
      }
      img.src = url
    })
  }, [value, size, design, color])

  return (
    <canvas 
      ref={canvasRef} 
      id={id}
      width={size} 
      height={size}
      style={{ 
        width: size, 
        height: size,
        borderRadius: design === 'rounded' ? '8px' : '0'
      }}
    />
  )
}

// Helper function to draw rounded rectangles
function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

export const qrDesigns = [
  { value: 'squares', label: 'Classic Squares', emoji: '⬛', description: 'Traditional QR code style' },
  { value: 'dots', label: 'Dots', emoji: '⚫', description: 'Modern circular dots' },
  { value: 'rounded', label: 'Rounded', emoji: '🔲', description: 'Soft rounded corners' },
  { value: 'fluid', label: 'Fluid', emoji: '💧', description: 'Organic flowing shapes' },
  { value: 'sharp', label: 'Sharp', emoji: '◆', description: 'Angular diamond style' },
]

export const qrColors = [
  { value: '#000000', label: 'Black', hex: '#000000' },
  { value: '#1e40af', label: 'Blue', hex: '#1e40af' },
  { value: '#7c3aed', label: 'Purple', hex: '#7c3aed' },
  { value: '#dc2626', label: 'Red', hex: '#dc2626' },
  { value: '#059669', label: 'Green', hex: '#059669' },
  { value: '#ea580c', label: 'Orange', hex: '#ea580c' },
  { value: '#0891b2', label: 'Cyan', hex: '#0891b2' },
  { value: '#db2777', label: 'Pink', hex: '#db2777' },
  { value: '#65a30d', label: 'Lime', hex: '#65a30d' },
  { value: '#4338ca', label: 'Indigo', hex: '#4338ca' },
]
