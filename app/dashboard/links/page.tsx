'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { getCurrentUser } from '@/lib/auth'
import type { Link } from '@/lib/supabase'
import { iconOptions } from '@/lib/icons'

export default function LinksManager() {
  const router = useRouter()
  const [links, setLinks] = useState<Link[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingLink, setEditingLink] = useState<Link | null>(null)
  const [message, setMessage] = useState('')

  const [formData, setFormData] = useState({
    label: '',
    url: '',
    icon: '',
    is_featured: false,
  })

  useEffect(() => {
    loadLinks()
  }, [])

  const loadLinks = async () => {
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/')
        return
      }

      // Check if profile exists first
      const { data: profile } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', user.id)
        .maybeSingle()

      if (!profile) {
        router.push('/setup')
        return
      }

      const { data, error } = await supabase
        .from('links')
        .select('*')
        .eq('profile_id', user.id)
        .order('sort_order', { ascending: true })

      if (error) throw error
      setLinks(data || [])
    } catch (error) {
      console.error('Error loading links:', error)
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

      if (editingLink) {
        const { error } = await supabase
          .from('links')
          .update({
            label: formData.label,
            url: formData.url,
            icon: formData.icon || null,
            is_featured: formData.is_featured,
          })
          .eq('id', editingLink.id)

        if (error) throw error
        setMessage('Link updated!')
      } else {
        const maxOrder = links.length > 0 ? Math.max(...links.map(l => l.sort_order)) : -1

        const { error } = await supabase
          .from('links')
          .insert({
            profile_id: user.id,
            label: formData.label,
            url: formData.url,
            icon: formData.icon || null,
            is_featured: formData.is_featured,
            sort_order: maxOrder + 1,
          })

        if (error) throw error
        setMessage('Link added!')
      }

      setFormData({ label: '', url: '', icon: '', is_featured: false })
      setShowForm(false)
      setEditingLink(null)
      loadLinks()
      setTimeout(() => setMessage(''), 3000)
    } catch (error: any) {
      setMessage('Error: ' + error.message)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this link?')) return

    try {
      const { error } = await supabase
        .from('links')
        .delete()
        .eq('id', id)

      if (error) throw error
      setMessage('Link deleted!')
      loadLinks()
      setTimeout(() => setMessage(''), 3000)
    } catch (error: any) {
      setMessage('Error: ' + error.message)
    }
  }

  const handleToggleActive = async (link: Link) => {
    try {
      const { error } = await supabase
        .from('links')
        .update({ is_active: !link.is_active })
        .eq('id', link.id)

      if (error) throw error
      loadLinks()
    } catch (error: any) {
      setMessage('Error: ' + error.message)
    }
  }

  const handleMove = async (link: Link, direction: 'up' | 'down') => {
    const currentIndex = links.findIndex(l => l.id === link.id)
    if (currentIndex === -1) return
    if (direction === 'up' && currentIndex === 0) return
    if (direction === 'down' && currentIndex === links.length - 1) return

    const swapIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1
    const swapLink = links[swapIndex]

    try {
      await supabase
        .from('links')
        .update({ sort_order: swapLink.sort_order })
        .eq('id', link.id)

      await supabase
        .from('links')
        .update({ sort_order: link.sort_order })
        .eq('id', swapLink.id)

      loadLinks()
    } catch (error: any) {
      setMessage('Error: ' + error.message)
    }
  }

  const startEdit = (link: Link) => {
    setEditingLink(link)
    setFormData({
      label: link.label,
      url: link.url,
      icon: link.icon || '',
      is_featured: link.is_featured || false,
    })
    setShowForm(true)
  }

  const cancelEdit = () => {
    setEditingLink(null)
    setFormData({ label: '', url: '', icon: '', is_featured: false })
    setShowForm(false)
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <button onClick={() => router.push('/dashboard')} className="text-blue-600 hover:text-blue-800">
              ← Back to Dashboard
            </button>
            <h1 className="text-xl font-bold">Manage Links</h1>
            <div className="w-24"></div>
          </div>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {message && (
          <div className={`mb-4 p-4 rounded-lg ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}

        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition mb-6"
          >
            + Add New Link
          </button>
        )}

        {showForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">{editingLink ? 'Edit Link' : 'Add New Link'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Label</label>
                <input
                  type="text"
                  value={formData.label}
                  onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                  placeholder="LinkedIn"
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">URL</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://linkedin.com/in/yourprofile"
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Icon (optional)</label>
                <select
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">No icon</option>
                  {iconOptions.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  Choose from popular social media and platform icons
                </p>
              </div>

              <div className="flex items-center gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <input
                  type="checkbox"
                  id="is_featured"
                  checked={formData.is_featured || false}
                  onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                  className="w-5 h-5 text-yellow-600 rounded focus:ring-2 focus:ring-yellow-500"
                />
                <label htmlFor="is_featured" className="text-sm text-gray-700 cursor-pointer">
                  <span className="font-medium">⭐ Feature this link</span>
                  <p className="text-xs text-gray-500 mt-1">Featured links appear larger and more prominent</p>
                </label>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
                >
                  {editingLink ? 'Update' : 'Add'} Link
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

        <div className="space-y-3">
          {links.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No links yet. Add your first link!</p>
          ) : (
            links.map((link, index) => (
              <div
                key={link.id}
                className={`bg-white rounded-lg shadow p-4 ${!link.is_active ? 'opacity-50' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold">{link.label}</h3>
                    <p className="text-sm text-gray-600 truncate">{link.url}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleMove(link, 'up')}
                      disabled={index === 0}
                      className="px-2 py-1 text-gray-600 hover:text-gray-900 disabled:opacity-30"
                    >
                      ↑
                    </button>
                    <button
                      onClick={() => handleMove(link, 'down')}
                      disabled={index === links.length - 1}
                      className="px-2 py-1 text-gray-600 hover:text-gray-900 disabled:opacity-30"
                    >
                      ↓
                    </button>
                    <button
                      onClick={() => handleToggleActive(link)}
                      className="px-3 py-1 text-sm bg-gray-200 rounded hover:bg-gray-300"
                    >
                      {link.is_active ? 'Hide' : 'Show'}
                    </button>
                    <button
                      onClick={() => startEdit(link)}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(link.id)}
                      className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  )
}
