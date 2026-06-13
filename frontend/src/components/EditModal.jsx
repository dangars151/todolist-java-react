import { useState } from 'react'

export default function EditModal({ todo, onSave, onClose }) {
  const [title, setTitle] = useState(todo.title)
  const [done, setDone] = useState(todo.done)

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    onSave(todo.id, title.trim(), done)
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <h2 className="modal-title">Edit Todo</h2>
        <form onSubmit={handleSubmit}>
          <label className="modal-label">Title</label>
          <input
            className="modal-input"
            value={title}
            onChange={e => setTitle(e.target.value)}
            autoFocus
          />
          <div className="modal-check-row">
            <input
              className="todo-checkbox"
              type="checkbox"
              id="modal-done"
              checked={done}
              onChange={e => setDone(e.target.checked)}
            />
            <label className="modal-check-label" htmlFor="modal-done">Mark as completed</label>
          </div>
          <div className="modal-actions">
            <button className="btn-cancel" type="button" onClick={onClose}>Cancel</button>
            <button className="btn-save" type="submit">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}
