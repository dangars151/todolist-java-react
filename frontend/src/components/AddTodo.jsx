import { useState } from 'react'

export default function AddTodo({ onAdd }) {
  const [title, setTitle] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    onAdd(title.trim(), startDate, endDate)
    setTitle('')
    setStartDate('')
    setEndDate('')
  }

  return (
    <form className="add-card" onSubmit={handleSubmit}>
      <input
        className="add-input"
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="What needs to be done?"
      />
      <div className="add-row">
        <div className="date-field">
          <label className="date-label">Start</label>
          <input
            className="date-input"
            type="date"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
          />
        </div>
        <div className="date-field">
          <label className="date-label">End</label>
          <input
            className="date-input"
            type="date"
            value={endDate}
            min={startDate || undefined}
            onChange={e => setEndDate(e.target.value)}
          />
        </div>
        <button className="add-btn-card" type="submit">Add</button>
      </div>
    </form>
  )
}
