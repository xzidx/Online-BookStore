function BookCard({
  book,
  wishlist,
  onToggleWishlist,
  onSelectBook,
  onAddToCart,
}) {
  const isFavorite = wishlist.includes(book.id)

  return (
    <article className="group overflow-hidden rounded-xl border border-stone-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Book Image */}
      <div className="relative flex h-48 items-center justify-center bg-[#F5F3EF] p-4 sm:h-56 sm:p-5 lg:h-64">

        <img
          src={book.image}
          alt={book.title}
          loading="lazy"
          className="h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
        />

        {/* Wishlist */}
        <button
          onClick={() => onToggleWishlist(book.id)}
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg shadow-sm transition hover:text-red-500 sm:right-3 sm:top-3 sm:h-9 sm:w-9"
        >
          {isFavorite ? "♥" : "♡"}
        </button>

        {book.featured && (
          <span className="absolute left-2 top-2 rounded-full bg-stone-900 px-2 py-1 text-[10px] text-white sm:left-3 sm:top-3 sm:text-xs">
            Featured
          </span>
        )}
      </div>

      {/* Book Information */}
      <div className="p-3 sm:p-4">

        <p className="mb-1 text-[10px] uppercase tracking-wider text-stone-400 sm:text-xs">
          {book.category}
        </p>

        <h3 className="mb-1 line-clamp-2 min-h-10 text-sm font-semibold text-stone-800 sm:min-h-12 sm:text-base">
          {book.title}
        </h3>

        <p className="mb-3 truncate text-xs text-stone-500 sm:text-sm">
          {book.author}
        </p>

        <div className="mb-3 flex items-center justify-between gap-1">
          <span className="text-sm font-semibold text-stone-900 sm:text-base">
            ${book.price.toFixed(2)}
          </span>

          <span className="text-xs text-amber-600 sm:text-sm">
            ★ {book.rating}
          </span>
        </div>

        <button
          onClick={() => onAddToCart(book)}
          className="w-full rounded-lg bg-stone-900 py-2 text-xs font-medium text-white transition hover:bg-stone-700 sm:py-2.5 sm:text-sm"
        >
          Add to Cart
        </button>

        <button
          onClick={() => onSelectBook(book)}
          className="mt-2 w-full py-1 text-xs text-stone-500 transition hover:text-stone-900 sm:text-sm"
        >
          View Details
        </button>

      </div>
    </article>
  )
}

export default BookCard