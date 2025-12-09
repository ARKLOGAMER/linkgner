'use client'

import { useEffect, useRef } from 'react'
import QRCode from 'qrcode'

interface QRCodeAdvancedProps {
  value: string
  size?: number
  design?: 'squares' | 'dots' | 'rounded' | 'fluid' | 'sharp'
  colorType?: 'solid' | 'gradient'
  color?: string
  gradientStart?: string
  gradientEnd?: string
  id?: string
  logo?: string
}

export function QRCodeAdvanced({ 
  value, 
  size = 256, 
  design = 'squares',
  colorType = 'solid',
  color = '#000000',
  gradientStart = '#000000',
  gradientEnd = '#4338ca',
  id,
  logo
}: QRCodeAdvancedProps) {
  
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
        ctx.clearRect(0, 0, size, size)
        
        if (design === 'squares' && colorType === 'solid') {
          ctx.drawImage(img, 0, 0, size, size)
        } else {
          // Draw to get pixel data
          ctx.drawImage(img, 0, 0, size, size)
          const imageData = ctx.getImageData(0, 0, size, size)
          
          // Clear and redraw with custom shapes
          ctx.clearRect(0, 0, size, size)
          
          // Create gradient if needed
          if (colorType === 'gradient') {
            const gradient = ctx.createLinearGradient(0, 0, size, size)
            gradient.addColorStop(0, gradientStart)
            gradient.addColorStop(1, gradientEnd)
            ctx.fillStyle = gradient
          } else {
            ctx.fillStyle = color
          }
          
          // Calculate module size
          const moduleSize = size / 33
          
          for (let y = 0; y < size; y += moduleSize) {
            for (let x = 0; x < size; x += moduleSize) {
              const pixelIndex = (Math.floor(y) * size + Math.floor(x)) * 4
              const isDark = imageData.data[pixelIndex] < 128
              
              if (isDark) {
                ctx.beginPath()
                
                switch (design) {
                  case 'dots':
                    ctx.arc(x + moduleSize / 2, y + moduleSize / 2, moduleSize / 2.2, 0, Math.PI * 2)
                    break
                  case 'rounded':
                    drawRoundedRect(ctx, x, y, moduleSize * 0.95, moduleSize * 0.95, moduleSize * 0.25)
                    break
                  case 'fluid':
                    ctx.arc(x + moduleSize / 2, y + moduleSize / 2, moduleSize / 2.5, 0, Math.PI * 2)
                    break
                  case 'sharp':
                    drawRoundedRect(ctx, x, y, moduleSize * 0.9, moduleSize * 0.9, moduleSize * 0.1)
                    break
                  default:
                    ctx.rect(x, y, moduleSize * 0.95, moduleSize * 0.95)
                }
                
                ctx.fill()
              }
            }
          }
        }

        // Add logo if provided
        if (logo) {
          const logoImg = new Image()
          logoImg.onload = () => {
            const logoSize = size * 0.15
            const logoX = (size - logoSize) / 2
            const logoY = (size - logoSize) / 2
            
            // Draw white background for logo
            ctx.fillStyle = '#FFFFFF'
            ctx.fillRect(logoX - 5, logoY - 5, logoSize + 10, logoSize + 10)
            
            // Draw logo
            ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize)
          }
          logoImg.src = logo
        }
      }
      img.src = url
    })
  }, [value, size, design, color, colorType, gradientStart, gradientEnd, logo])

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

export const gradientPresets = [
  { name: 'Ocean', start: '#0891b2', end: '#1e40af' },
  { name: 'Sunset', start: '#ea580c', end: '#dc2626' },
  { name: 'Forest', start: '#65a30d', end: '#059669' },
  { name: 'Purple Haze', start: '#7c3aed', end: '#db2777' },
  { name: 'Night', start: '#1e40af', end: '#4338ca' },
  { name: 'Fire', start: '#dc2626', end: '#ea580c' },
]
