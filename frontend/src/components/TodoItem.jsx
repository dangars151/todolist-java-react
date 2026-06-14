function formatDate(dateStr) {
  if (!dateStr) return ''
  const [year, month, day] = dateStr.split('-')
  return `${day}/${month}/${year}`
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const hasDates = todo.startDate || todo.endDate

  return (
    <li className="todo-item">
      <input
        className="todo-checkbox"
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo)}
      />
      <div className="todo-content">
        <span className={`todo-title${todo.done ? ' is-done' : ''}`}>
          {todo.title}
        </span>
        {hasDates && (
          <span className="todo-dates">
            {todo.startDate && formatDate(todo.startDate)}
            {todo.startDate && todo.endDate && ' → '}
            {todo.endDate && formatDate(todo.endDate)}
          </span>
        )}
      </div>
      <div className="todo-actions">
        <button className="btn-action" onClick={() => onEdit(todo)}>Edit</button>
        <button className="btn-action danger" onClick={() => onDelete(todo.id)}>Delete</button>
      </div>
    </li>
  )
}
