import React, { useState } from 'react'
import api from '../api/client'
import { useAuth } from '../context/AuthContext'

export default function InviteUser() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState('Member')
  const [loading, setLoading] = useState(false)
  const { tenant } = useAuth()

  const submit = async (e) => {
    e.preventDefault()
    if (!tenant) return alert('Tenant not loaded')
    setLoading(true)
    try {
      await api.post(`/api/tenants/${tenant.slug}/invite`, { email, name, role })
      alert('Invited user successfully (password = "password")')
      setEmail(''); setName('')
    } catch (err) {
      alert(err.response?.data?.message || 'Invite failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Invite User</h3>
      <form onSubmit={submit} className="flex flex-col gap-2">
        <input className="p-2 border rounded" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="p-2 border rounded" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <select className="p-2 border rounded" value={role} onChange={e => setRole(e.target.value)}>
          <option>Member</option>
          <option>Admin</option>
        </select>
        <button disabled={loading} className="bg-blue-600 text-white py-2 rounded">{loading ? 'Inviting...' : 'Invite'}</button>
      </form>
    </div>
  )
}
