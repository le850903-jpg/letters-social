import { useEffect, useRef, useState } from "react";
import Avatar from "./Avatar";

const PREVIEW_LIMIT = 90;

function PostCard({
  post,
  currentUser,
  isFollowing,
  muted,
  onToggleMute,
  onToggleFollow,
  onLike,
  onAddComment,
  onToggleBookmark,
  onShare,
  onOpenMapLocation,
}) {
  console.log("Render PostCard:", post.id);

  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const commentInputRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [mediaError, setMediaError] = useState(false);
  const [heartBurst, setHeartBurst] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [shareNotice, setShareNotice] = useState("");

  const comments = post.comments ?? [];
  const bookmarks = post.bookmarks ?? 0;
  const shares = post.shares ?? 0;
  const isLiked = Boolean(post.liked);
  const topicLabel = post.topic || post.category || "Chia sẻ";
  const isLong = post.content.length > PREVIEW_LIMIT;
  const displayContent =
    isLong && !expanded ? `${post.content.slice(0, PREVIEW_LIMIT)}...` : post.content;

  useEffect(() => {
    const video = videoRef.current;
    const card = cardRef.current;
    if (!video || !card || mediaError || post.mediaType !== "video") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.55 }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, [post.mediaType, post.videoUrl, mediaError]);

  function handleVideoToggle() {
    const video = videoRef.current;
    if (!video || mediaError) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  function handleDoubleClickLike() {
    if (!isLiked) {
      onLike(post.id);
    }
    setHeartBurst(true);
    setTimeout(() => setHeartBurst(false), 750);
  }

  function handleCommentSubmit(e) {
    e.preventDefault();
    const text = commentText.trim();
    if (!text) return;

    onAddComment(post.id, text);
    setCommentText("");
    setShowAllComments(true);
  }

  function handleShareClick() {
    onShare(post.id);
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setShareNotice("Đã sao chép");
    setTimeout(() => setShareNotice(""), 1800);
  }

  const visibleComments = showAllComments ? comments : comments.slice(-2);

  return (
    <article ref={cardRef} className="ig-card">
      {/* Header */}
      <div className="ig-card-header">
        <div className="ig-card-user">
          <span className="ig-ring">
            <Avatar name={post.author} src={post.avatar} className="ig-avatar-sm" />
          </span>
          <div className="ig-user-meta">
            <div className="ig-user-line">
              <strong>{post.author}</strong>
              <span className="ig-dot">•</span>
              <span className="ig-time">{post.time || "Vừa xong"}</span>
              {post.author !== currentUser.name && (
                <>
                  <span className="ig-dot">•</span>
                  <button
                    type="button"
                    className={`ig-follow-link ${isFollowing ? "is-following" : ""}`}
                    onClick={() => onToggleFollow(post.author)}
                  >
                    {isFollowing ? "Đang theo dõi" : "Theo dõi"}
                  </button>
                </>
              )}
            </div>
            <span className="ig-card-sub">
              {typeof post.location === "object" && post.location !== null ? (
                <button
                  type="button"
                  className="ig-location-link"
                  onClick={() => onOpenMapLocation?.(post)}
                  title="Xem vị trí bài đăng trên bản đồ"
                >
                  📍 {post.locationName || "Có vị trí đính kèm"} (
                  {Number(post.location.lat).toFixed(4)}, {Number(post.location.lng).toFixed(4)})
                </button>
              ) : (
                post.location || "Lớp Ứng dụng Web"
              )}{" "}
              · {topicLabel}
              {post.source === "api" ? " · API" : ""}
            </span>
          </div>
        </div>
        <button
          type="button"
          className="ig-more-btn"
          onClick={() => onToggleBookmark(post.id)}
          aria-label="Lưu nhanh bài viết"
          title={post.bookmarked ? "Bỏ lưu bài viết" : "Lưu bài viết"}
        >
          •••
        </button>
      </div>

      {/* Media Box */}
      <div className="ig-media-box" onDoubleClick={handleDoubleClickLike}>
        {post.mediaType === "video" && post.videoUrl && !mediaError ? (
          <>
            <video
              ref={videoRef}
              src={post.videoUrl}
              className="ig-media-el"
              loop
              muted={muted}
              playsInline
              onClick={handleVideoToggle}
              onError={() => setMediaError(true)}
            />
            {!isPlaying && (
              <button
                type="button"
                className="ig-video-play"
                onClick={handleVideoToggle}
                aria-label="Phát video"
              >
                ▶
              </button>
            )}
            <button
              type="button"
              className="ig-mute-pill"
              onClick={onToggleMute}
              aria-label={muted ? "Bật tiếng" : "Tắt tiếng"}
              title={muted ? "Bật tiếng" : "Tắt tiếng"}
            >
              {muted ? "🔇" : "🔊"}
            </button>
          </>
        ) : post.mediaType !== "text" && post.imageUrl && !mediaError ? (
          <img
            src={post.imageUrl}
            alt={post.content}
            className="ig-media-el"
            onError={() => setMediaError(true)}
          />
        ) : (
          <div className={`ig-quote-canvas ${post.source === "api" ? "is-api" : ""}`}>
            <span className="ig-quote-tag">
              #{topicLabel} {post.source === "api" ? "· REST API" : ""}
            </span>
            <p>{displayContent}</p>
            <small>— {post.author}</small>
          </div>
        )}

        {heartBurst && (
          <div className="ig-heart-burst" aria-hidden="true">
            ♥
          </div>
        )}
      </div>

      {/* Action Bar */}
      <div className="ig-card-body">
        <div className="ig-actions-row">
          <div className="ig-actions-left">
            <button
              type="button"
              className={`ig-action-btn ${isLiked ? "is-liked" : ""}`}
              onClick={() => onLike(post.id)}
              aria-label={isLiked ? "Bỏ thích" : "Thích"}
              title={isLiked ? "Bỏ thích" : "Thích"}
            >
              <svg viewBox="0 0 24 24" className="ig-icon-heart">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>

            <button
              type="button"
              className="ig-action-btn"
              onClick={() => commentInputRef.current?.focus()}
              aria-label="Bình luận"
              title="Bình luận"
            >
              <svg viewBox="0 0 24 24" className="ig-icon-outline">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </button>

            <button
              type="button"
              className="ig-action-btn"
              onClick={handleShareClick}
              aria-label="Chia sẻ"
              title="Chia sẻ"
            >
              <svg viewBox="0 0 24 24" className="ig-icon-outline">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
            {shareNotice && <span className="ig-share-toast">{shareNotice}</span>}
          </div>

          <button
            type="button"
            className={`ig-action-btn ${post.bookmarked ? "is-bookmarked" : ""}`}
            onClick={() => onToggleBookmark(post.id)}
            aria-label="Lưu bài viết"
            title="Lưu bài viết"
          >
            <svg viewBox="0 0 24 24" className="ig-icon-bookmark">
              <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
            </svg>
          </button>
        </div>

        {/* Counts */}
        <div className="ig-stats-line">
          <strong>{post.likes} lượt thích</strong>
          <span className="ig-stats-muted">
            {bookmarks} lưu · {shares} chia sẻ
          </span>
        </div>

        {/* Caption + Xem thêm / Thu gọn */}
        <div className="ig-caption">
          <strong>{post.author}</strong> <span>{displayContent}</span>
          {isLong && (
            <button
              type="button"
              className="ig-expand-btn"
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? "Thu gọn" : "Xem thêm"}
            </button>
          )}
        </div>

        {/* Comments */}
        {comments.length > 2 && (
          <button
            type="button"
            className="ig-view-comments-btn"
            onClick={() => setShowAllComments((prev) => !prev)}
          >
            {showAllComments ? "Ẩn bớt bình luận" : `Xem tất cả ${comments.length} bình luận`}
          </button>
        )}

        {visibleComments.length > 0 && (
          <div className="ig-comment-list">
            {visibleComments.map((c) => (
              <div key={c.id} className="ig-comment-item">
                <strong>{c.author}</strong> <span>{c.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Inline Instagram Comment Form */}
      <form className="ig-comment-form" onSubmit={handleCommentSubmit}>
        <input
          ref={commentInputRef}
          type="text"
          className="ig-comment-input"
          placeholder={`Thêm bình luận với tên ${currentUser.name}...`}
          value={commentText}
          maxLength={140}
          onChange={(e) => setCommentText(e.target.value)}
        />
        <button
          type="submit"
          className="ig-comment-submit"
          disabled={!commentText.trim()}
        >
          Đăng
        </button>
      </form>
    </article>
  );
}

export default PostCard;
