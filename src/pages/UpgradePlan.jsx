import React, { useState } from 'react'
import api from '../api/client'
import { useAuth } from '../context/AuthContext'

export default function UpgradePlan() {
  const { tenant, logout } = useAuth()
  const [loading, setLoading] = useState(false)

  const upgrade = async () => {
    if (!tenant) return alert('Tenant not loaded')
    if (!confirm('Upgrade tenant to Pro?')) return
    setLoading(true)
    try {
      await api.post(`/api/tenants/${tenant.slug}/upgrade`)
      alert('Upgraded to Pro — you may need to re-login to refresh tenant info.')
      // We recommend re-login to populate updated tenant in localStorage.
      logout()
      window.location.href = '/login'
    } catch (err) {
      alert(err.response?.data?.message || 'Upgrade failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md bg-white p-4 rounded shadow">
      <h3 className="font-semibold mb-2">Upgrade Plan</h3>
      <p className="mb-4">Current: {tenant?.plan}</p>
      <button disabled={loading} onClick={upgrade} className="bg-indigo-600 text-white px-4 py-2 rounded">
        {loading ? 'Upgrading...' : 'Upgrade to Pro'}
      </button>
    </div>
  )
}
