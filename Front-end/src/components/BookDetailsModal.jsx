function BookDetailsModal({ book, onClose, onAddToCart }) {
  if (!book) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl bg-[#FAF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl text-stone-500 shadow-sm transition hover:bg-stone-900 hover:text-white"
        >
          ×
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Book Image */}
          <div className="flex min-h-64 items-center justify-center bg-[#F0EEE8] p-8 sm:min-h-80 md:min-h-[460px]">
            <img
              src={book.image}
              alt={book.title}
              className="max-h-72 max-w-full object-contain drop-shadow-xl transition-transform duration-300 hover:scale-105 sm:max-h-80 md:max-h-96"
            />
          </div>

          {/* Book Information */}
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A18B73]">
              {book.category}
            </p>

            <h2 className="mb-2 text-2xl font-semibold leading-tight text-stone-900 sm:text-3xl">
              {book.title}
            </h2>

            <p className="mb-5 text-sm text-stone-500">
              Written by {book.author}
            </p>

            <div className="mb-5 flex items-center gap-2">
              <span className="text-lg text-amber-500">★</span>
              <span className="text-sm font-semibold text-stone-800">
                {book.rating}
              </span>
              <span className="text-sm text-stone-400">/ 5.0</span>
            </div>

            <div className="mb-6 h-px bg-stone-200" />

            <p className="mb-8 text-sm leading-7 text-stone-600">
              {book.description}
            </p>

            <div className="mt-auto">
              <p className="mb-4 text-2xl font-semibold text-stone-900">
                ${book.price.toFixed(2)}
              </p>

              <button
                onClick={() => {
                  onAddToCart(book)
                  onClose()
                }}
                className="w-full rounded-lg bg-stone-900 py-3.5 text-sm font-medium text-white transition duration-300 hover:bg-[#8B735B] active:scale-[0.98]"
              >
                Add to Cart
              </button>

              <p className="mt-3 text-center text-xs text-stone-400">
                A good book is always worth keeping.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookDetailsModal