
function About() {
  return (
    <main className="min-h-screen bg-[#FAF9F6]">

      {/* About Hero */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">

        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-gray-400">
            OUR STORY
          </p>

          <h1 className="font-serif text-5xl font-bold leading-tight text-black md:text-7xl">
            More Than Just
            <br />
            <span className="text-gray-400">Books.</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-500">
            We believe every book has a story to tell and every reader
            has a journey to discover. Our bookstore brings readers
            and stories together in one place.
          </p>
        </div>

      </section>

      {/* Our Mission */}
      <section className="border-y border-gray-200 bg-gray-50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 lg:px-8">

          <div>
            <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-gray-400">
              WHAT WE BELIEVE
            </p>

            <h2 className="font-serif text-4xl font-bold leading-tight text-black md:text-5xl">
              A Good Book Can Change Everything.
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-500">
              Reading opens our minds, inspires creativity, and helps
              us understand the world. We want to make discovering
              your next favorite book simple and enjoyable.
            </p>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1200"
              alt="Bookshelves in a library"
              className="h-[350px] w-full object-cover md:h-[450px]"
            />
          </div>

        </div>
      </section>

      {/* Our Values */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">

        <div className="text-center">
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-gray-400">
            OUR VALUES
          </p>

          <h2 className="font-serif text-4xl font-bold text-black md:text-5xl">
            What Makes Us Different
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">

          <div>
            <h3 className="font-serif text-2xl font-semibold text-black">
              Quality
            </h3>
            <p className="mt-4 text-sm leading-7 text-gray-500">
              We value books that inspire, educate, and entertain
              readers of all interests.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-semibold text-black">
              Discovery
            </h3>
            <p className="mt-4 text-sm leading-7 text-gray-500">
              We help readers discover new authors, fresh ideas,
              and different perspectives.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-semibold text-black">
              Community
            </h3>
            <p className="mt-4 text-sm leading-7 text-gray-500">
              We believe books bring people together through
              shared stories and knowledge.
            </p>
          </div>

        </div>
      </section>

    </main>
  )
}

export default About
