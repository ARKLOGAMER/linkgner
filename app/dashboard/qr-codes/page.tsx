'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { getCurrentUser } from '@/lib/auth'
import { QRCodeDisplay, qrDesigns, qrColors } from '@/components/ui/qr-code-display'

interface QRCode {
  id: string
  short_code: string
  redirect_url: string
  title: string
  design: 'squares' | 'dots' | 'rounded' | 'fluid' | 'sharp'
  color: string
  scan_count: number
  is_active: boolean
  created_at: string
}

export default function QRCodesManager() {
  const router = useRouter()
  const [qrCodes, setQrCodes] = useState<QRCode[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingQR, setEditingQR] = useState<QRCode | null>(null)
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    redirect_url: '',
    design: 'squares' as 'squares' | 'dots' | 'rounded' | 'fluid' | 'sharp',
    color: '#000000',
  })

  useEffect(() => {
    loadQRCodes()
  }, [])

  const loadQRCodes = async () => {
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/')
        return
      }

      const { data, error } = await supabase
        .from('qr_codes')
        .select('*')
        .eq('profile_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error
      setQrCodes(data || [])
    } catch (error) {
      console.error('Error loading QR codes:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage('')

    try {
      const user = await getCurrentUser()
      if (!user) throw new Error('Not authenticated')

      if (editingQR) {
        // Update existing QR code
        const { error } = await supabase
          .from('qr_codes')
          .update({
            title: formData.title,
            redirect_url: formData.redirect_url,
            design: formData.design,
            color: formData.color,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingQR.id)

        if (error) throw error
        setMessage('QR code updated!')
      } else {
        // Create new QR code
        const shortCode = Math.random().toString(36).substring(2, 8).toUpperCase()

        const { error } = await supabase
          .from('qr_codes')
          .insert({
            profile_id: user.id,
            short_code: shortCode,
            title: formData.title,
            redirect_url: formData.redirect_url,
            design: formData.design,
            color: formData.color,
          })

        if (error) throw error
        setMessage('QR code created!')
      }

      setFormData({ title: '', redirect_url: '', design: 'squares', color: '#000000' })
      setShowForm(false)
      setEditingQR(null)
      loadQRCodes()
      setTimeout(() => setMessage(''), 3000)
    } catch (error: any) {
      setMessage('Error: ' + error.message)
    }
  }

  const downloadQR = (code: string, title: string) => {
    const svg = document.getElementById(`qr-${code}`)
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
      downloadLink.download = `${title || code}-qr.png`
      downloadLink.href = pngFile
      downloadLink.click()
    }

    img.src = 'data:image/svg+xml;base64,' + btoa(svgData)
  }

  const toggleActive = async (qr: QRCode) => {
    try {
      const { error } = await supabase
        .from('qr_codes')
        .update({ is_active: !qr.is_active })
        .eq('id', qr.id)

      if (error) throw error
      loadQRCodes()
    } catch (error: any) {
      setMessage('Error: ' + error.message)
    }
  }

  const deleteQR = async (id: string) => {
    if (!confirm('Delete this QR code? This cannot be undone.')) return

    try {
      const { error } = await supabase
        .from('qr_codes')
        .delete()
        .eq('id', id)

      if (error) throw error
      setMessage('QR code deleted!')
      loadQRCodes()
      setTimeout(() => setMessage(''), 3000)
    } catch (error: any) {
      setMessage('Error: ' + error.message)
    }
  }

  const startEdit = (qr: QRCode) => {
    setEditingQR(qr)
    setFormData({
      title: qr.title,
      redirect_url: qr.redirect_url,
      design: qr.design,
      color: qr.color,
    })
    setShowForm(true)
  }

  const cancelEdit = () => {
    setEditingQR(null)
    setFormData({ title: '', redirect_url: '', design: 'squares', color: '#000000' })
    setShowForm(false)
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-[#2D3436]">
      <nav className="bg-[#1e2426] border-b border-[#3d4446]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <button onClick={() => router.push('/dashboard')} className="text-[#B2BEC3] hover:text-[#F5F3EF] transition">
              ← Back to Dashboard
            </button>
            <h1 className="text-xl font-bold text-[#F5F3EF]">Dynamic QR Codes</h1>
            <div className="w-24"></div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {message && (
          <div className={`mb-4 p-4 rounded-lg ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}

        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="w-full bg-[#F5F3EF] text-[#2D3436] py-3 px-4 rounded-xl hover:bg-white transition mb-6 font-semibold"
          >
            + Create Dynamic QR Code
          </button>
        )}

        {showForm && (
          <div className="bg-[#F5F3EF] rounded-xl shadow p-6 mb-6">
            <h2 className="text-xl font-bold mb-4 text-[#2D3436]">{editingQR ? 'Edit QR Code' : 'Create New QR Code'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Business Card, Event Poster, etc."
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Redirect URL</label>
                <input
                  type="url"
                  value={formData.redirect_url}
                  onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
                  placeholder="https://example.com"
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">You can change this URL anytime without reprinting the QR code!</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Design Style</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {qrDesigns.map((design) => (
                    <label 
                      key={design.value} 
                      className={`relative flex flex-col items-center gap-2 p-3 border-2 rounded-lg cursor-pointer transition ${
                        formData.design === design.value 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="design"
                        value={design.value}
                        checked={formData.design === design.value}
                        onChange={(e) => setFormData({ ...formData, design: e.target.value as any })}
                        className="sr-only"
                      />
                      <span className="text-2xl">{design.emoji}</span>
                      <span className="text-sm font-medium text-center">{design.label}</span>
                      <span className="text-xs text-gray-500 text-center">{design.description}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Color</label>
                <div className="grid grid-cols-5 gap-2">
                  {qrColors.map((colorOption) => (
                    <label 
                      key={colorOption.value} 
                      className={`relative flex flex-col items-center gap-1 p-2 border-2 rounded-lg cursor-pointer transition ${
                        formData.color === colorOption.value 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      title={colorOption.label}
                    >
                      <input
                        type="radio"
                        name="color"
                        value={colorOption.value}
                        checked={formData.color === colorOption.value}
                        onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                        className="sr-only"
                      />
                      <div 
                        className="w-8 h-8 rounded-md shadow-sm" 
                        style={{ backgroundColor: colorOption.value }}
                      ></div>
                      <span className="text-xs font-medium">{colorOption.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Live Preview */}
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-700 mb-3 text-center">Preview</p>
                <div className="flex justify-center">
                  <QRCodeDisplay
                    value="https://connect.scify-tech.com/preview"
                    size={120}
                    design={formData.design}
                    color={formData.color}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-[#2D3436] text-white py-2 px-4 rounded-lg hover:bg-[#1e2426] transition"
                >
                  {editingQR ? 'Update' : 'Create'} QR Code
                </button>
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {qrCodes.map((qr) => (
            <div key={qr.id} className={`bg-[#F5F3EF] rounded-xl shadow p-6 ${!qr.is_active ? 'opacity-50' : ''}`}>
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-lg text-[#2D3436]">{qr.title}</h3>
                <button
                  onClick={() => toggleActive(qr)}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    qr.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {qr.is_active ? 'Active' : 'Inactive'}
                </button>
              </div>

              <div className="bg-white p-4 rounded-lg mb-4 flex justify-center">
                <QRCodeDisplay
                  id={`qr-${qr.short_code}`}
                  value={`${typeof window !== 'undefined' ? window.location.origin : ''}/qr/${qr.short_code}`}
                  size={150}
                  design={qr.design}
                  color={qr.color}
                />
              </div>

              <div className="space-y-2 mb-4">
                <p className="text-sm text-gray-600">
                  <strong>Code:</strong> {qr.short_code}
                </p>
                <p className="text-sm text-gray-600 truncate">
                  <strong>Redirects to:</strong> {qr.redirect_url}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>Scans:</strong> {qr.scan_count}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => downloadQR(qr.short_code, qr.title)}
                  className="flex-1 bg-[#2D3436] text-white py-2 px-3 rounded-lg hover:bg-[#1e2426] transition text-sm"
                >
                  Download
                </button>
                <button
                  onClick={() => startEdit(qr)}
                  className="flex-1 bg-blue-100 text-blue-700 py-2 px-3 rounded-lg hover:bg-blue-200 transition text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteQR(qr.id)}
                  className="bg-red-100 text-red-700 py-2 px-3 rounded-lg hover:bg-red-200 transition text-sm"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>

        {qrCodes.length === 0 && (
          <div className="text-center py-12 text-[#B2BEC3]">
            <p className="text-xl mb-2">No QR codes yet</p>
            <p className="text-sm">Create your first dynamic QR code to get started!</p>
          </div>
        )}
      </main>
    </div>
  )
}
