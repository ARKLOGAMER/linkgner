import Link from 'next/link'
import { createClient } from '@supabase/supabase-js'
import { HandleChecker } from '@/components/handle-checker'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

async function getCommunityProfiles() {
  const supabase = createClient(supabaseUrl, supabaseAnonKey)
  
  const { data: profiles, error } = await supabase
    .from('profiles')
    .select('id, handle, full_name, role, avatar_url, created_at')
    .eq('show_in_community', true)
    .order('created_at', { ascending: false })
    .limit(6)

  if (error) {
    console.error('Error fetching profiles:', error)
    return []
  }

  // Get link counts for each profile
  if (profiles) {
    const profilesWithStats = await Promise.all(
      profiles.map(async (profile) => {
        const { count } = await supabase
          .from('links')
          .select('*', { count: 'exact', head: true })
          .eq('profile_id', profile.id)
          .eq('is_active', true)

        return {
          ...profile,
          linkCount: count || 0,
        }
      })
    )
    return profilesWithStats
  }

  return []
}

export const revalidate = 60 // Revalidate every 60 seconds

const gradients = [
  'from-orange-500 to-pink-500',
  'from-blue-500 to-cyan-500',
  'from-purple-500 to-pink-500',
  'from-green-500 to-teal-500',
  'from-indigo-500 to-purple-500',
  'from-yellow-500 to-orange-500',
]

export default async function Home() {
  const profiles = await getCommunityProfiles()

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a1a2e] to-[#16213e] relative overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-br from-blue-600/30 to-purple-600/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-pink-600/20 to-orange-600/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-cyan-600/20 to-blue-600/20 rounded-full blur-3xl"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-4 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-xl">🔗</span>
            </div>
            <span className="text-xl font-bold text-white">Scify Connect</span>
          </div>
          <div className="flex items-center gap-4">
            <Link 
              href="/login"
              className="px-4 py-2 text-white/80 hover:text-white transition text-sm font-medium"
            >
              Log in
            </Link>
            <Link 
              href="/login"
              className="px-5 py-2 bg-white text-black rounded-lg hover:bg-white/90 transition font-medium text-sm"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-8">
          <span className="text-sm text-white/60">Latest update:</span>
          <span className="text-sm text-white font-medium">Custom domains now available</span>
          <span className="text-xl">🎉</span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Build something{' '}
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Shareable
          </span>
        </h1>
        
        <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
          Create beautiful profile pages in seconds. Share all your links in one place.
        </p>

        {/* Handle Checker */}
        <HandleChecker />
      </div>

      {/* Community Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-[#0f0f1a]/50 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-white">From the Community</h2>
            <Link href="/login" className="text-white/60 hover:text-white transition text-sm">
              View All →
            </Link>
          </div>

          {profiles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {profiles.map((profile, index) => (
                <Link
                  key={profile.handle}
                  href={`/${profile.handle}`}
                  className="group bg-[#1a1a2e]/50 hover:bg-[#1a1a2e] border border-white/5 hover:border-white/20 rounded-2xl p-6 transition-all"
                >
                  <div className="flex items-start gap-4 mb-4">
                    {profile.avatar_url ? (
                      <img 
                        src={profile.avatar_url} 
                        alt={profile.full_name || profile.handle}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                    ) : (
                      <div className={`w-12 h-12 bg-gradient-to-br ${gradients[index % gradients.length]} rounded-xl flex items-center justify-center text-white font-bold text-lg`}>
                        {(profile.full_name || profile.handle)[0].toUpperCase()}
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="text-white font-semibold mb-1">{profile.full_name || profile.handle}</h3>
                      <p className="text-white/40 text-sm">{profile.role || 'Member'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-white/40 text-xs">
                    <span>🔗</span>
                    <span>{profile.linkCount} links</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-white/40">No community profiles yet. Be the first to share yours!</p>
            </div>
          )}

          <div className="text-center mt-8">
            <Link
              href="/login"
              className="inline-block px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl transition border border-white/10"
            >
              Show More
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2025 Scify Connect. Built with ❤️ by Scify Technologies.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://twitter.com/scifytech" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
              </a>
              <a href="https://github.com/scifytech" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
