import { useEffect, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import NewsFeed from "./components/NewsFeed";
import PostForm from "./components/PostForm";
import ExploreView from "./components/ExploreView";
import ProfileView from "./components/ProfileView";
import PostCard from "./components/PostCard";
import Footer from "./components/Footer";
import ChristmasDecor from "./components/ChristmasDecor";
import Avatar from "./components/Avatar";
import { initialPosts } from "./data/posts";
import { getPosts, sendPost } from "./services/postService";
import { DEFAULT_USER_AVATAR, getAvatarUrl } from "./utils/avatars";

function getCurrentTimeLabel() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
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
    avatar: DEFAULT_USER_AVATAR,
  });
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [activePage, setActivePage] = useState("home");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [followedAuthors, setFollowedAuthors] = useState(["Nguyễn Minh Anh"]);
  const [muted, setMuted] = useState(true);
  const [modalPostId, setModalPostId] = useState(null);
  const [messagesOpen, setMessagesOpen] = useState(false);
  console.log("Render App");

  const uniqueAuthors = Array.from(
    new Set(posts.map((p) => p.author).filter((author) => author !== currentUser.name))
  );

  // GET bài viết từ JSONPlaceholder khi khởi động
  useEffect(() => {
    const controller = new AbortController();
    async function loadPosts() {
      try {
        setLoading(true);
        setError("");
        const apiPosts = await getPosts(controller.signal);
        setPosts((current) => {
          const existingIds = new Set(current.map((p) => p.id));
          const uniqueApiPosts = apiPosts.filter((p) => !existingIds.has(p.id));
          return [...current, ...uniqueApiPosts];
        });
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadPosts();
    return () => controller.abort();
  }, []);

  // Bài tập nâng cao A: Tải lại từ API không trùng id
  async function handleReloadApi() {
    try {
      setReloading(true);
      setError("");
      const apiPosts = await getPosts();
      setPosts((current) => {
        const existingIds = new Set(current.map((p) => p.id));
        const newApiPosts = apiPosts.filter((p) => !existingIds.has(p.id));
        return [...current, ...newApiPosts];
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setReloading(false);
    }
  }

  // Toggle Like (+1 / -1)
  function handleLike(id) {
    setPosts((current) =>
      current.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1),
            }
          : post
      )
    );
  }

  function handleToggleFollow(author) {
    setFollowedAuthors((prev) =>
      prev.includes(author) ? prev.filter((a) => a !== author) : [...prev, author]
    );
  }

  // POST gửi bài viết mới qua REST API
  async function handleAddPost(newPost) {
    try {
      setSending(true);
      setSendError("");
      await sendPost(newPost);
      const localPost = {
        id: `local-${Date.now()}`,
        ...newPost,
        author: currentUser.name,
        avatar: getAvatarUrl(currentUser.name, currentUser.avatar),
        time: getCurrentTimeLabel(),
        likes: 0,
        liked: false,
        bookmarks: 0,
        bookmarked: false,
        shares: 0,
        comments: [],
        source: "local",
      };
      setPosts((current) => [localPost, ...current]);
      setActivePage("home");
      setShowFeed(true);
      setSelectedTopic("Tất cả");
      setLikedOnly(false);
      return true;
    } catch (err) {
      setSendError(err.message);
      return false;
    } finally {
      setSending(false);
    }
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
    setSendError("");
    setModalPostId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleToggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  useEffect(() => {
    document.title = `Letters Social Mini - ${posts.length} bài viết`;
  }, [posts.length]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("letters-theme", theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const localCount = posts.filter((p) => p.source !== "api").length;
  const apiCount = posts.filter((p) => p.source === "api").length;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredPosts = posts.filter((post) => {
    const postTopic = post.topic || post.category || "Chia sẻ";
    const matchesTopic = selectedTopic === "Tất cả" || postTopic === selectedTopic;
    const matchesLiked = !likedOnly || Boolean(post.liked);
    const matchesQuery =
      !normalizedQuery ||
      post.content.toLowerCase().includes(normalizedQuery) ||
      post.author.toLowerCase().includes(normalizedQuery) ||
      postTopic.toLowerCase().includes(normalizedQuery);
    return matchesTopic && matchesLiked && matchesQuery;
  });

  const followingPosts = filteredPosts.filter((p) => followedAuthors.includes(p.author));
  const reelsPosts = filteredPosts.filter((p) => p.mediaType === "video" && p.videoUrl);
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
              placeholder="Tìm tác giả, nội dung, chủ đề..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            {searchQuery && (
              <div className="ig-search-drawer-info">
                <span>Tìm thấy {filteredPosts.length} bài viết</span>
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
                        <Avatar
                          name={post.author}
                          src={post.avatar}
                          className="ig-story-avatar"
                        />
                      </span>
                      <span className="ig-story-name">{post.author}</span>
                    </button>
                  ))}
                </div>

                {/* Buổi 8 Toolbar, Filters & API Stats */}
                <div className="ig-api-bar">
                  <div className="ig-api-toolbar">
                    <button
                      type="button"
                      className="ig-btn-primary ig-btn-sm"
                      onClick={() => handleNavigate("create")}
                    >
                      Tạo bài viết
                    </button>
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
                      onClick={handleReloadApi}
                      disabled={loading || reloading}
                    >
                      {reloading ? "Đang tải lại..." : "Tải lại từ API"}
                    </button>
                  </div>

                  <div className="ig-api-filters">
                    <label htmlFor="topic-filter">
                      Chủ đề:{" "}
                      <select
                        id="topic-filter"
                        value={selectedTopic}
                        onChange={(e) => setSelectedTopic(e.target.value)}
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
                    <span>Cục bộ: <strong>{localCount}</strong></span>
                    {apiCount > 0 && (
                      <span>API: <strong>{apiCount}</strong></span>
                    )}
                    <span>Hiển thị: <strong>{filteredPosts.length}</strong>/{posts.length}</span>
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

                {showFeed ? (
                  filteredPosts.length > 0 ? (
                    <NewsFeed
                      posts={filteredPosts}
                      currentUser={currentUser}
                      followedAuthors={followedAuthors}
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
                      <p>Không có bài viết nào phù hợp với bộ lọc hiện tại.</p>
                      <button
                        type="button"
                        className="ig-btn-secondary"
                        onClick={() => {
                          setSelectedTopic("Tất cả");
                          setLikedOnly(false);
                          setSearchQuery("");
                        }}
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

              {/* Right Suggestions Panel (30% column) */}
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
                          <Avatar name={author} className="ig-avatar-lg-sm" />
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
                  <p>© 2026 LETTERS SOCIAL MINI 4.0</p>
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
              posts={filteredPosts}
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
              sending={sending}
              sendError={sendError}
            />
          )}

          {activePage === "profile" && (
            <ProfileView
              currentUser={currentUser}
              onUpdateUserName={handleUpdateUserName}
              posts={posts}
              followedAuthors={followedAuthors}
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
              <p><strong>Nguyễn Minh Anh:</strong> Giao diện IG kết nối API chạy mượt quá!</p>
              <p><strong>Võ Gia Huy:</strong> Thử nút Tải lại từ API & Đăng bài nha 🚀</p>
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
