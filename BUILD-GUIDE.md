# Build & Deploy Guide 🚀

## Quick Fix for Your Typo

You typed: `npm run builed` ❌
Should be: `npm run build` ✅

## Step-by-Step Build Process

### 1. Clean Build
```bash
# Remove old build files
rm -rf .next

# Or on Windows:
rmdir /s /q .next

# Install dependencies (if needed)
npm install

# Build the project
npm run build
```

### 2. Common Build Issues & Fixes

#### Issue: TypeScript Errors
```bash
# Check for TypeScript errors first
npm run type-check

# Or manually:
npx tsc --noEmit
```

#### Issue: Missing Dependencies
```bash
# Reinstall all dependencies
rm -rf node_modules
npm install
```

#### Issue: Environment Variables
```bash
# Make sure .env.local has:
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
```

#### Issue: Cache Problems
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

### 3. Test Build Locally
```bash
# After successful build
npm start

# Visit: http://localhost:3000
```

### 4. Check for Errors

If build fails, look for:
- ❌ TypeScript errors
- ❌ Missing imports
- ❌ Syntax errors
- ❌ Missing environment variables

## Expected Build Output

```
✓ Compiled successfully
✓ Linting and checking validity of types
✓ Collecting page data
✓ Generating static pages (15/15)
✓ Collecting build traces
✓ Finalizing page optimization

Route (app)                              Size     First Load JS
┌ ○ /                                    5.2 kB         95 kB
├ ○ /dashboard                           8.1 kB         98 kB
├ ○ /faq                                 3.4 kB         93 kB
└ ○ /login                               4.2 kB         94 kB
```

## Deployment Commands

### Deploy to Vercel
```bash
# Install Vercel CLI (if not installed)
npm i -g vercel

# Login
vercel login

# Deploy to production
vercel --prod
```

### Or Use Vercel Dashboard
1. Go to vercel.com
2. Import your GitHub repo
3. Configure environment variables
4. Deploy!

## Pre-Deployment Checklist

Before deploying, make sure:
- [ ] Build completes successfully
- [ ] No TypeScript errors
- [ ] Environment variables set
- [ ] Database migrations run
- [ ] All features tested locally

## Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server

# Building
npm run build            # Build for production
npm start                # Run production build

# Checking
npm run lint             # Check for linting errors
npx tsc --noEmit        # Check TypeScript

# Deploying
vercel --prod           # Deploy to Vercel
```

## Troubleshooting

### Build is Slow
- Clear `.next` folder
- Check for large dependencies
- Optimize images

### Build Fails
1. Check error message
2. Fix the issue
3. Clear cache
4. Try again

### TypeScript Errors
```bash
# See all errors
npx tsc --noEmit

# Fix them one by one
# Then rebuild
npm run build
```

## Environment Variables for Production

In Vercel Dashboard, add:
```
NEXT_PUBLIC_SUPABASE_URL=your_production_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_key
NEXT_PUBLIC_SITE_URL=https://connect.scify-tech.com
```

## Post-Build Testing

After successful build:
```bash
# Start production server locally
npm start

# Test these pages:
http://localhost:3000/
http://localhost:3000/login
http://localhost:3000/dashboard
http://localhost:3000/faq
http://localhost:3000/demo/qr-showcase
```

## Success Indicators

✅ Build completes without errors
✅ All pages load correctly
✅ No console errors
✅ Mobile responsive
✅ Fast loading times

## Next Steps After Successful Build

1. ✅ Build completes
2. ✅ Test locally with `npm start`
3. ✅ Deploy to Vercel
4. ✅ Test production site
5. ✅ Set up analytics
6. ✅ Launch!

## Need Help?

If build fails:
1. Read the error message carefully
2. Check the line number mentioned
3. Fix the issue
4. Clear cache and rebuild

Common fixes:
- Missing semicolon
- Wrong import path
- Typo in variable name
- Missing dependency

## You Got This! 💪

Just run: `npm run build` (not builed 😄)

Good luck! 🚀
