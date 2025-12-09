'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

export function HandleChecker() {
  const router = useRouter()
  const [handle, setHandle] = useState('')
  const [checking, setChecking] = useState(false)
  const [availability, setAvailability] = useState<'available' | 'taken' | null>(null)
  const [suggestions, setSuggestions] = useState<string[]>([])

  useEffect(() => {
    if (handle.length >= 3) {
      const timer = setTimeout(() => {
        checkAvailability()
      }, 500) // Debounce for 500ms
      return () => clearTimeout(timer)
    } else {
      setAvailability(null)
      setSuggestions([])
    }
  }, [handle])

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
      `${baseHandle}${Math.floor(Math.random() * 99)}`,
      `${baseHandle}-official`,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (availability === 'available' && handle) {
      // Store the handle in session storage and redirect to login
      sessionStorage.setItem('preferred_handle', handle.toLowerCase())
      router.push('/login')
    }
  }

  return (
    <div className="max-w-2xl mx-auto mb-16">
      <form onSubmit={handleSubmit}>
        <div className="bg-[#1a1a2e]/80 backdrop-blur-sm border border-white/10 rounded-2xl p-2">
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center gap-3 px-4 relative">
              <span className="text-white/40">✨</span>
              <input
                type="text"
                placeholder="Check if your handle is available..."
                value={handle}
                onChange={(e) => setHandle(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                className="flex-1 bg-transparent text-white placeholder:text-white/40 outline-none text-sm"
                maxLength={30}
              />
              {checking && handle.length >= 3 && (
                <div className="absolute right-0">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white/40"></div>
                </div>
              )}
            </div>
            <button
              type="submit"
              disabled={!handle || availability !== 'available' || checking}
              className="px-6 py-3 bg-white text-black rounded-xl hover:bg-white/90 transition font-medium text-sm whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Get Started
            </button>
          </div>
        </div>

        {/* Status Messages */}
        {handle.length >= 3 && !checking && (
          <div className="mt-3 px-2">
            {availability === 'available' && (
              <div className="flex items-center gap-2 text-green-400 text-sm">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span>connect.scify-tech.com/<strong>{handle}</strong> is available!</span>
              </div>
            )}

            {availability === 'taken' && (
              <div>
                <div className="flex items-center gap-2 text-red-400 text-sm mb-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                  </svg>
                  <span><strong>{handle}</strong> is already taken</span>
                </div>
                
                {suggestions.length > 0 && (
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3">
                    <p className="text-white/60 text-xs mb-2">Try these instead:</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => setHandle(suggestion)}
                          className="px-3 py-1 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full text-xs transition"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </form>
    </div>
  )
}
