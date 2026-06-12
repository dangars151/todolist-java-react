import { useState } from 'react'

export default function AddTodo({ onAdd }) {
  const [title, setTitle] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    onAdd(title.trim())
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        style={{ flex: 1, padding: '4px 8px' }}
      />
      <button type="submit">Add</button>
    </form>
  )
}
