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
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        className="add-input"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="What needs to be done?"
      />
      <button className="add-btn" type="submit">Add</button>
    </form>
  )
}
