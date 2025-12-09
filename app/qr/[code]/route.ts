import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export async function GET(
  request: Request,
  { params }: { params: { code: string } }
) {
  const supabase = createClient(supabaseUrl, supabaseAnonKey)
  const { code } = params

  try {
    // Get QR code data
    const { data: qrCode, error } = await supabase
      .from('qr_codes')
      .select('redirect_url, is_active')
      .eq('short_code', code)
      .single()

    if (error || !qrCode || !qrCode.is_active) {
      return NextResponse.redirect(new URL('/', request.url))
    }

    // Increment scan count (fire and forget)
    supabase.rpc('increment_qr_scan', { qr_short_code: code }).then()

    // Redirect to the target URL
    return NextResponse.redirect(qrCode.redirect_url)
  } catch (error) {
    console.error('QR redirect error:', error)
    return NextResponse.redirect(new URL('/', request.url))
  }
}
