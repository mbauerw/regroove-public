import * as dotenv from 'dotenv'
import path from 'path'

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') })

import { prisma } from '../lib/prisma'

async function productionCheck() {
  console.log('🔍 Running Production Readiness Checks...\n')
  
  const checks = {
    'Environment Variables': {
      'NODE_ENV is production': process.env.NODE_ENV === 'production',
      'NEXTAUTH_SECRET exists': !!process.env.NEXTAUTH_SECRET,
      'NEXTAUTH_SECRET length >= 32': (process.env.NEXTAUTH_SECRET?.length ?? 0) >= 32,
      'DATABASE_URL exists': !!process.env.DATABASE_URL,
      'NEXTAUTH_URL uses HTTPS': process.env.NEXTAUTH_URL?.startsWith('https://') ?? false,
      'SPOTIFY_CLIENT_ID exists': !!process.env.SPOTIFY_CLIENT_ID,
      'SPOTIFY_CLIENT_SECRET exists': !!process.env.SPOTIFY_CLIENT_SECRET,
    },
    'Security Features': {
      'Rate limiting configured': !!process.env.UPSTASH_REDIS_REST_URL && !!process.env.UPSTASH_REDIS_REST_TOKEN,
      'Admin ID configured': !!process.env.RG_ID,
    },
    'Database': {
      'Connection': false,
      'Can query users': false,
    }
  }
  
  // Test database connection
  try {
    await prisma.$connect()
    checks['Database']['Connection'] = true
    
    // Try a simple query
    await prisma.user.count()
    checks['Database']['Can query users'] = true
    
    await prisma.$disconnect()
  } catch (error) {
    console.error('❌ Database check failed:', error)
  }
  
  // Display results
  console.log('📊 Check Results:\n')
  for (const [category, categoryChecks] of Object.entries(checks)) {
    console.log(`${category}:`)
    for (const [check, passed] of Object.entries(categoryChecks)) {
      const icon = passed ? '✅' : '❌'
      console.log(`  ${icon} ${check}`)
    }
    console.log('')
  }
  
  // Determine if all checks passed
  const allPassed = Object.values(checks).every(
    category => Object.values(category).every(check => check === true)
  )
  
  if (!allPassed) {
    console.error('❌ Production checks failed! Please fix the issues above.')
    process.exit(1)
  } else {
    console.log('✅ All production checks passed! Ready to deploy.')
    process.exit(0)
  }
}

productionCheck().catch((error) => {
  console.error('Production check script failed:', error)
  process.exit(1)
})