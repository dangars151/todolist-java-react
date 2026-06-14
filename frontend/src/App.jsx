import { useState, useEffect } from 'react'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'
import EditModal from './components/EditModal'

const API = 'http://localhost:8080/api/todos'

export default function App() {
  const [todos, setTodos] = useState([])
  const [error, setError] = useState(null)
  const [editingTodo, setEditingTodo] = useState(null)

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(() => setError('Could not load todos. Is the backend running?'))
  }, [])

  function addTodo(title, startDate, endDate) {
    fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, startDate: startDate || null, endDate: endDate || null })
    })
      .then(res => res.json())
      .then(todo => setTodos(prev => [...prev, todo]))
      .catch(() => setError('Failed to add todo.'))
  }

  function toggleTodo(todo) {
    fetch(`${API}/${todo.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: todo.title, done: String(!todo.done), startDate: todo.startDate || null, endDate: todo.endDate || null })
    })
      .then(res => res.json())
      .then(updated => setTodos(prev => prev.map(t => t.id === todo.id ? updated : t)))
      .catch(() => setError('Failed to update todo.'))
  }

  function deleteTodo(id) {
    fetch(`${API}/${id}`, { method: 'DELETE' })
      .then(res => {
        if (res.ok) setTodos(prev => prev.filter(t => t.id !== id))
        else setError('Failed to delete todo.')
      })
      .catch(() => setError('Failed to delete todo.'))
  }

  function editTodo(id, title, done, startDate, endDate) {
    fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, done: String(done), startDate: startDate || null, endDate: endDate || null })
    })
      .then(res => res.json())
      .then(updated => {
        setTodos(prev => prev.map(t => t.id === id ? updated : t))
        setEditingTodo(null)
      })
      .catch(() => setError('Failed to edit todo.'))
  }

  const pending = todos.filter(t => !t.done).length

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Todo List</h1>
        <p className="app-meta">{pending} task{pending !== 1 ? 's' : ''} remaining</p>
      </header>

      {error && <p className="error-msg">{error}</p>}

      <AddTodo onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={setEditingTodo} />

      {editingTodo && (
        <EditModal
          todo={editingTodo}
          onSave={editTodo}
          onClose={() => setEditingTodo(null)}
        />
      )}
    </div>
  )
}
