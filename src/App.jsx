import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import RegisterTenant from './pages/RegisterTenant'
import Dashboard from './pages/Dashboard'
import Notes from './pages/Notes'
import InviteUser from './pages/InviteUser'
import UpgradePlan from './pages/UpgradePlan'
import Navbar from './components/Navbar'
import { useAuth } from './context/AuthContext'

function Protected({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register-tenant" element={<RegisterTenant />} />

          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/notes" element={<Protected><Notes /></Protected>} />
          <Route path="/invite" element={<Protected><InviteUser /></Protected>} />
          <Route path="/upgrade" element={<Protected><UpgradePlan /></Protected>} />
        </Routes>
      </div>
    </div>
  )
}
