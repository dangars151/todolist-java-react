import { useState, useEffect } from 'react'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'

const API = 'http://localhost:8080/api/todos'

export default function App() {
  const [todos, setTodos] = useState([])

  // Load all todos on first render
  useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => setTodos(data))
  }, [])

  // POST /api/todos — append new todo to list
  function addTodo(title) {
    fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    })
      .then(res => res.json())
      .then(todo => setTodos(prev => [...prev, todo]))
  }

  // PUT /api/todos/:id — replace toggled todo in list
  function toggleTodo(id) {
    fetch(`${API}/${id}`, { method: 'PUT' })
      .then(res => res.json())
      .then(updated => setTodos(prev => prev.map(t => t.id === id ? updated : t)))
  }

  // DELETE /api/todos/:id — remove by id (no response body)
  function deleteTodo(id) {
    fetch(`${API}/${id}`, { method: 'DELETE' })
      .then(() => setTodos(prev => prev.filter(t => t.id !== id)))
  }

  return (
    <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Todo List</h1>
      <AddTodo onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  )
}
