import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
})

export type Profile = {
  id: string
  handle: string
  full_name: string | null
  role: string | null
  tagline: string | null
  bio: string | null
  avatar_url: string | null
  created_at: string
}

export type Link = {
  id: string
  profile_id: string
  label: string
  url: string
  icon: string | null
  is_active: boolean
  is_featured?: boolean
  sort_order: number
  created_at: string
}
