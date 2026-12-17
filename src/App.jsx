import { useEffect, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import NewsFeed from "./components/NewsFeed";
import PostForm from "./components/PostForm";
import ExploreView from "./components/ExploreView";
import ProfileView from "./components/ProfileView";
import PostCard from "./components/PostCard";
import ChristmasDecor from "./components/ChristmasDecor";
import { initialPosts } from "./data/posts";

function getCurrentTimeLabel() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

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

function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("letters-theme") || "dark";
    } catch {
      return "dark";
    }
  });
  const [showNoel, setShowNoel] = useState(true);
  const [currentUser, setCurrentUser] = useState({
    name: "letters.social",
    subtitle: "Lớp Ứng dụng Web",
  });
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [activePage, setActivePage] = useState("home");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [followedAuthors, setFollowedAuthors] = useState(["Nguyễn Minh Anh"]);
  const [likedIds, setLikedIds] = useState([]);
  const [muted, setMuted] = useState(true);
  const [modalPostId, setModalPostId] = useState(null);
  const [messagesOpen, setMessagesOpen] = useState(false);
  console.log("Render App");

  const uniqueAuthors = Array.from(
    new Set(posts.map((p) => p.author).filter((author) => author !== currentUser.name))
  );

  function handleLike(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
    setLikedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  function handleToggleFollow(author) {
    setFollowedAuthors((prev) =>
      prev.includes(author) ? prev.filter((a) => a !== author) : [...prev, author]
    );
  }

  function handleAddPost({ content, location, category, mediaType, imageUrl, videoUrl }) {
    setPosts((prev) => {
      const nextId = prev.reduce((max, item) => Math.max(max, item.id), 0) + 1;
      const newPost = {
        id: nextId,
        author: currentUser.name,
        time: getCurrentTimeLabel(),
        location,
        content,
        category,
        mediaType,
        imageUrl,
        videoUrl,
        likes: 0,
        comments: [],
        bookmarks: 0,
        bookmarked: false,
        shares: 0,
      };
      return [newPost, ...prev];
    });
    setShowFeed(true);
    setActivePage("home");
  }

  function handleAddComment(postId, text) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const existing = post.comments ?? [];
        return {
          ...post,
          comments: [
            ...existing,
            { id: Date.now() + Math.random(), author: currentUser.name, text },
          ],
        };
      })
    );
  }

  function handleToggleBookmark(postId) {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const nextBookmarked = !post.bookmarked;
        const currentCount = post.bookmarks ?? 0;
        return {
          ...post,
          bookmarked: nextBookmarked,
          bookmarks: Math.max(0, currentCount + (nextBookmarked ? 1 : -1)),
        };
      })
    );
  }

  function handleShare(postId) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, shares: (post.shares ?? 0) + 1 } : post
      )
    );
  }

  function handleUpdateUserName(newName) {
    const oldName = currentUser.name;
    setCurrentUser((prev) => ({ ...prev, name: newName }));
    setPosts((prev) =>
      prev.map((post) => ({
        ...post,
        author: post.author === oldName ? newName : post.author,
        comments: (post.comments ?? []).map((c) =>
          c.author === oldName ? { ...c, author: newName } : c
        ),
      }))
    );
  }

  function handleNavigate(page) {
    setActivePage(page);
    setSearchOpen(false);
    setModalPostId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleToggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("letters-theme", theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchedPosts = normalizedQuery
    ? posts.filter(
        (p) =>
          p.content.toLowerCase().includes(normalizedQuery) ||
          p.author.toLowerCase().includes(normalizedQuery) ||
          (p.category || "").toLowerCase().includes(normalizedQuery)
      )
    : posts;

  const followingPosts = searchedPosts.filter((p) => followedAuthors.includes(p.author));
  const reelsPosts = searchedPosts.filter((p) => p.mediaType === "video" && p.videoUrl);
  const modalPost = modalPostId ? posts.find((p) => p.id === modalPostId) : null;

  return (
    <div className={`ig-shell ${showNoel ? "noel-enabled" : ""}`}>
      {showNoel && <ChristmasDecor />}

      <Header
        theme={theme}
        onToggleTheme={handleToggleTheme}
        showNoel={showNoel}
        onToggleNoel={() => setShowNoel((prev) => !prev)}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="ig-layout">
        <Sidebar
          currentUser={currentUser}
          activePage={activePage}
          onNavigate={handleNavigate}
          searchOpen={searchOpen}
          onToggleSearch={() => setSearchOpen((prev) => !prev)}
          followedAuthors={followedAuthors}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          showNoel={showNoel}
          onToggleNoel={() => setShowNoel((prev) => !prev)}
          showFeed={showFeed}
          onToggleFeed={() => setShowFeed((prev) => !prev)}
        />

        {searchOpen && (
          <div className="ig-search-drawer">
            <div className="ig-search-drawer-header">
              <h3>Tìm kiếm</h3>
              <button
                type="button"
                className="ig-icon-close"
                onClick={() => setSearchOpen(false)}
                aria-label="Đóng tìm kiếm"
              >
                ✕
              </button>
            </div>
            <input
              type="search"
              placeholder="Tìm tác giả, nội dung, #hashtag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            {searchQuery && (
              <div className="ig-search-drawer-info">
                <span>Tìm thấy {searchedPosts.length} bài viết</span>
                <button
                  type="button"
                  className="ig-link-btn"
                  onClick={() => setSearchQuery("")}
                >
                  Xóa
                </button>
              </div>
            )}
          </div>
        )}

        <main className="ig-main">
          {activePage === "home" && (
            <div className="ig-home-columns">
              <div className="ig-feed-col">
                {/* Stories Row */}
                <div className="ig-stories-row" aria-label="Tin nổi bật">
                  <button
                    type="button"
                    className="ig-story-item"
                    onClick={() => handleNavigate("create")}
                  >
                    <span className="ig-story-ring ig-story-ring-add">
                      <span className="ig-story-avatar">+</span>
                    </span>
                    <span className="ig-story-name">Đăng bài</span>
                  </button>
                  {posts.slice(0, 6).map((post) => (
                    <button
                      key={post.id}
                      type="button"
                      className="ig-story-item"
                      onClick={() => setModalPostId(post.id)}
                    >
                      <span className="ig-story-ring">
                        <span className="ig-story-avatar">
                          {getInitials(post.author)}
                        </span>
                      </span>
                      <span className="ig-story-name">{post.author}</span>
                    </button>
                  ))}
                </div>

                {showFeed ? (
                  searchedPosts.length > 0 ? (
                    <NewsFeed
                      posts={searchedPosts}
                      currentUser={currentUser}
                      followedAuthors={followedAuthors}
                      likedIds={likedIds}
                      muted={muted}
                      onToggleMute={() => setMuted((prev) => !prev)}
                      onToggleFollow={handleToggleFollow}
                      onLike={handleLike}
                      onAddComment={handleAddComment}
                      onToggleBookmark={handleToggleBookmark}
                      onShare={handleShare}
                    />
                  ) : (
                    <div className="ig-empty-state">
                      <p>Không tìm thấy bài viết nào khớp với "{searchQuery}".</p>
                      <button
                        type="button"
                        className="ig-btn-secondary"
                        onClick={() => setSearchQuery("")}
                      >
                        Xóa tìm kiếm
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
              </div>

              {/* Right Suggestions Panel (Desktop) */}
              <aside className="ig-right-panel">
                <div className="ig-me-row">
                  <div className="ig-avatar-md">{getInitials(currentUser.name)}</div>
                  <div className="ig-me-info">
                    <strong>{currentUser.name}</strong>
                    <span>{currentUser.subtitle}</span>
                  </div>
                  <button
                    type="button"
                    className="ig-link-btn"
                    onClick={() => handleNavigate("profile")}
                  >
                    Chuyển
                  </button>
                </div>

                <div className="ig-suggest-header">
                  <span>Gợi ý cho bạn</span>
                  <button
                    type="button"
                    className="ig-link-btn-muted"
                    onClick={() => handleNavigate("explore")}
                  >
                    Xem tất cả
                  </button>
                </div>

                <div className="ig-suggest-list">
                  {uniqueAuthors.slice(0, 5).map((author) => {
                    const isFollowing = followedAuthors.includes(author);
                    return (
                      <div key={author} className="ig-suggest-row">
                        <div className="ig-suggest-user">
                          <span className="ig-avatar-lg-sm">
                            {getInitials(author)}
                          </span>
                          <div>
                            <strong>{author}</strong>
                            <span>Gợi ý cho bạn</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          className={`ig-link-btn ${isFollowing ? "is-muted" : ""}`}
                          onClick={() => handleToggleFollow(author)}
                        >
                          {isFollowing ? "Đang theo dõi" : "Theo dõi"}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="ig-right-footer">
                  <p>Giới thiệu · Trợ giúp · Báo chí · API · Việc làm · Quyền riêng tư · Điều khoản · Vị trí · Ngôn ngữ</p>
                  <p>© 2026 LETTERS SOCIAL MINI</p>
                </div>
              </aside>
            </div>
          )}

          {activePage === "following" && (
            followingPosts.length > 0 ? (
              <NewsFeed
                posts={followingPosts}
                currentUser={currentUser}
                title="Đang theo dõi"
                followedAuthors={followedAuthors}
                likedIds={likedIds}
                muted={muted}
                onToggleMute={() => setMuted((prev) => !prev)}
                onToggleFollow={handleToggleFollow}
                onLike={handleLike}
                onAddComment={handleAddComment}
                onToggleBookmark={handleToggleBookmark}
                onShare={handleShare}
              />
            ) : (
              <div className="ig-empty-state">
                <h3>Chưa có bài viết từ người bạn theo dõi</h3>
                <p>Hãy quay lại Trang chủ và bấm Theo dõi những bạn cùng lớp nhé.</p>
                <button
                  type="button"
                  className="ig-btn-primary"
                  onClick={() => handleNavigate("home")}
                >
                  Về Trang chủ
                </button>
              </div>
            )
          )}

          {activePage === "explore" && (
            <ExploreView
              posts={searchedPosts}
              title="Khám phá"
              onSelectPost={(id) => setModalPostId(id)}
            />
          )}

          {activePage === "reels" && (
            reelsPosts.length > 0 ? (
              <ExploreView
                posts={reelsPosts}
                title="Reels Video"
                onSelectPost={(id) => setModalPostId(id)}
              />
            ) : (
              <div className="ig-empty-state">
                <h3>Chưa có video Reels nào</h3>
                <button
                  type="button"
                  className="ig-btn-primary"
                  onClick={() => handleNavigate("create")}
                >
                  + Đăng video mới
                </button>
              </div>
            )
          )}

          {activePage === "create" && (
            <PostForm
              currentUser={currentUser}
              onAddPost={handleAddPost}
              onClose={() => handleNavigate("home")}
            />
          )}

          {activePage === "profile" && (
            <ProfileView
              currentUser={currentUser}
              onUpdateUserName={handleUpdateUserName}
              posts={posts}
              followedAuthors={followedAuthors}
              likedIds={likedIds}
              onSelectPost={(id) => setModalPostId(id)}
              onGoCreate={() => handleNavigate("create")}
            />
          )}
        </main>
      </div>

      {/* Floating Bottom-Right Messages Pill (Desktop) */}
      <div className="ig-messages-dock">
        {messagesOpen && (
          <div className="ig-messages-popup">
            <div className="ig-messages-popup-header">
              <strong>Tin nhắn lớp UDW</strong>
              <button
                type="button"
                className="ig-icon-close"
                onClick={() => setMessagesOpen(false)}
                aria-label="Đóng tin nhắn"
              >
                ✕
              </button>
            </div>
            <div className="ig-messages-popup-body">
              <p><strong>Nguyễn Minh Anh:</strong> Giao diện IG mới nhìn xịn quá!</p>
              <p><strong>Võ Gia Huy:</strong> Nhớ thử đăng bài và bình luận nha 🎄</p>
            </div>
          </div>
        )}
        <button
          type="button"
          className="ig-messages-pill"
          onClick={() => setMessagesOpen((prev) => !prev)}
        >
          <span className="ig-msg-icon-wrap">
            <svg viewBox="0 0 24 24" className="ig-msg-svg">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
            <span className="ig-msg-badge">1</span>
          </span>
          <span>Tin nhắn</span>
        </button>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="ig-mobile-nav" aria-label="Điều hướng di động">
        <button
          type="button"
          className={`ig-mobile-btn ${activePage === "home" ? "active" : ""}`}
          onClick={() => handleNavigate("home")}
          aria-label="Trang chủ"
        >
          🏠
        </button>
        <button
          type="button"
          className={`ig-mobile-btn ${activePage === "explore" ? "active" : ""}`}
          onClick={() => handleNavigate("explore")}
          aria-label="Khám phá"
        >
          🧭
        </button>
        <button
          type="button"
          className={`ig-mobile-btn ${activePage === "create" ? "active" : ""}`}
          onClick={() => handleNavigate("create")}
          aria-label="Tạo bài viết"
        >
          ➕
        </button>
        <button
          type="button"
          className={`ig-mobile-btn ${activePage === "reels" ? "active" : ""}`}
          onClick={() => handleNavigate("reels")}
          aria-label="Reels"
        >
          🎬
        </button>
        <button
          type="button"
          className={`ig-mobile-btn ${activePage === "profile" ? "active" : ""}`}
          onClick={() => handleNavigate("profile")}
          aria-label="Trang cá nhân"
        >
          👤
        </button>
      </nav>

      {/* Post Detail Modal */}
      {modalPost && (
        <div
          className="ig-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalPostId(null);
          }}
        >
          <div className="ig-modal-content">
            <button
              type="button"
              className="ig-modal-close"
              onClick={() => setModalPostId(null)}
              aria-label="Đóng"
            >
              ✕
            </button>
            <PostCard
              post={modalPost}
              currentUser={currentUser}
              isFollowing={followedAuthors.includes(modalPost.author)}
              isLiked={likedIds.includes(modalPost.id)}
              muted={muted}
              onToggleMute={() => setMuted((prev) => !prev)}
              onToggleFollow={handleToggleFollow}
              onLike={handleLike}
              onAddComment={handleAddComment}
              onToggleBookmark={handleToggleBookmark}
              onShare={handleShare}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
