# QR Code System Guide

## Overview
Your platform now includes a comprehensive dynamic QR code system with multiple design styles, colors, and advanced features.

## Features

### 1. Dynamic QR Codes
- **Editable URLs**: Change the redirect URL anytime without reprinting the QR code
- **Scan Tracking**: Automatic tracking of how many times each QR code is scanned
- **Active/Inactive Toggle**: Enable or disable QR codes without deleting them
- **Custom Titles**: Organize your QR codes with descriptive names

### 2. Design Styles

#### Classic Squares ⬛
Traditional QR code style with square pixels. Best for maximum compatibility and scanning reliability.

#### Dots ⚫
Modern circular dots instead of squares. Creates a softer, more contemporary look.

#### Rounded 🔲
Soft rounded corners on each pixel. Balances modern aesthetics with good scannability.

#### Fluid 💧
Organic flowing shapes with highly rounded pixels. Creates an artistic, fluid appearance.

#### Sharp ◆
Angular diamond-style pixels. Bold and distinctive design for modern branding.

### 3. Color Options

Available colors:
- **Black** (#000000) - Classic and reliable
- **Blue** (#1e40af) - Professional and trustworthy
- **Purple** (#7c3aed) - Creative and modern
- **Red** (#dc2626) - Bold and attention-grabbing
- **Green** (#059669) - Fresh and eco-friendly
- **Orange** (#ea580c) - Energetic and warm
- **Cyan** (#0891b2) - Tech-forward and cool
- **Pink** (#db2777) - Playful and vibrant
- **Lime** (#65a30d) - Natural and organic
- **Indigo** (#4338ca) - Deep and sophisticated

### 4. Advanced Features (QRCodeAdvanced Component)

#### Gradient Colors
Create stunning gradient QR codes with preset combinations:
- **Ocean**: Cyan to Blue
- **Sunset**: Orange to Red
- **Forest**: Lime to Green
- **Purple Haze**: Purple to Pink
- **Night**: Blue to Indigo
- **Fire**: Red to Orange

#### Logo Integration
Add your logo to the center of QR codes (coming soon in UI)

## Usage

### Creating a QR Code

1. Navigate to `/dashboard/qr-codes`
2. Click "Create Dynamic QR Code"
3. Fill in:
   - **Title**: Descriptive name for your QR code
   - **Redirect URL**: Where the QR code should send users
   - **Design Style**: Choose from 5 design options
   - **Color**: Select from 10 color options
4. Preview your design in real-time
5. Click "Create QR Code"

### Managing QR Codes

- **Download**: Export as high-quality PNG (1000x1000px)
- **Edit**: Change title, URL, design, or color anytime
- **Toggle Active/Inactive**: Temporarily disable without deleting
- **Delete**: Permanently remove QR codes
- **View Stats**: See scan count for each QR code

### Profile QR Codes

Every profile has a built-in QR code generator:
1. Visit any profile page
2. Click the "QR Code" button
3. Customize design and color
4. Download for sharing

## Technical Details

### Components

#### `QRCodeDisplay`
Basic QR code component with design and color options.
```tsx
<QRCodeDisplay
  value="https://example.com"
  size={256}
  design="dots"
  color="#1e40af"
/>
```

#### `QRCodeAdvanced`
Advanced component with gradient support.
```tsx
<QRCodeAdvanced
  value="https://example.com"
  size={256}
  design="rounded"
  colorType="gradient"
  gradientStart="#0891b2"
  gradientEnd="#1e40af"
/>
```

#### `QRCodeGenerator`
Profile QR code modal with customization.
```tsx
<QRCodeGenerator
  url="https://connect.scify-tech.com/handle"
  handle="username"
/>
```

### Database Schema

```sql
qr_codes table:
- id (uuid)
- profile_id (uuid, foreign key)
- short_code (text, unique)
- title (text)
- redirect_url (text)
- design (text: squares|dots|rounded|fluid|sharp)
- color (text: hex color)
- scan_count (integer)
- is_active (boolean)
- created_at (timestamp)
- updated_at (timestamp)
```

### API Endpoints

- `GET /qr/:shortCode` - Redirect endpoint with scan tracking
- Managed through Supabase RLS policies

## Best Practices

### Design Selection
- **High-traffic areas**: Use classic squares for maximum reliability
- **Marketing materials**: Try dots or rounded for modern appeal
- **Artistic projects**: Experiment with fluid or sharp designs
- **Brand consistency**: Match colors to your brand palette

### Color Selection
- **Light backgrounds**: Any color works well
- **Dark backgrounds**: Use lighter colors or white
- **Print materials**: Test scanning before mass printing
- **Digital displays**: Brighter colors stand out better

### URL Management
- Keep redirect URLs short and clean
- Use HTTPS for security
- Test URLs before printing QR codes
- Update URLs as needed (that's the power of dynamic QR codes!)

### Scanning Reliability
- Minimum size: 2cm x 2cm for print
- Ensure good contrast with background
- Leave white space around QR code
- Test with multiple devices before distribution

## Showcase

Visit `/demo/qr-showcase` to see all design options in action!

## Future Enhancements

Potential additions:
- [ ] Logo upload and embedding
- [ ] Custom gradient builder
- [ ] Analytics dashboard with scan locations
- [ ] Batch QR code generation
- [ ] QR code templates
- [ ] A/B testing for different designs
- [ ] Expiration dates
- [ ] Password protection
- [ ] Custom domains for short URLs

## Support

For issues or questions about QR codes, check:
1. Ensure QR codes table is created (run qr-codes-migration.sql)
2. Verify RLS policies are enabled
3. Test scanning with multiple QR code reader apps
4. Check browser console for errors
