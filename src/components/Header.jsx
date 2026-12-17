function Header({
  theme,
  onToggleTheme,
  showNoel,
  onToggleNoel,
  onNavigate,
  searchQuery,
  onSearchChange,
}) {
  return (
    <header className="ig-mobile-header">
      <button
        type="button"
        className="ig-brand"
        onClick={() => onNavigate("home")}
      >
        <span className="ig-wordmark">Letters Social</span>
      </button>

      <div className="ig-mobile-search">
        <input
          type="search"
          placeholder="Tìm kiếm..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Tìm kiếm"
        />
      </div>

      <div className="ig-mobile-header-actions">
        <button
          type="button"
          className={`ig-theme-btn ${showNoel ? "is-noel-on" : ""}`}
          onClick={onToggleNoel}
          aria-label="Bật tắt Noel"
        >
          🎄
        </button>
        <button
          type="button"
          className="ig-theme-btn"
          onClick={onToggleTheme}
          aria-label="Đổi giao diện sáng tối"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </div>
    </header>
  );
}

export default Header;
