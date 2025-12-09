'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function TestAuth() {
  const [session, setSession] = useState<any>(null)
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const { data: { session }, error: sessionError } = await supabase.auth.getSession()
      console.log('Session:', session)
      console.log('Session error:', sessionError)
      setSession(session)

      if (session) {
        const { data: { user }, error: userError } = await supabase.auth.getUser()
        console.log('User:', user)
        console.log('User error:', userError)
        setUser(user)
      }
    } catch (error) {
      console.error('Auth check error:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="p-8">Loading...</div>
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Auth Test Page</h1>
      
      <div className="bg-gray-100 p-4 rounded mb-4">
        <h2 className="font-bold mb-2">Session Status:</h2>
        <pre className="text-sm overflow-auto">
          {session ? JSON.stringify(session, null, 2) : 'No session found'}
        </pre>
      </div>

      <div className="bg-gray-100 p-4 rounded mb-4">
        <h2 className="font-bold mb-2">User Data:</h2>
        <pre className="text-sm overflow-auto">
          {user ? JSON.stringify(user, null, 2) : 'No user found'}
        </pre>
      </div>

      <div className="space-x-4">
        <a href="/" className="text-blue-600 hover:underline">Go to Login</a>
        <a href="/dashboard" className="text-blue-600 hover:underline">Go to Dashboard</a>
        <button 
          onClick={() => supabase.auth.signOut().then(() => window.location.href = '/')}
          className="text-red-600 hover:underline"
        >
          Sign Out
        </button>
      </div>
    </div>
  )
}
