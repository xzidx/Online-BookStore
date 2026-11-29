
import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'

function Wishlist() {
  // Temporary empty wishlist
  const wishlistItems = []

  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

        {/* Page Heading */}
        <div className="text-center">
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-gray-400">
            YOUR FAVORITES
          </p>

          <h1 className="font-serif text-4xl font-bold text-black md:text-6xl">
            My Wishlist
          </h1>

          <p className="mt-5 text-sm text-gray-500">
            Keep the books you love in one place.
          </p>
        </div>

        {/* Wishlist Content */}
        {wishlistItems.length === 0 ? (
          <div className="mx-auto mt-20 max-w-md text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
              <Heart size={32} strokeWidth={1.5} className="text-gray-400" />
            </div>

            <h2 className="mt-7 font-serif text-2xl font-semibold text-black">
              Your wishlist is empty
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              You haven't saved any books yet. Explore our collection
              and add your favorite books to your wishlist.
            </p>

            <Link
              to="/books"
              className="mt-8 inline-flex items-center gap-3 bg-black px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-gray-800"
            >
              <ShoppingBag size={18} />
              Explore Books
            </Link>

          </div>
        ) : (
          <div>
            {/* Wishlist books will appear here */}
          </div>
        )}

      </section>
    </main>
  )
}

export default Wishlist
