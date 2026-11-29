
import { Routes, Route } from 'react-router-dom'

import Home from '../pages/Home'
import Books from '../pages/Books'
import Categories from '../pages/Categories'
import About from '../pages/About'
import Wishlist from '../pages/Wishlist'
import Cart from '../pages/Cart'
import Login from "../pages/Login"
import Register from "../pages/Register"
import Profile from '../pages/Profile'
function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/books" element={<Books />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/about" element={<About />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  )
}

export default AppRoutes
