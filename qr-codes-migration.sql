-- Create dynamic QR codes table
CREATE TABLE IF NOT EXISTS qr_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  short_code text UNIQUE NOT NULL,
  redirect_url text NOT NULL,
  title text NOT NULL,
  design text DEFAULT 'squares',
  color text DEFAULT '#000000',
  scan_count integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for fast lookups
CREATE INDEX IF NOT EXISTS idx_qr_codes_short_code ON qr_codes(short_code);
CREATE INDEX IF NOT EXISTS idx_qr_codes_profile_id ON qr_codes(profile_id);

-- Enable Row Level Security
ALTER TABLE qr_codes ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can read own QR codes" ON qr_codes;
DROP POLICY IF EXISTS "Users can insert own QR codes" ON qr_codes;
DROP POLICY IF EXISTS "Users can update own QR codes" ON qr_codes;
DROP POLICY IF EXISTS "Users can delete own QR codes" ON qr_codes;
DROP POLICY IF EXISTS "Public can access active QR codes" ON qr_codes;

-- Users can read their own QR codes
CREATE POLICY "Users can read own QR codes"
  ON qr_codes FOR SELECT
  USING (auth.uid() = profile_id);

-- Users can insert their own QR codes
CREATE POLICY "Users can insert own QR codes"
  ON qr_codes FOR INSERT
  WITH CHECK (auth.uid() = profile_id);

-- Users can update their own QR codes
CREATE POLICY "Users can update own QR codes"
  ON qr_codes FOR UPDATE
  USING (auth.uid() = profile_id);

-- Users can delete their own QR codes
CREATE POLICY "Users can delete own QR codes"
  ON qr_codes FOR DELETE
  USING (auth.uid() = profile_id);

-- Public can access active QR codes for redirects (no auth required)
CREATE POLICY "Public can access active QR codes"
  ON qr_codes FOR SELECT
  USING (is_active = true);

-- Function to increment scan count
CREATE OR REPLACE FUNCTION increment_qr_scan(qr_short_code text)
RETURNS void AS $$
BEGIN
  UPDATE qr_codes 
  SET scan_count = scan_count + 1 
  WHERE short_code = qr_short_code AND is_active = true;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
