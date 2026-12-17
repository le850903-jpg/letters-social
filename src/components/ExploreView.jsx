import { useState } from "react";

const CATEGORIES = ["Tất cả", "React", "Frontend", "Trending"];

function ExploreView({ posts, title = "Khám phá", onSelectPost }) {
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");

  const filtered = selectedCategory === "Tất cả"
    ? posts
    : posts.filter((post) => (post.category || "Trending") === selectedCategory);

  return (
    <section className="ig-explore-view">
      <div className="ig-explore-header">
        <h2>{title}</h2>
        <div className="ig-category-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`ig-category-pill ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="ig-empty-state">
          <p>Chưa có bài viết nào trong chủ đề "{selectedCategory}".</p>
        </div>
      ) : (
        <div className="ig-square-grid">
          {filtered.map((post) => (
            <button
              key={post.id}
              type="button"
              className="ig-square-tile"
              onClick={() => onSelectPost(post.id)}
            >
              {post.mediaType === "video" && post.videoUrl ? (
                <>
                  <video
                    src={post.videoUrl}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                    onMouseLeave={(e) => {
                      e.currentTarget.pause();
                      e.currentTarget.currentTime = 0;
                    }}
                  />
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

export default ExploreView;
