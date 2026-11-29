import { useState } from "react"

function Newsletter() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()

    if (!email.trim()) return

    setSubscribed(true)
    setEmail("")
  }

  return (
    <section className="rounded-2xl bg-[#EDEAE2] px-5 py-10 text-center sm:px-8 sm:py-14">

      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-stone-500">
        Stay Connected
      </p>

      <h2 className="mb-3 text-2xl font-semibold text-stone-900 sm:text-3xl">
        A Little More to Read
      </h2>

      <p className="mx-auto mb-7 max-w-md text-sm leading-6 text-stone-600">
        Get our latest book recommendations, reading inspiration, and special offers.
      </p>

      {subscribed ? (
        <p className="font-medium text-green-700">
          Thank you for subscribing!
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-w-0 flex-1 rounded-lg border border-stone-200 bg-white px-4 py-3 text-sm outline-none focus:border-stone-500"
          />

          <button
            type="submit"
            className="rounded-lg bg-stone-900 px-6 py-3 text-sm text-white transition hover:bg-stone-700"
          >
            Subscribe
          </button>
        </form>
      )}

    </section>
  )
}

export default Newsletter