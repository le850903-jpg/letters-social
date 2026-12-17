import { useState } from "react";

function getInitials(name) {
  return name
    .trim()
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function ProfileView({
  currentUser,
  onUpdateUserName,
  posts,
  followedAuthors,
  likedIds,
  onSelectPost,
  onGoCreate,
}) {
  const [tab, setTab] = useState("all");
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(currentUser.name);

  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);
  const bookmarkedPosts = posts.filter((post) => post.bookmarked);
  const likedPosts = posts.filter((post) => likedIds.includes(post.id));
  const myPosts = posts.filter((post) => post.author === currentUser.name);

  const visiblePosts =
    tab === "mine" ? myPosts :
    tab === "saved" ? bookmarkedPosts :
    tab === "liked" ? likedPosts :
    posts;

  function handleSaveName(e) {
    e.preventDefault();
    const cleaned = draftName.trim();
    if (!cleaned) return;
    onUpdateUserName(cleaned);
    setEditingName(false);
  }

  return (
    <section className="ig-profile-view">
      <div className="ig-profile-header">
        <div className="ig-profile-avatar-ring">
          <div className="ig-profile-avatar">{getInitials(currentUser.name)}</div>
        </div>
        <div className="ig-profile-info">
          <div className="ig-profile-top-row">
            {editingName ? (
              <form className="ig-rename-form" onSubmit={handleSaveName}>
                <input
                  type="text"
                  value={draftName}
                  maxLength={32}
                  onChange={(e) => setDraftName(e.target.value)}
                  aria-label="Tên tài khoản"
                />
                <button type="submit" className="ig-btn-primary ig-btn-sm">
                  Lưu
                </button>
                <button
                  type="button"
                  className="ig-btn-secondary ig-btn-sm"
                  onClick={() => {
                    setDraftName(currentUser.name);
                    setEditingName(false);
                  }}
                >
                  Hủy
                </button>
              </form>
            ) : (
              <>
                <h2>{currentUser.name}</h2>
                <button
                  type="button"
                  className="ig-btn-secondary ig-btn-sm"
                  onClick={() => {
                    setDraftName(currentUser.name);
                    setEditingName(true);
                  }}
                >
                  Đổi tên
                </button>
              </>
            )}
            <button type="button" className="ig-btn-primary ig-btn-sm" onClick={onGoCreate}>
              + Tạo bài viết
            </button>
          </div>
          <div className="ig-profile-stats">
            <span><strong>{posts.length}</strong> bài viết</span>
            <span><strong>{followedAuthors.length}</strong> đang theo dõi</span>
            <span><strong>{totalLikes}</strong> lượt thích</span>
          </div>
          <p className="ig-profile-bio">
            <strong>{currentUser.name}</strong> · {currentUser.subtitle} 📚✨
          </p>
        </div>
      </div>

      <div className="ig-profile-tabs">
        <button
          type="button"
          className={`ig-profile-tab ${tab === "all" ? "active" : ""}`}
          onClick={() => setTab("all")}
        >
          TẤT CẢ ({posts.length})
        </button>
        <button
          type="button"
          className={`ig-profile-tab ${tab === "mine" ? "active" : ""}`}
          onClick={() => setTab("mine")}
        >
          CỦA TÔI ({myPosts.length})
        </button>
        <button
          type="button"
          className={`ig-profile-tab ${tab === "liked" ? "active" : ""}`}
          onClick={() => setTab("liked")}
        >
          ĐÃ THÍCH ({likedPosts.length})
        </button>
        <button
          type="button"
          className={`ig-profile-tab ${tab === "saved" ? "active" : ""}`}
          onClick={() => setTab("saved")}
        >
          ĐÃ LƯU ({bookmarkedPosts.length})
        </button>
      </div>

      {visiblePosts.length === 0 ? (
        <div className="ig-empty-state">
          <p>
            {tab === "mine"
              ? "Bạn chưa đăng bài viết nào bằng tài khoản này."
              : tab === "saved"
                ? "Chưa có bài viết nào được lưu. Bấm biểu tượng Lưu ở góc phải bài viết để lưu lại."
                : "Bạn chưa thích bài viết nào trong phiên này."}
          </p>
        </div>
      ) : (
        <div className="ig-square-grid">
          {visiblePosts.map((post) => (
            <button
              key={post.id}
              type="button"
              className="ig-square-tile"
              onClick={() => onSelectPost(post.id)}
            >
              {post.mediaType === "video" && post.videoUrl ? (
                <>
                  <video src={post.videoUrl} muted playsInline preload="metadata" />
                  <span className="ig-tile-type">🎬</span>
                </>
              ) : post.mediaType !== "text" && post.imageUrl ? (
                <img src={post.imageUrl} alt={post.content} />
              ) : (
                <div className="ig-tile-quote">
                  <p>{post.content}</p>
                </div>
              )}

              <div className="ig-tile-overlay">
                <span>♥ {post.likes}</span>
                <span>💬 {(post.comments ?? []).length}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default ProfileView;
