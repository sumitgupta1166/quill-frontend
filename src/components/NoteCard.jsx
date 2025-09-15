import React, { useState } from 'react'
import api from '../api/client'

export default function NoteCard({ note, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(note.title || '')
  const [content, setContent] = useState(note.content || '')
  const [loading, setLoading] = useState(false)

  const del = async () => {
    if (!confirm('Delete this note?')) return
    try {
      setLoading(true)
      await api.delete(`/api/notes/${note._id}`)
      onUpdate()
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed')
    } finally {
      setLoading(false)
    }
  }

  const save = async () => {
    try {
      setLoading(true)
      await api.put(`/api/notes/${note._id}`, { title, content })
      setEditing(false)
      onUpdate()
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      {editing ? (
        <div>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-2 border rounded mb-2" />
          <textarea value={content} onChange={(e) => setContent(e.target.value)} className="w-full p-2 border rounded mb-2" />
          <div className="flex gap-2">
            <button onClick={save} disabled={loading} className="bg-blue-600 text-white px-3 py-1 rounded">Save</button>
            <button onClick={() => setEditing(false)} className="px-3 py-1 border rounded">Cancel</button>
          </div>
        </div>
      ) : (
        <>
          <h3 className="font-semibold text-lg">{note.title}</h3>
          <p className="mt-2 text-sm text-gray-700">{note.content}</p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => setEditing(true)} className="text-sm text-blue-600">Edit</button>
            <button onClick={del} className="text-sm text-red-600" disabled={loading}>{loading ? 'Deleting...' : 'Delete'}</button>
          </div>
        </>
      )}
    </div>
  )
}
