-- FRESH MIGRATION: Drop and recreate QR codes table with all columns
-- WARNING: This will delete all existing QR codes data!
-- Only use this if you want to start fresh

-- Drop existing table and related objects
DROP TABLE IF EXISTS qr_codes CASCADE;
DROP FUNCTION IF EXISTS increment_qr_scan(text);

-- Create dynamic QR codes table with all columns
CREATE TABLE qr_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  short_code text UNIQUE NOT NULL,
  redirect_url text NOT NULL,
  title text NOT NULL,
  design text DEFAULT 'squares' NOT NULL,
  color text DEFAULT '#000000' NOT NULL,
  scan_count integer DEFAULT 0 NOT NULL,
  is_active boolean DEFAULT true NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Create indexes for fast lookups
CREATE INDEX idx_qr_codes_short_code ON qr_codes(short_code);
CREATE INDEX idx_qr_codes_profile_id ON qr_codes(profile_id);
CREATE INDEX idx_qr_codes_is_active ON qr_codes(is_active);

-- Enable Row Level Security
ALTER TABLE qr_codes ENABLE ROW LEVEL SECURITY;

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

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON qr_codes TO authenticated;
GRANT SELECT ON qr_codes TO anon;
GRANT EXECUTE ON FUNCTION increment_qr_scan(text) TO anon, authenticated;
