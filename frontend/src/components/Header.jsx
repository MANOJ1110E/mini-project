function Header({ remaining }) {
  return (
    <header className="app-header">
      <a className="brand" href="#home" aria-label="Daylight home">
        <span className="brand-mark" aria-hidden="true">✦</span>
        <span>daylight</span>
      </a>
      <div className="header-note">
        <span className="status-dot" aria-hidden="true" />
        {remaining === 0
          ? "All caught up"
          : `${remaining} ${remaining === 1 ? "task" : "tasks"} to go`}
      </div>
    </header>
  );
}

export default Header;