export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  return (
    <li className="todo-item">
      <input
        className="todo-checkbox"
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo)}
      />
      <span className={`todo-title${todo.done ? ' is-done' : ''}`}>
        {todo.title}
      </span>
      <div className="todo-actions">
        <button className="btn-action" onClick={() => onEdit(todo)}>Edit</button>
        <button className="btn-action danger" onClick={() => onDelete(todo.id)}>Delete</button>
      </div>
    </li>
  )
}
