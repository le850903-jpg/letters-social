function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function PostCard({ post, onLike }) {
  console.log("Render PostCard:", post.id);

  return (
    <article className="post-card">
      <div className="post-backdrop" aria-hidden="true" />

      <div className="post-top">
        <span className="post-badge">● Dành cho bạn</span>
        <span className="post-time">{post.time}</span>
      </div>

      <div className="post-stage">
        <p className="post-content">{post.content}</p>
      </div>

      <div className="post-bottom">
        <div className="post-meta">
          <strong>@{post.author}</strong>
          <span className="post-sub">{post.time} · Lớp Ứng dụng Web</span>
          <div className="post-music" aria-hidden="true">
            <span className="music-note">♫</span>
            <span>Âm thanh gốc - Letters Social Mini</span>
          </div>
        </div>

        <div className="post-actions">
          <div className="avatar-wrap" aria-hidden="true">
            <div className="avatar">{getInitials(post.author)}</div>
            <span className="avatar-plus">+</span>
          </div>

          <button
            type="button"
            className="action-btn like-btn"
            onClick={() => onLike(post.id)}
          >
            <span className="action-circle">
              <svg viewBox="0 0 24 24" className="icon-heart" aria-hidden="true">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </span>
            <span className="action-label">Thích</span>
            <span className="action-count">{post.likes} lượt thích</span>
          </button>

          <div className="action-btn decorative" aria-hidden="true">
            <span className="action-circle">
              <svg viewBox="0 0 24 24" className="icon-outline">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </span>
            <span className="action-count">Bình luận</span>
          </div>

          <div className="disc" aria-hidden="true">
            <span>♪</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
