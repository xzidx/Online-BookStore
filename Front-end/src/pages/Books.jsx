import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"

import { books } from "../data/books"

import BookCard from "../components/BookCard"
import BookFilters from "../components/BookFilters"
import BookDetailsModal from "../components/BookDetailsModal"
import Newsletter from "../components/Newsletter"

function Books() {
  const [search, setSearch] = useState("")
  const [searchParams, setSearchParams] = useSearchParams()

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  )

  const [sort, setSort] = useState("default")

  const [wishlist, setWishlist] = useState([])
  const [cart, setCart] = useState([])

  const [selectedBook, setSelectedBook] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  const booksPerPage = 8

  // Update category when URL changes
  useEffect(() => {
    setCategory(searchParams.get("category") || "All")
    setCurrentPage(1)
  }, [searchParams])

  // Search and filter books
  let filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === "All" || book.category === category

    return matchesSearch && matchesCategory
  })

  // Sort books
  if (sort === "price-low") {
    filteredBooks.sort((a, b) => a.price - b.price)
  } else if (sort === "price-high") {
    filteredBooks.sort((a, b) => b.price - a.price)
  } else if (sort === "rating") {
    filteredBooks.sort((a, b) => b.rating - a.rating)
  } else if (sort === "name") {
    filteredBooks.sort((a, b) => a.title.localeCompare(b.title))
  }

  // Pagination
  const totalPages = Math.ceil(filteredBooks.length / booksPerPage)

  const startIndex = (currentPage - 1) * booksPerPage

  const displayedBooks = filteredBooks.slice(
    startIndex,
    startIndex + booksPerPage
  )

  // Featured book
  const featuredBook = books.find((book) => book.featured)

  // Wishlist
  function toggleWishlist(bookId) {
    setWishlist((previous) =>
      previous.includes(bookId)
        ? previous.filter((id) => id !== bookId)
        : [...previous, bookId]
    )
  }

  // Cart
  function addToCart(book) {
    setCart((previous) => [...previous, book])
    alert(`${book.title} added to cart!`)
  }

  // Change category
  function handleCategoryChange(value) {
    setCategory(value)

    setSearchParams(
      value === "All" ? {} : { category: value }
    )

    setCurrentPage(1)
  }

  // Clear filters
  function clearFilters() {
    setSearch("")
    setCategory("All")
    setSearchParams({})
    setCurrentPage(1)
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#FAF9F6]">

      {/* Page Heading */}
      <section className="px-4 pb-10 pt-12 text-center sm:px-6 sm:pb-14 sm:pt-16">

        <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-gray-500">
          OUR COLLECTION
        </p>

        <h1 className="mb-3 font-serif text-4xl font-bold text-black md:text-6xl">
          Discover Our Books
        </h1>

        <p className="mx-auto max-w-xl text-sm leading-7 text-gray-500">
          Find your next favorite book. Explore stories, knowledge, and ideas
          waiting to be discovered.
        </p>

      </section>

      {/* Featured Banner */}
      {featuredBook && (
        <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">

          <div className="grid grid-cols-1 overflow-hidden bg-gray-50 md:grid-cols-2">

            {/* Featured Information */}
            <div className="flex flex-col justify-center p-6 sm:p-10 md:p-12 lg:p-14">

              <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-gray-500">
                EDITOR'S CHOICE
              </p>

              <h2 className="mb-3 font-serif text-3xl font-bold text-black md:text-4xl">
                {featuredBook.title}
              </h2>

              <p className="mb-4 text-sm text-gray-500">
                By {featuredBook.author}
              </p>

              <p className="mb-5 max-w-md text-sm leading-7 text-gray-600">
                {featuredBook.description}
              </p>

              <p className="mb-5 text-lg font-semibold text-black">
                ${featuredBook.price.toFixed(2)}
              </p>

              <button
                onClick={() => setSelectedBook(featuredBook)}
                className="w-fit bg-black px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-gray-800"
              >
                Explore Book
              </button>

            </div>

            {/* Featured Image */}
            <div className="flex h-64 items-center justify-center bg-gray-50 p-8 sm:h-80 md:h-[400px] lg:h-[440px]">

              <img
                src={featuredBook.image}
                alt={featuredBook.title}
                className="h-full max-w-full object-contain drop-shadow-xl"
              />

            </div>

          </div>
        </section>
      )}

      {/* Book Collection */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">

        {/* Section Heading */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">

          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-gray-500">
              FIND YOUR NEXT READ
            </p>

            <h2 className="font-serif text-2xl font-bold text-black">
              Our Books
            </h2>
          </div>

          <p className="text-sm text-gray-500">
            {cart.length} cart · {wishlist.length} saved
          </p>

        </div>

        {/* Search and Filters */}
        <div className="mb-6 sm:mb-8">
          <BookFilters
            search={search}
            setSearch={(value) => {
              setSearch(value)
              setCurrentPage(1)
            }}
            category={category}
            setCategory={handleCategoryChange}
            sort={sort}
            setSort={(value) => {
              setSort(value)
              setCurrentPage(1)
            }}
          />
        </div>

        {/* Results Count */}
        <div className="mb-5 flex items-center justify-between sm:mb-6">

          <p className="text-sm text-gray-500">
            Showing {displayedBooks.length} of {filteredBooks.length} books
          </p>

          {(search || category !== "All") && (
            <button
              onClick={clearFilters}
              className="text-sm text-gray-600 underline transition hover:text-black"
            >
              Clear filters
            </button>
          )}

        </div>

        {/* Books Grid */}
        {displayedBooks.length > 0 ? (

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

            {displayedBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                wishlist={wishlist}
                onToggleWishlist={toggleWishlist}
                onSelectBook={setSelectedBook}
                onAddToCart={addToCart}
              />
            ))}

          </div>

        ) : (

          <div className="bg-gray-50 px-4 py-16 text-center sm:py-20">

            <h3 className="mb-2 font-serif text-xl font-semibold text-black">
              No books found
            </h3>

            <p className="text-sm text-gray-500">
              Try another search or category.
            </p>

          </div>

        )}

        {/* Pagination */}
        {totalPages > 1 && (

          <div className="mt-10 flex items-center justify-center gap-3 sm:mt-12 sm:gap-4">

            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="border border-gray-200 px-4 py-3 text-sm text-black transition hover:bg-gray-100 disabled:opacity-40"
            >
              Previous
            </button>

            <span className="text-sm text-gray-500">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="border border-gray-200 px-4 py-3 text-sm text-black transition hover:bg-gray-100 disabled:opacity-40"
            >
              Next
            </button>

          </div>

        )}

      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">
        <Newsletter />
      </section>

      {/* Book Details Modal */}
      <BookDetailsModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
        onAddToCart={addToCart}
      />

    </main>
  )
}

export default Books