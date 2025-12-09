-- Add design and color columns to existing qr_codes table
-- Run this if you already created the qr_codes table without these columns

-- Add design column if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'qr_codes' AND column_name = 'design'
  ) THEN
    ALTER TABLE qr_codes ADD COLUMN design text DEFAULT 'squares';
  END IF;
END $$;

-- Add color column if it doesn't exist
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'qr_codes' AND column_name = 'color'
  ) THEN
    ALTER TABLE qr_codes ADD COLUMN color text DEFAULT '#000000';
  END IF;
END $$;

-- Update existing rows to have default values
UPDATE qr_codes 
SET design = 'squares' 
WHERE design IS NULL;

UPDATE qr_codes 
SET color = '#000000' 
WHERE color IS NULL;

-- Verify columns exist
SELECT column_name, data_type, column_default 
FROM information_schema.columns 
WHERE table_name = 'qr_codes' 
AND column_name IN ('design', 'color');
