import { Link } from "react-router-dom"
import { books } from "../data/books"

const categoryDescriptions = {
  Fiction: "Explore stories, imagination, and exciting fictional worlds.",
  Business: "Learn about business, leadership, and entrepreneurship.",
  Technology: "Discover programming, computers, and innovation.",
  Romance: "Enjoy stories about love and relationships.",
  "Self Development": "Improve yourself and develop new skills.",
  Education: "Expand your knowledge and learn something new.",
}

function Categories() {
  // Get unique categories from books
  const categories = [...new Set(books.map((book) => book.category))]
    .filter(Boolean)
    .sort()

  return (
    <main className="min-h-screen bg-[#FAF9F6]">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

        {/* Heading */}
        <div className="text-center">
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-gray-500">
            FIND YOUR INTEREST
          </p>

          <h1 className="font-serif text-4xl font-bold text-black md:text-6xl">
            Book Categories
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500">
            Explore our book collections and discover something
            interesting to read.
          </p>
        </div>

        {/* Category Grid */}
        {categories.length > 0 ? (
          <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {categories.map((category) => {
              const bookCount = books.filter(
                (book) => book.category === category
              ).length

              return (
                <div
                  key={category}
                  className="border border-gray-200 bg-white p-8 transition-all duration-300 hover:border-black"
                >
                  <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
                    BOOK COLLECTION
                  </p>

                  <h2 className="font-serif text-2xl font-semibold text-black">
                    {category}
                  </h2>

                  <p className="mt-3 min-h-12 text-sm leading-7 text-gray-500">
                    {categoryDescriptions[category] ||
                      `Explore our collection of ${category.toLowerCase()} books.`}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                    <p className="text-sm text-gray-500">
                      {bookCount} {bookCount === 1 ? "Book" : "Books"}
                    </p>

                    <Link
                      to={`/books?category=${encodeURIComponent(category)}`}
                      className="text-sm font-medium text-black transition-colors hover:text-gray-500"
                    >
                      Explore Category →
                    </Link>
                  </div>
                </div>
              )
            })}

          </div>
        ) : (
          <div className="mt-16 bg-white px-6 py-16 text-center">
            <h2 className="font-serif text-2xl font-semibold text-black">
              No Categories Available
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Add books to your collection to see categories here.
            </p>
          </div>
        )}

      </section>
    </main>
  )
}

export default Categories