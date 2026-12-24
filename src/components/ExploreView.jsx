import { useState } from "react";

const TOPICS = ["Tất cả", "Học tập", "Công nghệ", "Chia sẻ"];

function ExploreView({ posts, title = "Khám phá", onSelectPost }) {
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");

  const filtered = selectedTopic === "Tất cả"
    ? posts
    : posts.filter((post) => (post.topic || post.category || "Chia sẻ") === selectedTopic);

  return (
    <section className="ig-explore-view">
      <div className="ig-explore-header">
        <h2>{title}</h2>
        <div className="ig-category-pills">
          {TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              className={`ig-category-pill ${selectedTopic === topic ? "active" : ""}`}
              onClick={() => setSelectedTopic(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="ig-empty-state">
          <p>Chưa có bài viết nào trong chủ đề "{selectedTopic}".</p>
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
                  <p>{post.content.slice(0, 72)}{post.content.length > 72 ? "..." : ""}</p>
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
