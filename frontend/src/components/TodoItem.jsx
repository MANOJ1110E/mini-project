function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item${todo.completed ? " is-completed" : ""}`}>
      <button
        className="todo-check"
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? `Mark ${todo.text} as active` : `Complete ${todo.text}`}
        aria-pressed={todo.completed}
      >
        {todo.completed && <span aria-hidden="true">✓</span>}
      </button>
      <span className="todo-text">{todo.text}</span>
      <button
        className="delete-button"
        type="button"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete ${todo.text}`}
      >
        <span aria-hidden="true">×</span>
      </button>
    </li>
  );
}

export default TodoItem;