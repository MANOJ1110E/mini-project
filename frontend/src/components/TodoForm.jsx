import { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedText = text.trim();
    if (!trimmedText) return;

    onAddTodo(trimmedText);
    setText("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="new-todo">Add a task</label>
      <span className="form-plus" aria-hidden="true">+</span>
      <input
        id="new-todo"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="What needs your attention?"
        maxLength={160}
      />
      <button className="add-button" type="submit" disabled={!text.trim()}>
        Add task
      </button>
    </form>
  );
}

export default TodoForm;