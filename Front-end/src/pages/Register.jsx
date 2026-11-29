import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

function Register() {
  const navigate = useNavigate()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleRegister(e) {
    e.preventDefault()

    setError('')

    // Check password confirmation
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('http://localhost:8080/api/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName,
          email,
          password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || data.detail || 'Registration failed')
      }

      // Go to login after successful registration
      navigate('/login', {
        state: {
          message: 'Your account has been created successfully. Please sign in.',
        },
      })

    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-white px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl">

        <Link to="/" className="font-serif text-2xl font-bold text-black">
          BOOKS.
        </Link>

        <div className="mx-auto mt-12 grid max-w-5xl items-center gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-20">

          {/* Register Form */}
          <div className="mx-auto w-full max-w-md">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              Create Account
            </p>

            <h1 className="font-serif text-4xl font-bold text-black">
              Join our bookstore
            </h1>

            <p className="mt-3 text-sm text-gray-500">
              Create an account to discover and enjoy your favorite books.
            </p>

            {/* Error Message */}
            {error && (
              <div className="mt-6 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleRegister} className="mt-9 space-y-5">

              {/* Full Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-black">
                  Full Name
                </label>

                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-black">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black"
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-medium text-black">
                  Password
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  minLength={6}
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="mb-2 block text-sm font-medium text-black">
                  Confirm Password
                </label>

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  minLength={6}
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 bg-black py-3.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Creating Account...' : 'Create Account'}
                {!loading && <ArrowRight size={16} />}
              </button>

            </form>

            <p className="mt-7 text-center text-sm text-gray-500">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-semibold text-black underline underline-offset-4"
              >
                Sign In
              </Link>
            </p>

            <Link
              to="/"
              className="mt-8 block text-center text-xs text-gray-400 transition hover:text-black"
            >
              ← Back to Home
            </Link>

          </div>

          {/* Image */}
          <div className="hidden h-[520px] lg:block">
            <img
              src="https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?q=80&w=1200"
              alt="Reading a book"
              className="h-full w-full object-cover"
            />
          </div>

        </div>
      </div>
    </main>
  )
}

export default Register