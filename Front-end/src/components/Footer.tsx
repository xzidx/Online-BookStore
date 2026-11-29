import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { FaInstagram, FaFacebookF, FaTiktok } from 'react-icons/fa6'

const footerLinks = {
  explore: [
    { name: 'Home', href: '#home' },
    { name: 'All Books', href: '#books' },
    { name: 'Categories', href: '#categories' },
    { name: 'New Arrivals', href: '#new-arrivals' },
  ],
  support: [
    { name: 'Contact Us', href: '#contact' },
    { name: 'FAQs', href: '#faqs' },
    { name: 'Shipping Information', href: '#shipping' },
    { name: 'Returns & Refunds', href: '#returns' },
  ],
}

function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="#home"
              className="font-serif text-3xl font-bold tracking-tight"
            >
              BOOKSTORE<span className="text-gray-500">.</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              Discover stories, explore new worlds, and find your next
              favorite book. A good book can take you anywhere.
            </p>

            {/* Social Media */}
            <div className="mt-7 flex items-center gap-5">
              <a
                href="#instagram"
                aria-label="Instagram"
                className="text-gray-400 transition-colors hover:text-white"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="#facebook"
                aria-label="Facebook"
                className="text-gray-400 transition-colors hover:text-white"
              >
                <FaFacebookF size={20} />
              </a>

              <a
                href="#tiktok"
                aria-label="TikTok"
                className="text-gray-400 transition-colors hover:text-white"
              >
                <FaTiktok size={20} />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider">
              Explore
            </h3>

            <ul className="space-y-4">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider">
              Customer Support
            </h3>

            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter / Contact */}
        <div className="flex flex-col gap-6 border-t border-gray-800 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-serif text-xl">
              Stay in the story.
            </h3>

            <p className="mt-2 text-sm text-gray-400">
              Get updates about new books and special offers.
            </p>
          </div>

          <a
            href="mailto:hello@bookstore.com"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-gray-300"
          >
            Get in touch
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-4 border-t border-gray-800 py-6 text-sm text-gray-500 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} BOOKSTORE. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a
              href="#privacy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="#terms"
              className="transition-colors hover:text-white"
            >
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
