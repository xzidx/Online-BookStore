
import { ArrowRight } from 'lucide-react'

function Home() {
  return (
    <main className="bg-[#FAF9F6]">
      {/* Hero Section */}
      <section
        id="home"
        className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-gray-500 mb-6">
              YOUR NEXT CHAPTER STARTS HERE
            </p>

            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-black">
              Find Your
              <br />
              Next Favorite
              <br />
              <span className="text-gray-400">Book.</span>
            </h1>

            <p className="mt-7 max-w-md text-base leading-7 text-gray-500">
              Explore a world of stories, knowledge, and inspiration.
              Discover books that make every moment worth reading.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#books"
                className="inline-flex items-center gap-3 bg-black px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-gray-800"
              >
                Explore Books
                <ArrowRight size={18} />
              </a>

              <a
                href="#about"
                className="px-7 py-4 text-sm font-medium text-black transition-colors hover:text-gray-500"
              >
                Discover More
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200"
              alt="A beautiful library filled with books"
              className="h-[400px] w-full object-cover md:h-[500px]"
            />

            <div className="absolute bottom-5 left-5 bg-white px-6 py-4">
              <p className="text-xs tracking-widest text-gray-400">
                DISCOVER
              </p>

              <p className="mt-1 font-serif text-lg font-semibold text-black">
                A World of Stories
              </p>
            </div>
          </div>

        </div>
      </section>
    </main>
  )
}

export default Home
