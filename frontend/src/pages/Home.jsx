import Header from "../components/Header.jsx";
import TodoFilter from "../components/TodoFilter.jsx";
import TodoForm from "../components/TodoForm.jsx";
import TodoList from "../components/TodoList.jsx";
import useTodos from "../hooks/useTodos.js";

function Home() {
  const {
    todos,
    filter,
    setFilter,
    counts,
    isLoading,
    error,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  } = useTodos();
  return (
    <div className="page-shell" id="home">
      <Header remaining={counts.active} />
      <main className="main-content">
        <section className="todo-card" aria-label="Your tasks">
          <TodoForm onAddTodo={addTodo} />
          <TodoFilter
            activeFilter={filter}
            onFilterChange={setFilter}
            counts={counts}
            onClearCompleted={clearCompleted}
          />
          {error && <p className="request-error" role="alert">{error}</p>}
          {isLoading ? (
            <p className="loading-state" role="status">Loading your tasks…</p>
          ) : (
            <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
          )}
          <footer className="card-footer">
            <span>{counts.active} {counts.active === 1 ? "task" : "tasks"} left to focus on</span>
            <span>Saved locally</span>
          </footer>
        </section>
        <p className="page-caption">Small steps, steady progress <span aria-hidden="true">✦</span></p>
      </main>
    </div>
  );
}

export default Home;