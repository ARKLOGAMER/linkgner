import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  const error = requestUrl.searchParams.get('error')
  const errorDescription = requestUrl.searchParams.get('error_description')

  // Handle auth errors
  if (error) {
    console.error('Auth callback error:', error, errorDescription)
    return NextResponse.redirect(
      new URL(`/?error=${error}&error_description=${errorDescription}`, requestUrl.origin)
    )
  }

  if (code) {
    try {
      const cookieStore = cookies()
      const supabase = createRouteHandlerClient({ cookies: () => cookieStore })
      
      const { data, error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)
      
      if (exchangeError) {
        console.error('Session exchange error:', exchangeError)
        return NextResponse.redirect(
          new URL(`/?error=session_error&error_description=${exchangeError.message}`, requestUrl.origin)
        )
      }

      console.log('Session created for user:', data.user?.id)
      
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('handle')
        .eq('id', data.user.id)
        .single()
      
      if (profileError && profileError.code !== 'PGRST116') {
        console.error('Profile fetch error:', profileError)
      }
      
      if (!profile) {
        console.log('No profile found, redirecting to setup')
        return NextResponse.redirect(new URL('/setup', requestUrl.origin))
      }
      
      console.log('Profile found, redirecting to dashboard')
      return NextResponse.redirect(new URL('/dashboard', requestUrl.origin))
    } catch (err) {
      console.error('Unexpected auth callback error:', err)
      return NextResponse.redirect(new URL('/?error=callback_error', requestUrl.origin))
    }
  }

  console.log('No code provided, redirecting to home')
  return NextResponse.redirect(new URL('/', requestUrl.origin))
}
