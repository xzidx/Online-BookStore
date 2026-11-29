import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  User,
  Package,
  Heart,
  Settings,
  LogOut,
  Mail,
  Phone,
  ShieldCheck,
  Pencil,
  X,
  Check,
  BookOpen,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function Profile() {
  const { user, logout, updateUser } = useAuth()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('profile')
  const [isEditing, setIsEditing] = useState(false)

  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
  })

  if (!user) {
    return null
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  function handleEdit() {
    setFormData({
      fullName: user.fullName || '',
      email: user.email || '',
      phone: user.phone || '',
    })

    setIsEditing(true)
  }

  function handleSave(e) {
    e.preventDefault()

    updateUser(formData)
    setIsEditing(false)
  }

  function handleCancel() {
    setFormData({
      fullName: user.fullName || '',
      email: user.email || '',
      phone: user.phone || '',
    })

    setIsEditing(false)
  }

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const menuItems = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'wishlist', label: 'My Wishlist', icon: Heart },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <main className="min-h-screen bg-[#FAF9F6] px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
            My Account
          </p>

          <h1 className="mt-3 font-serif text-4xl font-bold text-gray-900">
            Welcome, {user.fullName}
          </h1>

          <p className="mt-3 text-sm text-gray-500">
            Manage your account and explore your bookstore activity.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-[250px_1fr]">

          {/* Sidebar */}
          <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-5">

            <div className="mb-6 border-b border-gray-100 pb-6 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F1EDE5]">
                <User size={32} className="text-gray-700" />
              </div>

              <h2 className="mt-4 font-semibold text-gray-900">
                {user.fullName}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {user.email}
              </p>
            </div>

            <nav className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id)
                      setIsEditing(false)
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                      activeTab === item.id
                        ? 'bg-black text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={18} />
                    {item.label}
                  </button>
                )
              })}
            </nav>

            <div className="mt-6 border-t border-gray-100 pt-5">
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-500 hover:bg-red-50"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>

          </aside>

          {/* Main Content */}
          <section className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8">

            {activeTab === 'profile' && (
              <div>

                {/* Profile Heading */}
                <div className="mb-8 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl font-bold text-gray-900">
                      Personal Information
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                      Manage your personal account details.
                    </p>
                  </div>

                  {!isEditing && (
                    <button
                      onClick={handleEdit}
                      className="flex items-center gap-2 bg-black px-4 py-2.5 text-sm text-white transition hover:bg-gray-800"
                    >
                      <Pencil size={15} />
                      Edit Profile
                    </button>
                  )}
                </div>

                {/* Edit Form */}
                {isEditing ? (
                  <form onSubmit={handleSave} className="space-y-6">

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Full Name
                      </label>

                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Email Address
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Phone Number
                      </label>

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-3 pt-3">
                      <button
                        type="submit"
                        className="flex items-center gap-2 bg-black px-6 py-3 text-sm text-white hover:bg-gray-800"
                      >
                        <Check size={16} />
                        Save Changes
                      </button>

                      <button
                        type="button"
                        onClick={handleCancel}
                        className="flex items-center gap-2 border border-gray-300 px-6 py-3 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <X size={16} />
                        Cancel
                      </button>
                    </div>

                  </form>
                ) : (

                  /* Profile Information */
                  <div className="space-y-6">

                    <div className="flex items-center gap-4 border-b border-gray-100 pb-5">
                      <div className="rounded-xl bg-gray-100 p-3">
                        <User size={20} />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">Full Name</p>
                        <p className="mt-1 font-medium text-gray-900">
                          {user.fullName}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 border-b border-gray-100 pb-5">
                      <div className="rounded-xl bg-gray-100 p-3">
                        <Mail size={20} />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">Email Address</p>
                        <p className="mt-1 font-medium text-gray-900">
                          {user.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 border-b border-gray-100 pb-5">
                      <div className="rounded-xl bg-gray-100 p-3">
                        <Phone size={20} />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">Phone Number</p>
                        <p className="mt-1 font-medium text-gray-900">
                          {user.phone || 'Not provided'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="rounded-xl bg-gray-100 p-3">
                        <ShieldCheck size={20} />
                      </div>

                      <div>
                        <p className="text-xs text-gray-400">Account Role</p>
                        <p className="mt-1 font-medium capitalize text-gray-900">
                          {user.role?.toLowerCase() || 'Customer'}
                        </p>
                      </div>
                    </div>

                  </div>
                )}
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="py-12 text-center">
                <Package size={40} className="mx-auto text-gray-300" />

                <h2 className="mt-5 font-serif text-2xl font-bold">
                  My Orders
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Your order history will appear here.
                </p>

                <Link
                  to="/books"
                  className="mt-6 inline-block bg-black px-6 py-3 text-sm text-white"
                >
                  Explore Books
                </Link>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="py-12 text-center">
                <Heart size={40} className="mx-auto text-gray-300" />

                <h2 className="mt-5 font-serif text-2xl font-bold">
                  My Wishlist
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Your favorite books will appear here.
                </p>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="py-12 text-center">
                <Settings size={40} className="mx-auto text-gray-300" />

                <h2 className="mt-5 font-serif text-2xl font-bold">
                  Account Settings
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Account settings will be available here.
                </p>
              </div>
            )}

          </section>
        </div>

        {/* Back to Store */}
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black"
          >
            <BookOpen size={16} />
            Back to Bookstore
          </Link>
        </div>

      </div>
    </main>
  )
}

export default Profile