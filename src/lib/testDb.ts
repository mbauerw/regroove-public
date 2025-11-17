import { prisma } from './prisma'
import { sanitizeInput, sanitizePlaylistData } from './sanitize'
import { 
  spotifyIdSchema, 
  playlistNameSchema, 
  emailSchema,
  validateSpotifyId,
  validatePlaylistName 
} from './validation'
import { z } from 'zod'

export async function testDatabaseConnection() {
  try {
    await prisma.$connect()
    console.log('✅ Database connected successfully')
    
    // Test queries
    const userCount = await prisma.user.count()
    const trackCount = await prisma.track.count()
    const artistCount = await prisma.artist.count()
    
    console.log(`📊 Database stats:`)
    console.log(`   Users: ${userCount}`)
    console.log(`   Tracks: ${trackCount}`)
    console.log(`   Artists: ${artistCount}`)
    
    return true
  } catch (error) {
    console.error('❌ Database connection failed:', error)
    return false
  } finally {
    await prisma.$disconnect()
  }
}

export async function testXSSSanitization() {
  console.log('\n🧪 Testing XSS Sanitization...')
  
  const testCases = [
    {
      input: '<script>alert("XSS")</script>My Playlist',
      expected: 'My Playlist',
      description: 'Script tag removal'
    },
    {
      input: '<img src=x onerror=alert("XSS")>',
      expected: '',
      description: 'Image with event handler'
    },
    {
      input: 'Normal Playlist Name',
      expected: 'Normal Playlist Name',
      description: 'Normal text (no changes)'
    },
    {
      input: '<b>Bold</b> and <i>Italic</i>',
      expected: 'Bold and Italic',
      description: 'HTML formatting tags'
    },
    {
      input: 'javascript:alert("XSS")',
      expected: 'javascript:alert("XSS")',
      description: 'JavaScript protocol (text only)'
    }
  ]
  
  let passed = 0
  let failed = 0
  
  for (const test of testCases) {
    const result = sanitizeInput(test.input)
    const success = result === test.expected
    
    if (success) {
      console.log(`✅ ${test.description}`)
      console.log(`   Input:  "${test.input}"`)
      console.log(`   Output: "${result}"`)
      passed++
    } else {
      console.log(`❌ ${test.description}`)
      console.log(`   Input:    "${test.input}"`)
      console.log(`   Expected: "${test.expected}"`)
      console.log(`   Got:      "${result}"`)
      failed++
    }
  }
  
  console.log(`\n📊 XSS Sanitization: ${passed} passed, ${failed} failed`)
  return failed === 0
}

export async function testInputValidation() {
  console.log('\n🧪 Testing Input Validation...')
  
  const testCases = [
    // Spotify ID tests
    {
      schema: spotifyIdSchema,
      input: '1234567890123456789012', // Valid 22-char alphanumeric
      shouldPass: true,
      description: 'Valid Spotify ID'
    },
    {
      schema: spotifyIdSchema,
      input: '123456789012345678901', // Only 21 chars
      shouldPass: false,
      description: 'Invalid Spotify ID (too short)'
    },
    {
      schema: spotifyIdSchema,
      input: '12345678901234567890123', // 23 chars
      shouldPass: false,
      description: 'Invalid Spotify ID (too long)'
    },
    {
      schema: spotifyIdSchema,
      input: '1234567890123456789!@#', // Special characters
      shouldPass: false,
      description: 'Invalid Spotify ID (special chars)'
    },
    
    // Playlist name tests
    {
      schema: playlistNameSchema,
      input: 'My Awesome Playlist',
      shouldPass: true,
      description: 'Valid playlist name'
    },
    {
      schema: playlistNameSchema,
      input: '',
      shouldPass: false,
      description: 'Empty playlist name'
    },
    {
      schema: playlistNameSchema,
      input: 'a'.repeat(101),
      shouldPass: false,
      description: 'Playlist name too long (>100 chars)'
    },
    
    // Email tests
    {
      schema: emailSchema,
      input: 'user@example.com',
      shouldPass: true,
      description: 'Valid email'
    },
    {
      schema: emailSchema,
      input: 'invalid-email',
      shouldPass: false,
      description: 'Invalid email'
    },
    {
      schema: emailSchema,
      input: 'user@',
      shouldPass: false,
      description: 'Incomplete email'
    }
  ]
  
  let passed = 0
  let failed = 0
  
  for (const test of testCases) {
    try {
      test.schema.parse(test.input)
      if (test.shouldPass) {
        console.log(`✅ ${test.description}`)
        passed++
      } else {
        console.log(`❌ ${test.description} - Expected to fail but passed`)
        failed++
      }
    } catch (error) {
      if (!test.shouldPass) {
        console.log(`✅ ${test.description}`)
        passed++
      } else {
        console.log(`❌ ${test.description} - Expected to pass but failed`)
        if (error instanceof z.ZodError) {
          console.log(`   Error: ${error.errors[0].message}`)
        }
        failed++
      }
    }
  }
  
  console.log(`\n📊 Input Validation: ${passed} passed, ${failed} failed`)
  return failed === 0
}

