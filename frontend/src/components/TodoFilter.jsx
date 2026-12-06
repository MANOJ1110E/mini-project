const filters = [
  { value: "all", label: "All" },
  { value: "active", label: "In progress" },
  { value: "completed", label: "Completed" },
];

function TodoFilter({ activeFilter, onFilterChange, counts, onClearCompleted }) {
  return (
    <div className="list-toolbar">
      <nav className="filter-tabs" aria-label="Filter tasks">
        {filters.map((filter) => (
          <button
            key={filter.value}
            className={`filter-tab${activeFilter === filter.value ? " is-active" : ""}`}
            type="button"
            onClick={() => onFilterChange(filter.value)}
            aria-pressed={activeFilter === filter.value}
          >
            {filter.label}
            <span className="filter-count">{counts[filter.value]}</span>
          </button>
        ))}
      </nav>
      {counts.completed > 0 && (
        <button className="clear-button" type="button" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </div>
  );
}

export default TodoFilter;