
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, Trash2, Minus, Plus, ArrowRight } from 'lucide-react'

type CartItem = {
  id: number
  title: string
  author: string
  price: number
  image: string
  quantity: number
}

function Cart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  // Shipping cost
  const shipping = subtotal === 0 || subtotal >= 50 ? 0 : 4.99

  // Calculate total
  const total = subtotal + shipping

  // Increase quantity
  const increaseQuantity = (id: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    )
  }

  // Decrease quantity
  const decreaseQuantity = (id: number) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  // Remove item
  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

        {/* Page Heading */}
        <div className="text-center">
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-gray-400">
            YOUR SHOPPING BAG
          </p>

          <h1 className="font-serif text-4xl font-bold text-black md:text-6xl">
            Shopping Cart
          </h1>

          <p className="mt-5 text-sm text-gray-500">
            Review your selected books before checkout.
          </p>
        </div>

        {/* Empty Cart */}
        {cartItems.length === 0 ? (
          <div className="mx-auto mt-20 max-w-md text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
              <ShoppingBag
                size={32}
                strokeWidth={1.5}
                className="text-gray-400"
              />
            </div>

            <h2 className="mt-7 font-serif text-2xl font-semibold text-black">
              Your cart is empty
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              You haven't added any books to your cart yet.
              Explore our collection and find your next favorite book.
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

          /* Cart Content */
          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-3">

            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="border-b border-gray-200 pb-4">
                <h2 className="font-serif text-2xl font-semibold text-black">
                  Your Items ({cartItems.length})
                </h2>
              </div>

              <div className="divide-y divide-gray-200">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center"
                  >
                    {/* Book Image */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-32 w-24 object-cover"
                    />

                    {/* Book Information */}
                    <div className="flex-1">
                      <h3 className="font-serif text-lg font-semibold text-black">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        By {item.author}
                      </p>

                      <p className="mt-3 text-sm font-semibold text-black">
                        ${item.price.toFixed(2)}
                      </p>

                      {/* Quantity Controls */}
                      <div className="mt-4 flex items-center gap-4">
                        <div className="flex items-center border border-gray-200">
                          <button
                            onClick={() => decreaseQuantity(item.id)}
                            aria-label="Decrease quantity"
                            className="p-2 transition-colors hover:bg-gray-100"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="px-3 text-sm">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() => increaseQuantity(item.id)}
                            aria-label="Increase quantity"
                            className="p-2 transition-colors hover:bg-gray-100"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="flex items-center gap-1 text-sm text-gray-400 transition-colors hover:text-red-500"
                        >
                          <Trash2 size={15} />
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Item Total */}
                    <p className="font-semibold text-black">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="h-fit border border-gray-200 p-6">
              <h2 className="font-serif text-2xl font-semibold text-black">
                Order Summary
              </h2>

              <div className="mt-8 space-y-5 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-5">
                  <div className="flex justify-between text-base font-semibold text-black">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                disabled
                className="mt-8 flex w-full cursor-not-allowed items-center justify-center gap-3 bg-gray-300 px-6 py-4 text-sm font-medium text-white"
              >
                Proceed to Checkout
                <ArrowRight size={18} />
              </button>

              <Link
                to="/books"
                className="mt-5 block text-center text-sm text-gray-500 transition-colors hover:text-black"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}

export default Cart
