# Deployment Guide

## Supabase Setup

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note your project URL and anon key

### 2. Run Database Setup
1. Go to SQL Editor in Supabase dashboard
2. Copy contents of `supabase-setup.sql`
3. Execute the SQL

### 3. Configure Authentication
1. Go to Authentication → Providers
2. Enable Google OAuth:
   - Add your Google OAuth credentials
   - Set redirect URL: `https://your-project.supabase.co/auth/v1/callback`
3. Enable Email OTP
4. Go to Authentication → URL Configuration
5. Add site URLs:
   - `http://localhost:3000` (development)
   - `https://connect.scify-tech.com` (production)

### 4. Create Storage Bucket
The SQL script creates the bucket, but verify:
1. Go to Storage
2. Ensure `avatars` bucket exists and is public

## Vercel Deployment

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-repo-url
git push -u origin main
```

### 2. Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy!

### 3. Configure Custom Domain
1. In Vercel project settings, go to Domains
2. Add `connect.scify-tech.com`
3. Vercel will provide DNS records

### 4. Update Cloudflare DNS
1. Go to Cloudflare dashboard
2. Add CNAME record:
   - Name: `connect`
   - Target: `cname.vercel-dns.com`
   - Proxy status: DNS only (gray cloud)

### 5. Update Supabase Auth URLs
1. Go back to Supabase → Authentication → URL Configuration
2. Update site URL to `https://connect.scify-tech.com`
3. Add to redirect URLs:
   - `https://connect.scify-tech.com/auth/callback`

## Post-Deployment

### 1. Test Authentication
- Try Google login
- Try Email OTP login
- Verify redirect to setup page

### 2. Create Test Profile
- Create a handle
- Upload profile image
- Add some links
- Visit public profile page

### 3. Onboard Team
- Share login URL with 7 team members
- Guide them through profile creation
- Verify all profiles are working

## Troubleshooting

### Authentication Issues
- Check Supabase Auth logs
- Verify redirect URLs are correct
- Ensure OAuth credentials are valid

### Image Upload Issues
- Check storage bucket is public
- Verify RLS policies are correct
- Check browser console for errors

### Profile Not Found
- Verify handle exists in database
- Check RLS policies allow public reads
- Clear browser cache

## Monitoring

### Vercel
- Check deployment logs
- Monitor function execution
- Review analytics

### Supabase
- Monitor database usage
- Check storage usage
- Review auth logs

## Scaling Considerations

Current setup handles:
- 50-500 users easily
- Thousands of page views
- Minimal latency globally

For larger scale:
- Enable Vercel Edge Functions
- Add CDN caching
- Consider database indexing
