import { useState, useEffect } from 'react'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'

const API = 'http://localhost:8080/api/todos'

export default function App() {
  const [todos, setTodos] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(() => setError('Could not load todos. Is the backend running?'))
  }, [])

  function addTodo(title) {
    fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    })
      .then(res => res.json())
      .then(todo => setTodos(prev => [...prev, todo]))
      .catch(() => setError('Failed to add todo.'))
  }

  function toggleTodo(id) {
    fetch(`${API}/${id}`, { method: 'PUT' })
      .then(res => res.json())
      .then(updated => setTodos(prev => prev.map(t => t.id === id ? updated : t)))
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

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Todo List</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <AddTodo onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}
