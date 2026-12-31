import { Link } from "react-router-dom";
import NewsFeed from "../components/NewsFeed.jsx";
import MapView from "../components/MapView.jsx";
import Footer from "../components/Footer.jsx";
import Avatar from "../components/Avatar.jsx";

export default function HomePage({
  posts,
  filteredPosts,
  currentUser,
  followedAuthors,
  uniqueAuthors,
  onToggleFollow,
  onLike,
  onAddComment,
  onToggleBookmark,
  onShare,
  muted,
  onToggleMute,
  loading,
  reloading,
  error,
  onReloadApi,
  topic,
  setTopic,
  likedOnly,
  setLikedOnly,
  showFeed,
  setShowFeed,
  showMap,
  setShowMap,
  selectedLocation,
  onChooseLocation,
  onUseLocationForPost,
  onOpenLocationShare,
  onSelectPost,
  onOpenMapLocation,
  localCount,
  apiCount,
  onResetFilters,
  theme,
}) {
  return (
    <div className="ig-home-columns">
      <div className="ig-feed-col">
        {/* Stories Row */}
        <div className="ig-stories-row" aria-label="Tin nổi bật">
          <Link to="/create" className="ig-story-item">
            <span className="ig-story-ring ig-story-ring-add">
              <span className="ig-story-avatar">+</span>
            </span>
            <span className="ig-story-name">Đăng bài</span>
          </Link>
          {posts.slice(0, 6).map((post) => (
            <button
              key={post.id}
              type="button"
              className="ig-story-item"
              onClick={() => onSelectPost(post.id)}
            >
              <span className="ig-story-ring">
                <Avatar name={post.author} src={post.avatar} className="ig-story-avatar" />
              </span>
              <span className="ig-story-name">{post.author}</span>
            </button>
          ))}
        </div>

        {/* Buổi 8/9 Toolbar, Filters & API Stats */}
        <div className="ig-api-bar">
          <div className="ig-api-toolbar">
            <Link to="/create" className="ig-btn-primary ig-btn-sm ig-link-btn-box">
              Tạo bài viết
            </Link>
            <button
              type="button"
              className="ig-btn-secondary ig-btn-sm"
              onClick={() => setShowFeed((prev) => !prev)}
            >
              {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
            </button>
            <button
              type="button"
              className="ig-btn-secondary ig-btn-sm"
              onClick={onReloadApi}
              disabled={loading || reloading}
            >
              {reloading ? "Đang tải lại..." : "Tải lại từ API"}
            </button>
            <button
              type="button"
              className="ig-btn-secondary ig-btn-sm"
              onClick={() => setShowMap((v) => !v)}
            >
              {showMap ? "Ẩn bản đồ" : "Hiện bản đồ"}
            </button>
          </div>

          <div className="ig-api-filters">
            <label htmlFor="topic-filter">
              Chủ đề:{" "}
              <select
                id="topic-filter"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              >
                <option>Tất cả</option>
                <option>Học tập</option>
                <option>Công nghệ</option>
                <option>Chia sẻ</option>
              </select>
            </label>
            <label className="ig-liked-check">
              <input
                type="checkbox"
                checked={likedOnly}
                onChange={(e) => setLikedOnly(e.target.checked)}
              />
              Chỉ xem bài đã thích
            </label>
          </div>

          <div className="ig-api-stats">
            <span>
              Cục bộ: <strong>{localCount}</strong>
            </span>
            {apiCount > 0 && (
              <span>
                API: <strong>{apiCount}</strong>
              </span>
            )}
            <span>
              Hiển thị: <strong>{filteredPosts.length}</strong>/{posts.length}
            </span>
          </div>

          {loading && (
            <p className="ig-api-status" role="status">
              Đang tải bài viết từ API...
            </p>
          )}
          {reloading && (
            <p className="ig-api-status" role="status">
              Đang tải lại dữ liệu từ API...
            </p>
          )}
          {error && (
            <p className="ig-api-error" role="alert">
              {error}. Đang dùng dữ liệu mẫu.
            </p>
          )}
        </div>

        {showMap && (
          <section className="map-panel">
            <div className="map-panel-head">
              <h2>Bản đồ cộng đồng Letters Social Mini</h2>
              <button
                type="button"
                className="ig-btn-primary ig-btn-sm"
                onClick={onOpenLocationShare}
              >
                Chia sẻ vị trí
              </button>
            </div>
            <MapView
              onLocationChange={onChooseLocation}
              posts={posts}
              selectedLocation={selectedLocation}
              onSelectPost={onSelectPost}
              theme={theme}
            />
            {selectedLocation ? (
              <div className="map-selected-row">
                <p className="map-coords">
                  Đã chọn: {selectedLocation.lat.toFixed(5)},{" "}
                  {selectedLocation.lng.toFixed(5)}
                </p>
                <button
                  type="button"
                  className="ig-btn-primary ig-btn-sm"
                  onClick={() => onUseLocationForPost(selectedLocation)}
                >
                  Sử dụng vị trí này cho bài đăng
                </button>
              </div>
            ) : (
              <p className="map-hint">Nhấn vào bản đồ hoặc ghim bài viết để xem chi tiết.</p>
            )}
          </section>
        )}

        {showFeed ? (
          filteredPosts.length > 0 ? (
            <NewsFeed
              posts={filteredPosts}
              currentUser={currentUser}
              followedAuthors={followedAuthors}
              muted={muted}
              onToggleMute={onToggleMute}
              onToggleFollow={onToggleFollow}
              onLike={onLike}
              onAddComment={onAddComment}
              onToggleBookmark={onToggleBookmark}
              onShare={onShare}
              onOpenMapLocation={onOpenMapLocation}
            />
          ) : (
            <div className="ig-empty-state">
              <p>Không có bài viết nào phù hợp với bộ lọc hiện tại.</p>
              <button
                type="button"
                className="ig-btn-secondary"
                onClick={onResetFilters}
              >
                Đặt lại bộ lọc
              </button>
            </div>
          )
        ) : (
          <div className="ig-empty-state">
            <p>Bảng tin đang được ẩn.</p>
            <button
              type="button"
              className="ig-btn-primary"
              onClick={() => setShowFeed(true)}
            >
              Hiện bảng tin
            </button>
          </div>
        )}

        <Footer />
      </div>

      {/* Right Suggestions Panel (30% column, pinned) */}
      <aside className="ig-right-panel">
        <div className="ig-me-row">
          <Avatar
            name={currentUser.name}
            src={currentUser.avatar}
            className="ig-avatar-md"
          />
          <div className="ig-me-info">
            <strong>{currentUser.name}</strong>
            <span>{currentUser.subtitle}</span>
          </div>
          <Link to="/profile" className="ig-link-btn">
            Chuyển
          </Link>
        </div>

        <div className="ig-suggest-header">
          <span>Gợi ý cho bạn</span>
          <Link to="/explore" className="ig-link-btn-muted">
            Xem tất cả
          </Link>
        </div>

        <div className="ig-suggest-list">
          {uniqueAuthors.slice(0, 5).map((author) => {
            const isFollowing = followedAuthors.includes(author);
            return (
              <div key={author} className="ig-suggest-row">
                <div className="ig-suggest-user">
                  <Avatar name={author} className="ig-avatar-lg-sm" />
                  <div>
                    <strong>{author}</strong>
                    <span>Gợi ý cho bạn</span>
                  </div>
                </div>
                <button
                  type="button"
                  className={`ig-link-btn ${isFollowing ? "is-muted" : ""}`}
                  onClick={() => onToggleFollow(author)}
                >
                  {isFollowing ? "Đang theo dõi" : "Theo dõi"}
                </button>
              </div>
            );
          })}
        </div>

        <div className="ig-right-footer">
          <p>
            <Link to="/about">Giới thiệu</Link> · <Link to="/help">Trợ giúp</Link> ·{" "}
            <Link to="/map">Bản đồ</Link> · <Link to="/profile">Hồ sơ</Link>
          </p>
          <p>© 2026 LETTERS SOCIAL MINI 5.0</p>
        </div>
      </aside>
    </div>
  );
}
