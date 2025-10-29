import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <nav className="flex justify-between items-center px-4 sm:px-6 py-3 max-w-6xl mx-auto">
        <div
          onClick={() => navigate('/')} 
          className="text-2xl font-extrabold text-orange-600 cursor-pointer hover:text-orange-700 transition"
        >
          🍴 RecipeFinder
        </div>
        <ul className="hidden sm:flex gap-6 text-gray-700 font-medium">
          <NavLink
            to="/"
            className={({ isActive }) => isActive ? 'text-orange-600 font-semibold' : 'hover:text-orange-500'}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => isActive ? 'text-orange-600 font-semibold' : 'hover:text-orange-500'}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => isActive ? 'text-orange-600 font-semibold' : 'hover:text-orange-500'}
          >
            Contact
          </NavLink>
        </ul>
      </nav>
    </header>
  )
}


