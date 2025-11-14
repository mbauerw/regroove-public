'use client'

import { signIn, useSession } from 'next-auth/react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

const testimonials = [
  {
    quote: "ReGroove made me a new playlist. It was cool, I guess.",
    author: "M",
    name: "Music Lover",
    title: "ReGroove User"
  },
  // {
  //   quote: "",
  //   author: "S",
  //   name: "Sarah Chen",
  //   title: "Indie Music Enthusiast"
  // },
  // {
  //   quote: "Finally, a music platform that actually understands my taste. The smart playlists are game-changing!",
  //   author: "J",
  //   name: "James Rodriguez",
  //   title: "DJ & Producer"
  // },
  // {
  //   quote: "I love how ReGroove adapts to my mood throughout the day. It's like having a personal music curator.",
  //   author: "A",
  //   name: "Aisha Patel",
  //   title: "Music Blogger"
  // },
  // {
  //   quote: "The seamless Spotify integration and intelligent recommendations make this my go-to music companion.",
  //   author: "D",
  //   name: "David Kim",
  //   title: "Audio Engineer"
  // }
]

export default function LoginPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [isRegistering, setIsRegistering] = useState(false)
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(testimonials[0])

  // Randomly select a testimonial on page load
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * testimonials.length)
    setCurrentTestimonial(testimonials[randomIndex])
  }, [])

  useEffect(() => {
    const urlError = searchParams.get('error')
    if (urlError) {
      const errorMessages: { [key: string]: string } = {
        'CredentialsSignin': 'Invalid email or password',
        'Email and password are required': 'Please fill in all fields',
        'No account found with this email address': 'No account found with this email',
        'Incorrect password': 'Incorrect password',
        'This account was created with Google. Please sign in with Google.': 'Please use Google sign-in for this account'
      }
      setError(errorMessages[urlError] || 'Sign in failed. Please try again.')
    }
  }, [searchParams])

  useEffect(() => {
    if (session) {
      router.push('/')
    }
  }, [session, router])

  const handleCredentialsSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    if (result?.ok) {
      router.push('/')
    } else if (result?.error) {
      const errorMessages: { [key: string]: string } = {
        'CredentialsSignin': 'Invalid email or password',
        'Email and password are required': 'Please fill in all fields',
        'No account found with this email address': 'No account found with this email',
        'Incorrect password': 'Incorrect password',
        'This account was created with Google. Please sign in with Google.': 'Please use Google sign-in for this account'
      }
      setError(errorMessages[result.error] || 'Sign in failed. Please try again.')
    }
    setLoading(false)
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name })
      })

      const data = await response.json()

      if (response.ok) {
        setError('')
        setIsRegistering(false)
        await signIn('credentials', { email, password, redirect: false })
        router.push('/')
      } else {
        setError(data.error || 'Registration failed')
      }
    } catch (error) {
      setError('Registration failed. Please try again.')
    }
    setLoading(false)
  }

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-950">
        <div className="text-gray-400">Loading...</div>
      </div>
    )
  }

  if (session) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-950">
        <div className="text-gray-400">Redirecting...</div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen w-screen bg-gray-950">
      <div className="flex flex-1 w-full overflow-y-hidden">
        <div className="flex-grow h-full overflow-y-auto">
          <div className="relative flex flex-col bg-gray-900 min-h-screen">
            {/* Navigation */}
            <div className="absolute top-0 w-full px-8 mx-auto sm:px-6 lg:px-8 mt-6">
              <nav className="relative flex items-center justify-between sm:h-10">
                <div className="flex items-center flex-grow flex-shrink-0 lg:flex-grow-0">
                  <div className="flex items-center justify-between w-full md:w-auto">
                    <a href="/" className="text-2xl font-bold text-white">
                      ReGroove
                    </a>
                  </div>
                </div>
              </nav>
            </div>

            <div className="flex flex-1 h-full">
              {/* Left side - Form */}
              <main className="flex flex-col items-center flex-1 flex-shrink-0 px-5 pt-16 pb-8 border-r shadow-lg bg-gray-950 border-gray-800">
                <div className="flex-1 flex flex-col justify-center w-[330px] sm:w-[384px]">
                  <div className="mb-10">
                    <h1 className="mt-8 mb-2 text-2xl lg:text-3xl text-white font-bold">
                      {isRegistering ? 'Create your account' : 'Welcome back'}
                    </h1>
                    <h2 className="text-sm text-gray-400">
                      {isRegistering ? 'Sign up to get started' : 'Sign in to your account'}
                    </h2>
                  </div>

                  {error && (
                    <div className="mb-5 bg-red-900/20 border border-red-800 text-red-400 px-4 py-3 rounded-md text-sm">
                      {error}
                    </div>
                  )}

                  <div className="flex flex-col gap-5">
                    {/* Spotify Sign In */}
                    <button
                      onClick={() => signIn('spotify')}
                      disabled={loading}
                      className="relative w-full flex items-center justify-center space-x-2 text-base px-4 py-2 h-[42px] rounded-md border border-gray-700 bg-gray-800 hover:bg-gray-750 text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Image src='/Spotify_Primary_Logo_RGB_Green.png' alt='' height={35} width={35} />
                      <span className="truncate">
                        {isRegistering ? 'Sign up with' : 'Connect'} Spotify for full features
                      </span>
                    </button>


                    {/* Google Sign In */}
                    {/* <button
                      onClick={() => signIn('google')}
                      disabled={loading}
                      className="relative w-full flex items-center justify-center space-x-2 text-base px-4 py-2 h-[42px] rounded-md border border-gray-700 bg-gray-800 hover:bg-gray-750 text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="currentColor"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                      <span className="truncate">
                        {isRegistering ? 'Sign up' : 'Continue'} with Google
                      </span>
                    </button> */}

                    {/* Divider */}
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-700"></div>
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 text-sm bg-gray-950 text-gray-400">or</span>
                      </div>
                    </div>

                    {/* Credentials Form */}
                    <form
                      onSubmit={isRegistering ? handleRegister : handleCredentialsSignIn}
                      className="flex flex-col gap-4"
                    >
                      <h2 className="text-sm text-gray-400">
                        {isRegistering ? 'Sign up for Regroove ' : 'Sign in to ReGroove'}
                      </h2>

                      {/* Google Sign In */}
                      <button
                        onClick={() => signIn('google')}
                        disabled={loading}
                        className="relative w-full flex items-center justify-center space-x-2 text-base px-4 py-2 h-[42px] rounded-md border border-gray-700 bg-gray-800 hover:bg-gray-750 text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                          <path
                            fill="currentColor"
                            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          />
                          <path
                            fill="currentColor"
                            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          />
                          <path
                            fill="currentColor"
                            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                          />
                          <path
                            fill="currentColor"
                            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                          />
                        </svg>
                        <span className="truncate">
                          {isRegistering ? 'Sign up' : 'Continue'} with Google
                        </span>
                      </button>

                      {isRegistering && (
                        <div className="flex flex-col gap-2">
                          <label htmlFor="name" className="text-sm text-white">
                            Full Name
                          </label>
                          <input
                            type="text"
                            id="name"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required={isRegistering}
                            className="w-full rounded-md border border-gray-700 bg-gray-900/50 px-3 py-2 h-[34px] text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          />
                        </div>
                      )}

                      

                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-sm text-white">
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          placeholder="you@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          autoComplete="email"
                          required
                          className="w-full rounded-md border border-gray-700 bg-gray-900/50 px-3 py-2 h-[34px] text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>

                      <div className="relative">
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between items-center">
                            <label htmlFor="password" className="text-sm text-white">
                              Password
                            </label>
                            {!isRegistering && (
                              <a
                                href="/forgot-password"
                                className="text-sm text-gray-400 hover:text-gray-300"
                              >
                                Forgot Password?
                              </a>
                            )}
                          </div>
                          <div className="relative">
                            <input
                              type={showPassword ? 'text' : 'password'}
                              id="password"
                              placeholder="••••••••"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              autoComplete={isRegistering ? 'new-password' : 'current-password'}
                              required
                              className="w-full rounded-md border border-gray-700 bg-gray-900/50 px-3 py-2 h-[34px] text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent pr-10"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-1 top-1 px-1.5 h-[26px] rounded-md border border-gray-700 bg-gray-800 hover:bg-gray-750 text-gray-400 transition-all duration-200"
                              title={showPassword ? 'Hide password' : 'Show password'}
                            >
                              {showPassword ? (
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                </svg>
                              ) : (
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center text-base px-4 py-2 h-[42px] rounded-md bg-green-600 hover:bg-green-700 text-white font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                      >
                        {loading ? 'Loading...' : isRegistering ? 'Create Account' : 'Sign In'}
                      </button>
                    </form>
                  </div>

                  <div className="self-center my-8 text-sm">
                    <span className="text-gray-400">
                      {isRegistering ? 'Already have an account?' : "Don't have an account?"}
                    </span>{' '}
                    <button
                      onClick={() => {
                        setIsRegistering(!isRegistering)
                        setError('')
                      }}
                      className="underline text-white hover:text-gray-300 transition-colors"
                    >
                      {isRegistering ? 'Sign In' : 'Sign Up Now'}
                    </button>
                  </div>

                  {!isRegistering && (
                    <div className="text-center text-xs text-gray-500 mb-4">
                      Test credentials: test@example.com / password123
                    </div>
                  )}
                </div>

                <div className="sm:text-center">
                  <p className="text-xs text-gray-500 sm:mx-auto sm:max-w-sm">
                    By continuing, you agree to ReGroove's Terms of Service and Privacy Policy,
                    and to receive periodic emails with updates.
                  </p>
                </div>
              </main>

              {/* Right side - Testimonial */}
              <aside className="flex-col items-center justify-center flex-1 flex-shrink hidden basis-1/4 xl:flex bg-gray-950">
                <div className="relative flex flex-col gap-6 max-w-lg">
                  <div className="absolute select-none -top-12 -left-11">
                    <span className="text-[160px] leading-none text-gray-800">"</span>
                  </div>
                  <blockquote className="z-10 text-3xl text-white">
                    {currentTestimonial.quote}
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-xl">
                      {currentTestimonial.author}
                    </div>
                    <div className="flex flex-col">
                      <cite className="not-italic font-medium text-gray-300">{currentTestimonial.name}</cite>
                      <span className="text-sm text-gray-500">{currentTestimonial.title}</span>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}