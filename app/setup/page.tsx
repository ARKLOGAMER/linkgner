'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { getCurrentUser } from '@/lib/auth'

export default function Setup() {
  const router = useRouter()
  const [handle, setHandle] = useState('')
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(false)
  const [error, setError] = useState('')
  const [availability, setAvailability] = useState<'available' | 'taken' | null>(null)
  const [suggestions, setSuggestions] = useState<string[]>([])

  useEffect(() => {
    checkAuth()
    // Check if there's a preferred handle from landing page
    const preferredHandle = sessionStorage.getItem('preferred_handle')
    if (preferredHandle) {
      setHandle(preferredHandle)
      sessionStorage.removeItem('preferred_handle')
    }
  }, [])

  useEffect(() => {
    if (handle.length >= 3) {
      checkAvailability()
    } else {
      setAvailability(null)
      setSuggestions([])
    }
  }, [handle])

  const checkAuth = async () => {
    const user = await getCurrentUser()
    if (!user) {
      router.push('/')
    }
  }

  const checkAvailability = async () => {
    setChecking(true)
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('handle')
        .eq('handle', handle.toLowerCase())
        .maybeSingle()

      if (error) throw error

      if (data) {
        setAvailability('taken')
        await generateSuggestions(handle.toLowerCase())
      } else {
        setAvailability('available')
        setSuggestions([])
      }
    } catch (err) {
      console.error('Error checking availability:', err)
    } finally {
      setChecking(false)
    }
  }

  const generateSuggestions = async (baseHandle: string) => {
    const suggestions: string[] = []
    const variants = [
      `${baseHandle}1`,
      `${baseHandle}2`,
      `${baseHandle}${Math.floor(Math.random() * 99)}`,
      `${baseHandle}-official`,
      `${baseHandle}-pro`,
    ]

    for (const variant of variants) {
      const { data } = await supabase
        .from('profiles')
        .select('handle')
        .eq('handle', variant)
        .maybeSingle()

      if (!data) {
        suggestions.push(variant)
        if (suggestions.length >= 3) break
      }
    }

    setSuggestions(suggestions)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const user = await getCurrentUser()
      if (!user) throw new Error('Not authenticated')

      const handleRegex = /^[a-z0-9-]+$/
      if (!handleRegex.test(handle)) {
        throw new Error('Handle can only contain lowercase letters, numbers, and hyphens')
      }

      if (availability === 'taken') {
        throw new Error('This handle is already taken. Please choose another one.')
      }

      const { error: insertError } = await supabase
        .from('profiles')
        .insert({
          id: user.id,
          handle: handle.toLowerCase(),
          full_name: user.user_metadata?.full_name || null,
          avatar_url: user.user_metadata?.avatar_url || null,
        })

      if (insertError) {
        if (insertError.code === '23505') {
          throw new Error('This handle is already taken')
        }
        throw insertError
      }

      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-3xl font-bold text-center mb-2">Choose Your Handle</h1>
        <p className="text-gray-600 text-center mb-8">
          This will be your unique URL: connect.scify-tech.com/<span className="font-semibold">{handle || 'yourhandle'}</span>
        </p>

        <form onSubmit={handleSubmit}>
          <div className="relative">
            <input
              type="text"
              placeholder="yourhandle"
              value={handle}
              onChange={(e) => setHandle(e.target.value.toLowerCase())}
              className={`w-full border px-4 py-3 rounded-lg mb-2 focus:outline-none focus:ring-2 transition ${
                availability === 'available' 
                  ? 'border-green-500 focus:ring-green-500' 
                  : availability === 'taken'
                  ? 'border-red-500 focus:ring-red-500'
                  : 'border-gray-300 focus:ring-blue-500'
              }`}
              required
              pattern="[a-z0-9-]+"
              minLength={3}
              maxLength={30}
            />
            {checking && handle.length >= 3 && (
              <div className="absolute right-3 top-3">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
              </div>
            )}
          </div>

          {/* Availability Status */}
          {availability === 'available' && !checking && (
            <div className="flex items-center gap-2 text-green-600 text-sm mb-3">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              <span className="font-medium">Available!</span>
            </div>
          )}

          {availability === 'taken' && !checking && (
            <div className="mb-3">
              <div className="flex items-center gap-2 text-red-600 text-sm mb-3">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                </svg>
                <span className="font-medium">Already taken</span>
              </div>
              
              {suggestions.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm text-gray-700 mb-2 font-medium">Try these instead:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => setHandle(suggestion)}
                        className="px-3 py-1 bg-white border border-blue-300 text-blue-700 rounded-full text-sm hover:bg-blue-50 transition"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <p className="text-sm text-gray-500 mb-4">
            Use lowercase letters, numbers, and hyphens only
          </p>

          {error && (
            <p className="text-red-600 text-sm mb-4">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading || !handle || availability === 'taken' || checking}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating...' : 'Create Profile'}
          </button>
        </form>
      </div>
    </main>
  )
}
