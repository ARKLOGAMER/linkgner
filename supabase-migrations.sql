-- Add view counter to profiles
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS view_count integer DEFAULT 0;

-- Add click counter and featured flag to links
ALTER TABLE links ADD COLUMN IF NOT EXISTS click_count integer DEFAULT 0;
ALTER TABLE links ADD COLUMN IF NOT EXISTS is_featured boolean DEFAULT false;

-- Create dynamic QR codes table
CREATE TABLE IF NOT EXISTS qr_codes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  short_code text UNIQUE NOT NULL,
  redirect_url text NOT NULL,
  title text,
  scan_count integer DEFAULT 0,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create index for fast lookups
CREATE INDEX IF NOT EXISTS idx_qr_codes_short_code ON qr_codes(short_code);
CREATE INDEX IF NOT EXISTS idx_qr_codes_profile_id ON qr_codes(profile_id);

-- RLS Policies for qr_codes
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

-- Function to generate unique short code
CREATE OR REPLACE FUNCTION generate_short_code()
RETURNS text AS $$
DECLARE
  chars text := 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  result text := '';
  i integer;
BEGIN
  FOR i IN 1..6 LOOP
    result := result || substr(chars, floor(random() * length(chars) + 1)::integer, 1);
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Create a function to increment view count
CREATE OR REPLACE FUNCTION increment_profile_views(profile_handle text)
RETURNS void AS $$
BEGIN
  UPDATE profiles 
  SET view_count = view_count + 1 
  WHERE handle = profile_handle;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create a function to increment link clicks
CREATE OR REPLACE FUNCTION increment_link_clicks(link_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE links 
  SET click_count = click_count + 1 
  WHERE id = link_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
