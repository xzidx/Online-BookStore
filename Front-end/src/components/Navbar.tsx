import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  Heart,
  ShoppingBag,
  Search,
  Menu,
  X,
  User,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Books', href: '/books' },
  { name: 'Categories', href: '/categories' },
  { name: 'About', href: '/about' },
]

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { user } = useAuth()

  const accountLink = user ? '/profile' : '/login'

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="font-serif text-2xl font-bold tracking-wide text-black"
        >
          BOOKS.
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.href}
              className={({ isActive }) =>
                `text-sm transition ${
                  isActive
                    ? 'font-semibold text-black'
                    : 'text-gray-500 hover:text-black'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-5">

          <button
            aria-label="Search"
            className="text-gray-700 transition hover:text-black"
          >
            <Search size={20} />
          </button>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="hidden text-gray-700 transition hover:text-black sm:block"
          >
            <Heart size={20} />
          </Link>

          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="text-gray-700 transition hover:text-black"
          >
            <ShoppingBag size={20} />
          </Link>

          {/* Account */}
          <Link
            to={accountLink}
            aria-label="Account"
            className="text-gray-700 transition hover:text-black"
          >
            <User size={20} />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            className="text-gray-700 md:hidden"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `text-sm ${
                    isActive
                      ? 'font-semibold text-black'
                      : 'text-gray-500'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <Link
              to={accountLink}
              onClick={() => setIsMenuOpen(false)}
              className="text-sm text-gray-500"
            >
              My Account
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar