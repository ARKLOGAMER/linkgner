'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import type { Profile, Link } from '@/lib/supabase'
import { getIcon } from '@/lib/icons'

export default function PublicProfile() {
  const params = useParams()
  const handle = params.handle as string
  const [profile, setProfile] = useState<Profile | null>(null)
  const [links, setLinks] = useState<Link[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    async function loadProfile() {
      try {
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('handle', handle)
          .single()

        if (profileError || !profileData) {
          setNotFound(true)
          return
        }

        // Increment view count
        await supabase.rpc('increment_profile_views', { profile_handle: handle })

        const { data: linksData } = await supabase
          .from('links')
          .select('*')
          .eq('profile_id', profileData.id)
          .eq('is_active', true)
          .order('sort_order', { ascending: true })

        setProfile(profileData)
        setLinks(linksData || [])
      } catch (error) {
        console.error('Error loading profile:', error)
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [handle])

  if (loading) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </main>
    )
  }

  if (notFound || !profile) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-center">
          <h1 className="text-4xl font-bold mb-4">404</h1>
          <p className="text-xl">Profile not found</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#2a2a2a]">
      {/* Mobile & Tablet View */}
      <div className="lg:hidden min-h-screen flex items-center justify-center p-2 sm:p-4">
        <div className="w-full max-w-md mx-auto">
          <div className="bg-[#2a2a2a] rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden">
            {/* Avatar Section */}
            <div className="relative">
              <div className="w-full aspect-[3/4] overflow-hidden bg-gray-800">
                {profile.avatar_url ? (
                  <img 
                    src={profile.avatar_url} 
                    alt={profile.full_name || profile.handle}
                    className="w-full h-full object-cover grayscale"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800 text-gray-400 text-8xl font-bold">
                    {profile.full_name?.[0]?.toUpperCase() || profile.handle[0].toUpperCase()}
                  </div>
                )}
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-b from-transparent to-white"></div>
            </div>

            {/* Content Section */}
            <div className="bg-white rounded-t-[2rem] sm:rounded-t-[3rem] -mt-12 sm:-mt-16 relative z-10 px-4 sm:px-6 pt-6 sm:pt-8 pb-6">

            {/* Name */}
            <div className="mb-4 sm:mb-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-3 leading-tight">
                {profile.full_name || profile.handle}
              </h1>
              {profile.role && (
                <p className="text-black/70 text-lg sm:text-xl font-medium mb-2">
                  {profile.role}
                </p>
              )}
              {profile.tagline && (
                <p className="text-black/60 text-sm sm:text-base italic">
                  {profile.tagline}
                </p>
              )}
            </div>

            {/* CTA Button */}
            {links.length > 0 && (
              <a
                href={links[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-black text-white px-8 py-3 rounded-xl font-semibold hover:bg-black/90 transition mb-6 shadow-lg"
              >
                Connect
              </a>
            )}

            {/* Social Icons */}
            {links.length > 0 && (
              <div className="flex gap-4 mb-8">
                {links.slice(0, 5).map((link) => {
                  const Icon = getIcon(link.icon)
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 flex items-center justify-center rounded-full bg-black/5 hover:bg-black/10 text-black transition"
                      title={link.label}
                    >
                      {Icon ? <Icon className="w-5 h-5" /> : '🔗'}
                    </a>
                  )
                })}
              </div>
            )}

            {/* About Section - Full Bio */}
            {profile.bio && (
              <div className="mb-4 sm:mb-6">
                <h2 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">ABOUT</h2>
                <p className="text-black/70 text-xs sm:text-sm leading-relaxed">{profile.bio}</p>
              </div>
            )}

            {/* Links Section */}
            {links.length > 0 && (
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-black mb-2 sm:mb-3">LINKS</h2>
                <div className="space-y-2">
                  {links.map((link) => {
                    const Icon = getIcon(link.icon)
                    return (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 bg-black/10 hover:bg-black/20 text-black px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl transition font-medium text-xs sm:text-sm"
                      >
                        {Icon ? <Icon className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" /> : <span>🔗</span>}
                        <span className="truncate">{link.label}</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            )}

              {/* Footer */}
              <div className="text-center mt-6">
                <p className="text-xs text-black/40">
                  Powered by <span className="font-semibold text-black/60">Scify Connect</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop View */}
      <div className="hidden lg:grid lg:grid-cols-2 min-h-screen">
        {/* Left Side - Photo */}
        <div className="relative h-screen">
          {profile.avatar_url ? (
            <img 
              src={profile.avatar_url} 
              alt={profile.full_name || profile.handle}
              className="w-full h-full object-cover grayscale"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-800 text-gray-400 text-9xl font-bold">
              {profile.full_name?.[0]?.toUpperCase() || profile.handle[0].toUpperCase()}
            </div>
          )}
        </div>

        {/* Right Side - Content */}
        <div className="bg-white h-screen overflow-y-auto">
          <div className="max-w-2xl mx-auto p-12 lg:p-16 xl:p-20 flex flex-col justify-center min-h-screen">
            {/* Name */}
            <div className="mb-8">
              <h1 className="text-5xl xl:text-6xl font-bold text-black mb-4 leading-tight">
                {profile.full_name || profile.handle}
              </h1>
              {profile.role && (
                <p className="text-black/70 text-2xl font-medium mb-3">
                  {profile.role}
                </p>
              )}
              {profile.tagline && (
                <p className="text-black/60 text-xl italic">
                  {profile.tagline}
                </p>
              )}
            </div>

            {/* CTA Button */}
            {links.length > 0 && (
              <a
                href={links[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-black text-white px-10 py-4 rounded-xl font-semibold hover:bg-black/90 transition mb-8 shadow-lg text-base w-fit"
              >
                Connect
              </a>
            )}

            {/* Social Icons */}
            {links.length > 0 && (
              <div className="flex gap-4 mb-10">
                {links.slice(0, 6).map((link) => {
                  const Icon = getIcon(link.icon)
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 flex items-center justify-center rounded-full bg-black/5 hover:bg-black/10 text-black transition"
                      title={link.label}
                    >
                      {Icon ? <Icon className="w-6 h-6" /> : '🔗'}
                    </a>
                  )
                })}
              </div>
            )}

            {/* About Section - Full Bio */}
            {profile.bio && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-black mb-4">ABOUT</h2>
                <p className="text-black/70 text-base leading-relaxed">{profile.bio}</p>
              </div>
            )}

            {/* Links Section */}
            {links.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-black mb-4">LINKS</h2>
                <div className="space-y-3">
                  {links.map((link) => {
                    const Icon = getIcon(link.icon)
                    return (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 bg-black/10 hover:bg-black/20 text-black px-5 py-4 rounded-xl transition font-medium text-base"
                      >
                        {Icon ? <Icon className="w-6 h-6 flex-shrink-0" /> : <span>🔗</span>}
                        <span>{link.label}</span>
                      </a>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="text-center mt-10">
              <p className="text-xs text-black/40">
                Powered by <span className="font-semibold text-black/60">Scify Connect</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
