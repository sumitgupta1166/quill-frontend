import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/client'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [tenant, setTenant] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Restore from localStorage if present
    const token = localStorage.getItem('token')
    const userStr = localStorage.getItem('user')
    const tenantStr = localStorage.getItem('tenant')
    if (token && userStr && tenantStr) {
      setUser(JSON.parse(userStr))
      setTenant(JSON.parse(tenantStr))
    }
  }, [])

  const login = ({ token, user, tenant }) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    localStorage.setItem('tenant', JSON.stringify(tenant))
    setUser(user)
    setTenant(tenant)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('tenant')
    setUser(null)
    setTenant(null)
  }

  // Optionally refresh tenant info (call backend if you implement profile endpoint)
  const refreshTenantFromServer = async () => {
    try {
      const res = await api.get('/api/notes') // any authenticated endpoint will confirm token validity
      // backend returns notes; to update tenant plan we might need to re-login or expose a profile endpoint.
      // For now, re-read tenant from localStorage if changed externally.
      const tenantStr = localStorage.getItem('tenant')
      if (tenantStr) setTenant(JSON.parse(tenantStr))
    } catch (err) {
      // token invalid or other error
      console.warn('refreshTenant failed', err)
    }
  }

  return (
    <AuthContext.Provider value={{ user, tenant, login, logout, loading, setLoading, refreshTenantFromServer }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
