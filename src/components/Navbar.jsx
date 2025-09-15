import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, tenant, logout } = useAuth()
  const navigate = useNavigate()

  const doLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="font-bold text-lg">Quill</Link>
          {tenant && <span className="text-sm text-gray-500">{tenant.slug} — {tenant.plan}</span>}
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Link to="/dashboard" className="text-sm">Dashboard</Link>
              <Link to="/notes" className="text-sm">Notes</Link>
              {user.role === 'Admin' && <Link to="/invite" className="text-sm">Invite</Link>}
              {user.role === 'Admin' && <Link to="/upgrade" className="text-sm">Upgrade</Link>}
              <button onClick={doLogout} className="ml-2 bg-red-500 text-white px-3 py-1 rounded">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register-tenant" className="text-sm">Register Tenant</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
