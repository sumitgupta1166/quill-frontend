import React, { useState } from 'react'
import api from '../api/client'
import { useNavigate } from 'react-router-dom'

export default function RegisterTenant() {
  const [name, setName] = useState('')
  const [slug, setSlug] = useState('')
  const [adminEmail, setAdminEmail] = useState('')
  const [password, setPassword] = useState('password')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/api/tenants/register', { name, slug, adminEmail, password })
      alert('Tenant registered. You can login with the admin email and password provided.')
      nav('/login')
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <form onSubmit={submit} className="w-full max-w-lg bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">Register Tenant</h2>
        <input className="w-full p-2 border rounded mb-3" placeholder="Company Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="w-full p-2 border rounded mb-3" placeholder="Slug (e.g. acme)" value={slug} onChange={(e) => setSlug(e.target.value)} />
        <input className="w-full p-2 border rounded mb-3" placeholder="Admin Email" value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} />
        <input className="w-full p-2 border rounded mb-3" placeholder="Password (default: password)" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button disabled={loading} className="w-full bg-green-600 text-white py-2 rounded">{loading ? 'Registering...' : 'Register'}</button>
      </form>
    </div>
  )
}
