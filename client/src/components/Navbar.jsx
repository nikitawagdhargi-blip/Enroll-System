import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar(){
  const { user, logout } = useAuth()
  return (
    <nav className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-bold text-lg">EduEnroll</Link>
        <div className="flex items-center gap-4">
          <Link to="/courses">Courses</Link>
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <button onClick={logout} className="bg-red-500 text-white px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <Link to="/login" className="bg-indigo-600 text-white px-3 py-1 rounded">Sign in</Link>
          )}
        </div>
      </div>
    </nav>
  )
}
