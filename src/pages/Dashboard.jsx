import React from 'react'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user, tenant } = useAuth()

  return (
    <div>
      <div className="bg-white p-6 rounded shadow mb-4">
        <h2 className="text-xl font-bold">Welcome, {user?.name || user?.email}</h2>
        <p className="text-sm text-gray-600">Tenant: {tenant?.slug} — Plan: {tenant?.plan}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Quick Actions</h3>
          <ul className="mt-2 text-sm">
            <li>- Create notes under Notes tab</li>
            <li>- Invite users (Admin)</li>
            <li>- Upgrade plan (Admin)</li>
          </ul>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Plan Info</h3>
          <p className="mt-2">Free plan: max 3 notes. Pro: unlimited.</p>
        </div>
      </div>
    </div>
  )
}
