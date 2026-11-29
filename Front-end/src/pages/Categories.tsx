
const categories = [
  {
    name: 'Fiction',
    description: 'Explore stories and imaginary worlds.',
  },
  {
    name: 'Business',
    description: 'Learn about business and leadership.',
  },
  {
    name: 'Technology',
    description: 'Discover technology and innovation.',
  },
  {
    name: 'Romance',
    description: 'Find stories about love and relationships.',
  },
  {
    name: 'Self Development',
    description: 'Grow your knowledge and improve yourself.',
  },
  {
    name: 'Education',
    description: 'Learn something new every day.',
  },
]

function Categories() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

        {/* Heading */}
        <div className="text-center">
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-gray-400">
            FIND YOUR INTEREST
          </p>

          <h1 className="font-serif text-4xl font-bold text-black md:text-6xl">
            Book Categories
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500">
            Explore different categories and discover books
            that match your interests.
          </p>
        </div>

        {/* Category Grid */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.name}
              className="border border-gray-200 p-8 transition-all duration-300 hover:border-black"
            >
              <h2 className="font-serif text-2xl font-semibold text-black">
                {category.name}
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                {category.description}
              </p>

              <a
                href={`/books?category=${encodeURIComponent(category.name)}`}
                className="mt-6 inline-block text-sm font-medium text-black hover:text-gray-500"
              >
                Explore Category →
              </a>
            </div>
          ))}
        </div>

      </section>
    </main>
  )
}

export default Categories
