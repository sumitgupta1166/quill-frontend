import React, { useEffect, useState } from 'react'
import api from '../api/client'
import NoteCard from '../components/NoteCard'
import { useAuth } from '../context/AuthContext'

export default function Notes() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const { tenant } = useAuth()

  const load = async () => {
    try {
      setLoading(true)
      const res = await api.get('/api/notes')
      setNotes(res.data)
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to load notes')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const add = async (e) => {
    e.preventDefault()
    try {
      await api.post('/api/notes', { title, content })
      setTitle(''); setContent('')
      load()
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating note')
    }
  }

  return (
    <div>
      <div className="bg-white p-4 rounded shadow mb-4">
        <form onSubmit={add} className="flex gap-2 flex-col md:flex-row">
          <input className="flex-1 p-2 border rounded" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input className="flex-2 p-2 border rounded" placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} />
          <button className="bg-green-600 text-white px-4 py-2 rounded">Add</button>
        </form>
      </div>

      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {loading ? <div>Loading…</div> : notes.map(n => <NoteCard key={n._id} note={n} onUpdate={load} />)}
      </div>

      {tenant?.plan === 'free' && (
        <div className="mt-6 text-sm text-yellow-700">Free plan limit: 3 notes. Upgrade to Pro to add more.</div>
      )}
    </div>
  )
}