export async function testRateLimiting() {
  console.log('\n🧪 Testing Rate Limiting...')
  console.log('⚠️  Note: This test requires your dev server to be running')
  console.log('    Run this from the browser console instead:\n')
  
  const testScript = `
// Test general rate limit (10 requests in 10 seconds)
console.log('Testing general rate limit...')
for (let i = 0; i < 15; i++) {
  fetch('/api/spotify/playlists/create', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Test Playlist ' + i })
  })
    .then(r => r.json())
    .then(data => {
      if (data.error && data.error.includes('Too many requests')) {
        console.log(\`✅ Request \${i}: Rate limited (expected after 10)\`)
      } else if (i < 10) {
        console.log(\`✅ Request \${i}: Succeeded (expected)\`)
      } else {
        console.log(\`❌ Request \${i}: Should have been rate limited\`)
      }
    })
    .catch(err => console.error(\`Request \${i} failed:\`, err))
}
  `
  
  console.log(testScript)
  console.log('\n💡 Copy and paste the above code into your browser console to test rate limiting')
  
  return true
}

export async function testSanitizePlaylistData() {
  console.log('\n🧪 Testing Playlist Data Sanitization...')
  
  const testData = {
    name: '<script>alert("xss")</script>Playlist',
    description: '<img src=x onerror=alert(1)>Description',
    public: true,
    otherField: 'unchanged'
  }
  
  const sanitized = sanitizePlaylistData(testData)
  
  console.log('Input:', testData)
  console.log('Output:', sanitized)
  
  const nameClean = sanitized.name === 'Playlist'
  const descClean = sanitized.description === 'Description'
  const otherPreserved = sanitized.otherField === 'unchanged'
  
  if (nameClean && descClean && otherPreserved) {
    console.log('✅ Playlist data sanitization working correctly')
    return true
  } else {
    console.log('❌ Playlist data sanitization failed')
    return false
  }
}

export async function testValidationHelpers() {
  console.log('\n🧪 Testing Validation Helper Functions...')
  
  const spotifyIdTests = [
    { id: '1234567890123456789012', expected: true },
    { id: '123', expected: false },
    { id: 'invalid!@#$%^&*()[]{}', expected: false },
  ]
  
  const nameTests = [
    { name: 'Valid Playlist', expected: true },
    { name: '', expected: false },
    { name: 'a'.repeat(101), expected: false },
  ]
  
  let passed = 0
  let failed = 0
  
  console.log('Testing validateSpotifyId():')
  for (const test of spotifyIdTests) {
    const result = validateSpotifyId(test.id)
    if (result === test.expected) {
      console.log(`✅ "${test.id.substring(0, 20)}..." => ${result}`)
      passed++
    } else {
      console.log(`❌ "${test.id.substring(0, 20)}..." expected ${test.expected}, got ${result}`)
      failed++
    }
  }
  
  console.log('\nTesting validatePlaylistName():')
  for (const test of nameTests) {
    const result = validatePlaylistName(test.name)
    const displayName = test.name.length > 20 ? test.name.substring(0, 20) + '...' : test.name
    if (result === test.expected) {
      console.log(`✅ "${displayName}" => ${result}`)
      passed++
    } else {
      console.log(`❌ "${displayName}" expected ${test.expected}, got ${result}`)
      failed++
    }
  }
  
  console.log(`\n📊 Validation Helpers: ${passed} passed, ${failed} failed`)
  return failed === 0
}

export async function runAllTests() {
  console.log('🚀 Running All Security & Validation Tests\n')
  console.log('=' .repeat(60))
  
  const results = {
    database: await testDatabaseConnection(),
    xss: await testXSSSanitization(),
    validation: await testInputValidation(),
    sanitizeData: await testSanitizePlaylistData(),
    helpers: await testValidationHelpers(),
    rateLimiting: await testRateLimiting(),
  }
  
  console.log('\n' + '='.repeat(60))
  console.log('\n📊 Final Results:')
  console.log(`   Database Connection: ${results.database ? '✅' : '❌'}`)
  console.log(`   XSS Sanitization: ${results.xss ? '✅' : '❌'}`)
  console.log(`   Input Validation: ${results.validation ? '✅' : '❌'}`)
  console.log(`   Sanitize Playlist Data: ${results.sanitizeData ? '✅' : '❌'}`)
  console.log(`   Validation Helpers: ${results.helpers ? '✅' : '❌'}`)
  console.log(`   Rate Limiting: ${results.rateLimiting ? '⚠️  Manual test' : '❌'}`)
  
  const allPassed = Object.values(results).every(r => r === true)
  
  if (allPassed) {
    console.log('\n🎉 All tests passed!')
  } else {
    console.log('\n⚠️  Some tests failed. Please review the output above.')
  }
  
  return results
}