# Scify Connect - Team Link-in-Bio Web App

A personalized micro-profile engine for Scify Technologies team members. Each member gets a branded public page at `connect.scify-tech.com/<handle>`.

## Features

- 🔐 Authentication via Google OAuth or Email OTP
- 👤 Self-service profile management
- 🔗 Customizable link management
- 📸 Profile image upload
- ⚡ Fast, serverless architecture
- 🎨 Clean, minimalist UI

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
- **Backend**: Supabase (Auth, Database, Storage)
- **Deployment**: Vercel
- **Domain**: connect.scify-tech.com

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Supabase account
- Vercel account (for deployment)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Supabase credentials:
```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

3. Set up Supabase database:
   - Go to your Supabase project dashboard
   - Navigate to SQL Editor
   - Run the SQL commands from `supabase-setup.sql`

4. Configure Supabase Auth:
   - Enable Google OAuth provider in Supabase Auth settings
   - Enable Email OTP in Supabase Auth settings
   - Add your site URL to allowed redirect URLs

5. Update `next.config.js`:
   - Replace `your-supabase-project.supabase.co` with your actual Supabase project URL

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!
5. Configure your custom domain in Vercel and Cloudflare

## Project Structure

```
├── app/
│   ├── [handle]/          # Public profile pages
│   ├── api/               # API routes
│   ├── auth/              # Auth callback
│   ├── dashboard/         # Dashboard pages
│   │   ├── profile/       # Profile editor
│   │   └── links/         # Links manager
│   ├── setup/             # Handle creation
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing/login page
├── lib/
│   ├── auth.ts            # Auth utilities
│   └── supabase.ts        # Supabase client
├── supabase-setup.sql     # Database schema
└── package.json
```

## Database Schema

### profiles
- `id` (uuid, primary key)
- `handle` (text, unique)
- `full_name` (text)
- `role` (text)
- `tagline` (text)
- `bio` (text)
- `avatar_url` (text)
- `created_at` (timestamptz)

### links
- `id` (uuid, primary key)
- `profile_id` (uuid, foreign key)
- `label` (text)
- `url` (text)
- `icon` (text)
- `is_active` (boolean)
- `sort_order` (int)
- `created_at` (timestamptz)

## User Flows

### First Login
1. User logs in with Google or Email OTP
2. If no profile exists, redirect to `/setup`
3. User creates unique handle
4. Profile created, redirect to `/dashboard`

### Update Profile
1. Navigate to Dashboard → Edit Profile
2. Update fields (name, role, tagline, bio)
3. Upload profile image
4. Changes reflect immediately on public page

### Manage Links
1. Navigate to Dashboard → Manage Links
2. Add/Edit/Delete links
3. Reorder with up/down buttons
4. Toggle visibility
5. Changes reflect immediately on public page

## Security

- Row Level Security (RLS) enabled on all tables
- Users can only modify their own data
- Public profiles and links are readable by everyone
- Avatar uploads restricted to authenticated users

## License

Proprietary - Scify Technologies
