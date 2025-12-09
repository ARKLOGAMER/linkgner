# Production Deployment Guide

## Pre-Deployment Checklist

### ✅ Code Quality
- [ ] All TypeScript errors resolved
- [ ] No console.log statements in production code
- [ ] All TODO comments addressed
- [ ] Code reviewed and tested

### ✅ Environment Variables
- [ ] `.env.local` configured for production
- [ ] Supabase URL and keys set
- [ ] All secrets secured
- [ ] No hardcoded credentials

### ✅ Database
- [ ] All migrations run successfully
- [ ] RLS policies tested
- [ ] Indexes created for performance
- [ ] Backup strategy in place

### ✅ Security
- [ ] HTTPS enabled
- [ ] CORS configured properly
- [ ] Rate limiting implemented
- [ ] Input validation in place
- [ ] XSS protection enabled

### ✅ Performance
- [ ] Images optimized
- [ ] Code minified
- [ ] Lazy loading implemented
- [ ] Caching strategy configured

### ✅ SEO
- [ ] Meta tags configured
- [ ] Sitemap generated
- [ ] robots.txt created
- [ ] Analytics integrated

### ✅ Testing
- [ ] All features tested
- [ ] Mobile responsiveness verified
- [ ] Cross-browser compatibility checked
- [ ] Load testing completed

## Deployment Steps

### 1. Prepare Environment

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Test production build locally
npm start
```

### 2. Environment Variables

Create `.env.production`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_production_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_key
NEXT_PUBLIC_SITE_URL=https://connect.scify-tech.com
```

### 3. Database Setup

Run migrations in Supabase:

```sql
-- Run in order:
1. supabase-setup.sql
2. supabase-migrations.sql
3. qr-codes-migration.sql (or qr-codes-fresh-migration.sql)
```

### 4. Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

Or use Vercel Dashboard:
1. Import GitHub repository
2. Configure environment variables
3. Deploy

### 5. Configure Custom Domain

In Vercel Dashboard:
1. Go to Project Settings → Domains
2. Add `connect.scify-tech.com`
3. Configure DNS records
4. Wait for SSL certificate

### 6. Post-Deployment

- [ ] Test all features in production
- [ ] Verify authentication works
- [ ] Check database connections
- [ ] Test QR code generation
- [ ] Verify profile pages load
- [ ] Check analytics tracking

## Monitoring

### Set Up Monitoring

1. **Vercel Analytics**
   - Enable in project settings
   - Monitor performance metrics

2. **Supabase Monitoring**
   - Check database performance
   - Monitor API usage
   - Review error logs

3. **Error Tracking**
   - Set up Sentry or similar
   - Configure error alerts
   - Monitor error rates

### Key Metrics to Track

- Page load times
- API response times
- Error rates
- User signups
- Profile views
- QR code scans

## Rollback Plan

If issues occur:

```bash
# Revert to previous deployment
vercel rollback

# Or redeploy specific version
vercel --prod [deployment-url]
```

## Maintenance

### Regular Tasks

**Daily:**
- Monitor error logs
- Check performance metrics
- Review user feedback

**Weekly:**
- Database backups
- Security updates
- Performance optimization

**Monthly:**
- Dependency updates
- Feature reviews
- User analytics review

## Troubleshooting

### Common Issues

**Build Failures:**
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

**Database Connection Issues:**
- Verify Supabase URL and keys
- Check RLS policies
- Review connection limits

**Performance Issues:**
- Enable caching
- Optimize images
- Review database queries
- Check bundle size

## Security Best Practices

### Production Security

1. **Environment Variables**
   - Never commit `.env` files
   - Use Vercel environment variables
   - Rotate keys regularly

2. **Database Security**
   - Enable RLS on all tables
   - Use prepared statements
   - Limit API access

3. **API Security**
   - Implement rate limiting
   - Validate all inputs
   - Use HTTPS only

4. **User Data**
   - Hash passwords
   - Encrypt sensitive data
   - Follow GDPR guidelines

## Performance Optimization

### Production Optimizations

1. **Code Splitting**
   ```tsx
   const Component = dynamic(() => import('./Component'))
   ```

2. **Image Optimization**
   ```tsx
   import Image from 'next/image'
   <Image src="/image.jpg" width={500} height={300} />
   ```

3. **Caching**
   ```tsx
   export const revalidate = 3600 // 1 hour
   ```

4. **Bundle Analysis**
   ```bash
   npm run build
   npm run analyze
   ```

## Backup Strategy

### Database Backups

1. **Automatic Backups**
   - Supabase provides daily backups
   - Configure retention period

2. **Manual Backups**
   ```bash
   # Export database
   pg_dump -h db.xxx.supabase.co -U postgres > backup.sql
   ```

3. **Backup Testing**
   - Test restore process monthly
   - Verify data integrity

## Scaling Considerations

### When to Scale

Monitor these metrics:
- Response times > 1s
- Database CPU > 80%
- Memory usage > 80%
- Error rate > 1%

### Scaling Options

1. **Vertical Scaling**
   - Upgrade Vercel plan
   - Upgrade Supabase tier

2. **Horizontal Scaling**
   - Add CDN (Cloudflare)
   - Implement caching layer
   - Use read replicas

3. **Database Optimization**
   - Add indexes
   - Optimize queries
   - Implement connection pooling

## Support & Maintenance

### Documentation
- Keep README updated
- Document API changes
- Maintain changelog

### User Support
- Set up support email
- Create FAQ page
- Monitor user feedback

### Updates
- Plan regular updates
- Test before deploying
- Communicate changes

## Success Metrics

### Track These KPIs

- **User Metrics**
  - Daily active users
  - Signup conversion rate
  - Profile completion rate

- **Performance Metrics**
  - Page load time < 2s
  - API response time < 500ms
  - Error rate < 0.1%

- **Business Metrics**
  - User retention rate
  - Feature adoption rate
  - User satisfaction score

## Final Checklist

Before going live:

- [ ] All features working
- [ ] Database migrations complete
- [ ] Environment variables set
- [ ] Custom domain configured
- [ ] SSL certificate active
- [ ] Monitoring enabled
- [ ] Backup strategy in place
- [ ] Error tracking configured
- [ ] Analytics integrated
- [ ] Documentation updated
- [ ] Team notified
- [ ] Rollback plan ready

## Launch! 🚀

Once everything is checked:

1. Deploy to production
2. Monitor for 24 hours
3. Gather user feedback
4. Iterate and improve

**Congratulations on your launch!** 🎉
