# Production Deployment Checklist

## Before First Deploy

### Security
- [ x] Rate limiting implemented and tested
- [ x] Input validation added to all API routes
- [ x] XSS sanitization in place
- [ x] NEXTAUTH_SECRET generated (32+ characters)
- [ ] All environment variables set in hosting platform
- [ x] Security headers configured in next.config.ts

### Database
- [ x] Production database created (Neon)
- [ x] Connection pooling enabled
- [ x] Migrations run: `npm run migrate:prod`
- [ x] Database indexes created for performance

### OAuth Setup
- [ ] Spotify OAuth redirect URIs updated to production domain
- [ ] Google OAuth redirect URIs updated (if using)
- [ ] Test OAuth flow in production

### Code Cleanup
- [ x] Remove any test/debug endpoints
- [ x] Remove console.logs in production code
- [ x] Check for hardcoded secrets (should use env vars)
- [ ] Remove unused dependencies

### Testing
- [ ] Run production check: `npm run production-check`
- [ ] Test build locally: `npm run build:prod`
- [ ] Test rate limiting works
- [ ] Test authentication flow
- [ ] Test playlist creation (authenticated & unauthenticated)

## Deployment Steps

1. **Set Environment Variables** in your hosting platform:
   - All variables from `.env.local`
   - Update URLs to production domain
   - Verify NEXTAUTH_SECRET is secure

2. **Update OAuth Redirect URIs:**
   - Spotify: https://your-domain.com/api/auth/callback/spotify
   - Google: https://your-domain.com/api/auth/callback/google

3. **Deploy:**
```bash
   git push origin main
```

4. **Run Database Migrations:**
```bash
   npm run migrate:prod
```

5. **Verify Production:**
   - [ ] Visit your site (HTTPS working)
   - [ ] Test login with Spotify
   - [ ] Test playlist creation
   - [ ] Check rate limiting (try exceeding limits)
   - [ ] Monitor error logs

## Post-Deployment

- [ ] Set up monitoring (Vercel Analytics, Sentry, etc.)
- [ ] Configure custom domain (if applicable)
- [ ] Set up automated backups for database
- [ ] Document any production issues
- [ ] Monitor Upstash Redis usage

## Rollback Plan

If something goes wrong:
1. Revert to previous deployment in hosting platform
2. Check error logs
3. Test fixes locally
4. Redeploy