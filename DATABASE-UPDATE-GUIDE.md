# Database Update Guide for QR Codes

## Problem
The `qr_codes` table is missing the `design` and `color` columns needed for the new QR code design system.

## Solutions

### Option 1: Add Columns to Existing Table (Recommended)
**Use this if you want to keep existing QR codes data**

1. Go to your Supabase Dashboard
2. Navigate to SQL Editor
3. Run the contents of `qr-codes-update.sql`

This will:
- Add `design` column (default: 'squares')
- Add `color` column (default: '#000000')
- Update existing rows with default values
- Keep all your existing QR codes

### Option 2: Fresh Start
**Use this if you want to start fresh (will delete all QR codes)**

1. Go to your Supabase Dashboard
2. Navigate to SQL Editor
3. Run the contents of `qr-codes-fresh-migration.sql`

This will:
- Drop the existing `qr_codes` table
- Create a new table with all columns
- Set up all indexes and policies
- **WARNING: All existing QR codes will be deleted!**

## Verification

After running either migration, verify the columns exist:

```sql
SELECT column_name, data_type, column_default 
FROM information_schema.columns 
WHERE table_name = 'qr_codes' 
ORDER BY ordinal_position;
```

You should see these columns:
- id
- profile_id
- short_code
- redirect_url
- title
- **design** ← New
- **color** ← New
- scan_count
- is_active
- created_at
- updated_at

## After Migration

Once the migration is complete:
1. Refresh your application
2. Go to `/dashboard/qr-codes`
3. Create a new QR code
4. Test different design styles (Squares, Dots, Rounded, Fluid, Sharp)
5. Test different colors

## Troubleshooting

### Error: "column already exists"
This means the columns were already added. You're good to go!

### Error: "relation does not exist"
Run `qr-codes-fresh-migration.sql` to create the table from scratch.

### QR codes still look the same
1. Clear your browser cache
2. Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
3. Check browser console for errors
4. Verify the `qrcode` npm package is installed: `npm list qrcode`
