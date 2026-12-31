import { NavLink } from "react-router-dom";
import Avatar from "./Avatar";

function Sidebar({
  currentUser,
  onNavigate,
  searchOpen,
  onToggleSearch,
  followedAuthors,
  theme,
  onToggleTheme,
  showNoel,
  onToggleNoel,
  showFeed,
  onToggleFeed,
}) {
  return (
    <aside className="ig-rail" aria-label="Điều hướng Instagram">
      <div className="ig-rail-top">
        <NavLink
          to="/"
          end
          className="ig-rail-btn ig-rail-logo"
          onClick={() => onNavigate?.()}
          aria-label="Letters Social"
          title="Letters Social"
        >
          <svg viewBox="0 0 24 24" className="ig-rail-svg">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
          </svg>
          <span className="ig-rail-brand">Letters Social</span>
        </NavLink>
      </div>

      <nav className="ig-rail-nav">
        <NavLink
          to="/"
          end
          onClick={() => onNavigate?.()}
          className={({ isActive }) =>
            `ig-rail-btn ${isActive && !searchOpen ? "active" : ""}`
          }
        >
          <svg viewBox="0 0 24 24" className="ig-rail-svg">
            <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
          </svg>
          <span className="ig-rail-text">Trang chủ</span>
        </NavLink>

        <NavLink
          to="/reels"
          onClick={() => onNavigate?.()}
          className={({ isActive }) => `ig-rail-btn ${isActive ? "active" : ""}`}
        >
          <svg viewBox="0 0 24 24" className="ig-rail-svg">
            <rect x="3" y="4" width="18" height="16" rx="4" />
            <polygon points="10 9 16 12 10 15 10 9" fill="currentColor" stroke="none" />
          </svg>
          <span className="ig-rail-text">Reels</span>
        </NavLink>

        <NavLink
          to="/explore"
          onClick={() => onNavigate?.()}
          className={({ isActive }) => `ig-rail-btn ${isActive ? "active" : ""}`}
        >
          <svg viewBox="0 0 24 24" className="ig-rail-svg">
            <circle cx="12" cy="12" r="9" />
            <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
          </svg>
          <span className="ig-rail-text">Khám phá</span>
        </NavLink>

        <NavLink
          to="/map"
          onClick={() => onNavigate?.()}
          className={({ isActive }) => `ig-rail-btn ${isActive ? "active" : ""}`}
        >
          <svg viewBox="0 0 24 24" className="ig-rail-svg">
            <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z" />
            <circle cx="12" cy="11" r="2.2" />
          </svg>
          <span className="ig-rail-text">Bản đồ</span>
        </NavLink>

        <button
          type="button"
          className={`ig-rail-btn ${searchOpen ? "active" : ""}`}
          onClick={onToggleSearch}
        >
          <svg viewBox="0 0 24 24" className="ig-rail-svg">
            <circle cx="11" cy="11" r="7" />
            <line x1="16.5" y1="16.5" x2="21" y2="21" />
          </svg>
          <span className="ig-rail-text">Tìm kiếm</span>
        </button>

        <NavLink
          to="/following"
          onClick={() => onNavigate?.()}
          className={({ isActive }) => `ig-rail-btn ${isActive ? "active" : ""}`}
        >
          <span className="ig-rail-icon-box">
            <svg viewBox="0 0 24 24" className="ig-rail-svg">
              <path d="M12 20.5l-1.45-1.32C5.4 14.5 2 11.4 2 7.8 2 4.9 4.3 2.8 7.2 2.8c1.7 0 3.3.8 4.8 2.2 1.5-1.4 3.1-2.2 4.8-2.2 2.9 0 5.2 2.1 5.2 5 0 3.6-3.4 6.7-8.55 11.38L12 20.5z" />
            </svg>
            {followedAuthors.length > 0 && <span className="ig-rail-dot" />}
          </span>
          <span className="ig-rail-text">Đang theo dõi</span>
          {followedAuthors.length > 0 && (
            <span className="ig-rail-count">{followedAuthors.length}</span>
          )}
        </NavLink>

        <NavLink
          to="/create"
          onClick={() => onNavigate?.()}
          className={({ isActive }) => `ig-rail-btn ${isActive ? "active" : ""}`}
        >
          <svg viewBox="0 0 24 24" className="ig-rail-svg">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          <span className="ig-rail-text">Đăng bài</span>
        </NavLink>

        <NavLink
          to="/profile"
          onClick={() => onNavigate?.()}
          className={({ isActive }) => `ig-rail-btn ${isActive ? "active" : ""}`}
        >
          <Avatar name={currentUser.name} src={currentUser.avatar} className="ig-rail-avatar" />
          <span className="ig-rail-text">Hồ sơ</span>
        </NavLink>

        <NavLink
          to="/about"
          onClick={() => onNavigate?.()}
          className={({ isActive }) => `ig-rail-btn ${isActive ? "active" : ""}`}
        >
          <svg viewBox="0 0 24 24" className="ig-rail-svg">
            <circle cx="12" cy="12" r="9" />
            <line x1="12" y1="16" x2="12" y2="11" />
            <circle cx="12" cy="8" r="0.8" fill="currentColor" stroke="none" />
          </svg>
          <span className="ig-rail-text">Giới thiệu</span>
        </NavLink>

        <NavLink
          to="/help"
          onClick={() => onNavigate?.()}
          className={({ isActive }) => `ig-rail-btn ${isActive ? "active" : ""}`}
        >
          <svg viewBox="0 0 24 24" className="ig-rail-svg">
            <circle cx="12" cy="12" r="9" />
            <path d="M9.5 9.5a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2.1-2.4 3.5" />
            <circle cx="12" cy="17" r="0.8" fill="currentColor" stroke="none" />
          </svg>
          <span className="ig-rail-text">Trợ giúp</span>
        </NavLink>
      </nav>

      <div className="ig-rail-bottom">
        <button
          type="button"
          className={`ig-rail-btn ${showNoel ? "is-noel" : ""}`}
          onClick={onToggleNoel}
        >
          <span className="ig-rail-emoji">🎄</span>
          <span className="ig-rail-text">{showNoel ? "Noel: Bật" : "Noel: Tắt"}</span>
        </button>

        <button
          type="button"
          className="ig-rail-btn"
          onClick={onToggleTheme}
        >
          <span className="ig-rail-emoji">{theme === "dark" ? "☀️" : "🌙"}</span>
          <span className="ig-rail-text">{theme === "dark" ? "Giao diện sáng" : "Giao diện tối"}</span>
        </button>

        <button
          type="button"
          className={`ig-rail-btn ${!showFeed ? "active" : ""}`}
          onClick={onToggleFeed}
        >
          <svg viewBox="0 0 24 24" className="ig-rail-svg">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
          <span className="ig-rail-text">{showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
