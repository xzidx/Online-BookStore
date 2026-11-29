import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()

  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const successMessage = location.state?.message

  async function handleLogin(e) {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:8080/api/users/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || data.detail || 'Invalid email or password'
        )
      }

      // Save user through AuthContext
      login(data)

      // Redirect after successful login
      navigate('/')
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-white px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Logo */}
        <Link to="/" className="font-serif text-2xl font-bold text-black">
          BOOKS.
        </Link>

        <div className="mx-auto mt-12 grid max-w-5xl items-center gap-12 lg:mt-16 lg:grid-cols-2 lg:gap-20">

          {/* Login Form */}
          <div className="mx-auto w-full max-w-md">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              Welcome Back
            </p>

            <h1 className="font-serif text-4xl font-bold text-black">
              Sign in to your account
            </h1>

            <p className="mt-3 text-sm text-gray-500">
              Welcome back! Enter your details to continue.
            </p>

            {/* Success Message */}
            {successMessage && (
              <div className="mt-6 bg-green-50 p-3 text-sm text-green-700">
                {successMessage}
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mt-6 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-9 space-y-6">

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
                  placeholder="Enter your password"
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-black"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 bg-black py-3.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Signing In...' : 'Sign In'}

                {!loading && <ArrowRight size={16} />}
              </button>

            </form>

            {/* Register Link */}
            <p className="mt-7 text-center text-sm text-gray-500">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="font-semibold text-black underline underline-offset-4"
              >
                Register
              </Link>
            </p>

            {/* Back Home */}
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
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200"
              alt="Beautiful library"
              className="h-full w-full object-cover"
            />
          </div>

        </div>
      </div>
    </main>
  )
}

export default Login