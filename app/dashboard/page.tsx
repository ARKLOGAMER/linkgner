'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { getCurrentUser, signOut } from '@/lib/auth'
import type { Profile } from '@/lib/supabase'
import RadialOrbitalTimeline from '@/components/ui/radial-orbital-timeline'
import { User, Link2, QrCode, BarChart, Eye, Settings, LogOut, ExternalLink } from 'lucide-react'

export default function Dashboard() {
  const router = useRouter()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/')
        return
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle()

      if (error) {
        console.error('Profile fetch error:', error)
        throw error
      }

      if (!data) {
        // No profile exists, redirect to setup
        router.push('/setup')
        return
      }

      setProfile(data)
    } catch (error) {
      console.error('Error loading profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-xl">Loading your dashboard...</div>
      </div>
    )
  }

  // Dashboard features as orbital nodes
  const dashboardFeatures = [
    {
      id: 1,
      title: "Profile",
      date: profile?.full_name || "User",
      content: `Update your name, role, bio, and profile picture. Customize how you appear to visitors.`,
      category: "Account",
      icon: User,
      relatedIds: [2, 3],
      status: "completed" as const,
      energy: 100,
      action: () => router.push('/dashboard/profile'),
    },
    {
      id: 2,
      title: "Links",
      date: "Social Media",
      content: "Add, edit, and organize your social links. Connect all your platforms in one place.",
      category: "Content",
      icon: Link2,
      relatedIds: [1, 3, 4],
      status: "in-progress" as const,
      energy: 75,
      action: () => router.push('/dashboard/links'),
    },
    {
      id: 3,
      title: "QR Codes",
      date: "Dynamic",
      content: "Create beautiful QR codes with multiple designs and colors. Update URLs anytime without reprinting.",
      category: "Tools",
      icon: QrCode,
      relatedIds: [1, 2, 4],
      status: "completed" as const,
      energy: 90,
      action: () => router.push('/dashboard/qr-codes'),
    },
    {
      id: 4,
      title: "Analytics",
      date: "4 Views",
      content: "Track profile views, link clicks, and engagement metrics. Understand your audience better.",
      category: "Insights",
      icon: BarChart,
      relatedIds: [2, 3, 5],
      status: "in-progress" as const,
      energy: 60,
      action: () => {},
    },
    {
      id: 5,
      title: "View Profile",
      date: `/${profile?.handle || 'handle'}`,
      content: `See your public profile as visitors see it. Share your link: connect.scify-tech.com/${profile?.handle || 'handle'}`,
      category: "Public",
      icon: Eye,
      relatedIds: [1, 4],
      status: "completed" as const,
      energy: 100,
      action: () => router.push(`/${profile?.handle || ''}`),
    },
    {
      id: 6,
      title: "Settings",
      date: "Account",
      content: "Manage your account settings, preferences, and security options.",
      category: "System",
      icon: Settings,
      relatedIds: [1],
      status: "pending" as const,
      energy: 40,
      action: () => router.push('/dashboard/profile'),
    },
    {
      id: 7,
      title: "Sign Out",
      date: "Exit",
      content: "Sign out of your account securely. You can always sign back in anytime.",
      category: "Account",
      icon: LogOut,
      relatedIds: [],
      status: "pending" as const,
      energy: 30,
      action: handleSignOut,
    },
  ]

  return (
    <div className="relative">
      <RadialOrbitalTimeline timelineData={dashboardFeatures} />
      
      {/* Top Bar Overlay */}
      <div className="absolute top-0 left-0 right-0 z-50 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center pointer-events-auto">
            <div className="bg-black/80 backdrop-blur-lg border border-white/20 rounded-2xl px-6 py-3">
              <h1 className="text-xl font-bold text-white">
                Welcome, {profile?.full_name || 'User'}! 👋
              </h1>
            </div>
            <div className="bg-black/80 backdrop-blur-lg border border-white/20 rounded-2xl px-6 py-3">
              <div className="flex items-center gap-4 text-white/80 text-sm">
                <div className="flex items-center gap-2">
                  <Eye size={16} />
                  <span>4 views</span>
                </div>
                <div className="w-px h-4 bg-white/20"></div>
                <a 
                  href={`/${profile?.handle || ''}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-white transition"
                >
                  <ExternalLink size={16} />
                  <span>View Profile</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions Overlay */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
        <div className="bg-black/80 backdrop-blur-lg border border-white/20 rounded-2xl px-6 py-3 text-center">
          <p className="text-white/90 text-sm font-medium">
            Click any feature to explore • Click background to reset
          </p>
        </div>
      </div>
    </div>
  )
}
