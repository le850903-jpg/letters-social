import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Sidebar from "./components/Sidebar.jsx";
import Navigation from "./components/Navigation.jsx";
import NewsFeed from "./components/NewsFeed.jsx";
import ExploreView from "./components/ExploreView.jsx";
import PostCard from "./components/PostCard.jsx";
import MapView from "./components/MapView.jsx";
import ChristmasDecor from "./components/ChristmasDecor.jsx";
import Avatar from "./components/Avatar.jsx";
import HomePage from "./pages/HomePage.jsx";
import CreatePostPage from "./pages/CreatePostPage.jsx";
import MapPage from "./pages/MapPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import HelpPage from "./pages/HelpPage.jsx";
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
    developerName: "Nguyễn Văn A",
    subtitle: "Lớp Ứng dụng Web",
    avatar: DEFAULT_USER_AVATAR,
  });
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [topic, setTopic] = useState("Tất cả");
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
  const [showMap, setShowMap] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [attachedLocation, setAttachedLocation] = useState(null);
  const [focusLocation, setFocusLocation] = useState(null);
  const [locationShareOpen, setLocationShareOpen] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");
  const [locationRecipients, setLocationRecipients] = useState([]);
  const [locationShareStatus, setLocationShareStatus] = useState("");
  const navigate = useNavigate();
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
        if (!controller.signal.aborted) {
          setPosts((current) => [
            ...current.filter((p) => !String(p.id).startsWith("api-")),
            ...apiPosts,
          ]);
        }
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadPosts();
    return () => controller.abort();
  }, []);

  // Tải lại từ API không trùng id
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
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2)}`,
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
      setAttachedLocation(null);
      setShowFeed(true);
      setTopic("Tất cả");
      setLikedOnly(false);
      navigate("/");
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

  function handleResetNavigationUI() {
    setSearchOpen(false);
    setSendError("");
    setModalPostId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleChooseLocation(loc) {
    setSelectedLocation(loc);
  }

  function handleUseLocationForPost(loc) {
    setAttachedLocation(loc);
    setSendError("");
    navigate("/create");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleOpenMapLocation(post) {
    if (!post?.location || typeof post.location !== "object") return;
    setFocusLocation({
      lng: post.location.lng,
      lat: post.location.lat,
      name: post.locationName || "",
    });
    setModalPostId(null);
    navigate("/map");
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
    const matchesTopic = topic === "Tất cả" || postTopic === topic;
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
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="ig-layout">
        <Sidebar
          currentUser={currentUser}
          onNavigate={handleResetNavigationUI}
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
          <div className="ig-main-stack">
            <Navigation />

            <Routes>
              <Route
                path="/"
                element={
                  <HomePage
                    posts={posts}
                    filteredPosts={filteredPosts}
                    currentUser={currentUser}
                    followedAuthors={followedAuthors}
                    uniqueAuthors={uniqueAuthors}
                    onToggleFollow={handleToggleFollow}
                    onLike={handleLike}
                    onAddComment={handleAddComment}
                    onToggleBookmark={handleToggleBookmark}
                    onShare={handleShare}
                    muted={muted}
                    onToggleMute={() => setMuted((prev) => !prev)}
                    loading={loading}
                    reloading={reloading}
                    error={error}
                    onReloadApi={handleReloadApi}
                    topic={topic}
                    setTopic={setTopic}
                    likedOnly={likedOnly}
                    setLikedOnly={setLikedOnly}
                    showFeed={showFeed}
                    setShowFeed={setShowFeed}
                    showMap={showMap}
                    setShowMap={setShowMap}
                    selectedLocation={selectedLocation}
                    onChooseLocation={handleChooseLocation}
                    onUseLocationForPost={handleUseLocationForPost}
                    onOpenLocationShare={() => {
                      setLocationShareOpen(true);
                      setLocationShareStatus("");
                    }}
                    onSelectPost={(id) => setModalPostId(id)}
                    onOpenMapLocation={handleOpenMapLocation}
                    localCount={localCount}
                    apiCount={apiCount}
                    onResetFilters={() => {
                      setTopic("Tất cả");
                      setLikedOnly(false);
                      setSearchQuery("");
                    }}
                    theme={theme}
                  />
                }
              />

              <Route
                path="/create"
                element={
                  <CreatePostPage
                    currentUser={currentUser}
                    onAddPost={handleAddPost}
                    sending={sending}
                    sendError={sendError}
                    attachedLocation={attachedLocation}
                    onClearAttachedLocation={() => setAttachedLocation(null)}
                    theme={theme}
                    posts={posts}
                  />
                }
              />

              <Route
                path="/map"
                element={
                  <MapPage
                    posts={posts}
                    selectedLocation={selectedLocation}
                    focusLocation={focusLocation}
                    onChooseLocation={handleChooseLocation}
                    onUseLocationForPost={handleUseLocationForPost}
                    onOpenLocationShare={() => {
                      setLocationShareOpen(true);
                      setLocationShareStatus("");
                    }}
                    onSelectPost={(id) => setModalPostId(id)}
                    theme={theme}
                  />
                }
              />

              <Route
                path="/profile"
                element={
                  <ProfilePage
                    currentUser={currentUser}
                    onUpdateUserName={handleUpdateUserName}
                    posts={posts}
                    followedAuthors={followedAuthors}
                    onSelectPost={(id) => setModalPostId(id)}
                  />
                }
              />

              <Route path="/about" element={<AboutPage />} />
              <Route path="/help" element={<HelpPage />} />

              <Route
                path="/following"
                element={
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
                      onOpenMapLocation={handleOpenMapLocation}
                    />
                  ) : (
                    <div className="ig-empty-state">
                      <h3>Chưa có bài viết từ người bạn theo dõi</h3>
                      <p>Hãy quay lại Trang chủ và bấm Theo dõi những bạn cùng lớp nhé.</p>
                      <Link to="/" className="ig-btn-primary ig-link-btn-box">
                        Về Trang chủ
                      </Link>
                    </div>
                  )
                }
              />

              <Route
                path="/explore"
                element={
                  <ExploreView
                    posts={filteredPosts}
                    title="Khám phá"
                    onSelectPost={(id) => setModalPostId(id)}
                  />
                }
              />

              <Route
                path="/reels"
                element={
                  reelsPosts.length > 0 ? (
                    <ExploreView
                      posts={reelsPosts}
                      title="Reels Video"
                      onSelectPost={(id) => setModalPostId(id)}
                    />
                  ) : (
                    <div className="ig-empty-state">
                      <h3>Chưa có video Reels nào</h3>
                      <Link to="/create" className="ig-btn-primary ig-link-btn-box">
                        + Đăng bài mới
                      </Link>
                    </div>
                  )
                }
              />

              <Route
                path="*"
                element={
                  <div className="ig-empty-state">
                    <h2>Không tìm thấy trang.</h2>
                    <p>Đường dẫn bạn mở không tồn tại trong Letters Social Mini.</p>
                    <Link to="/" className="ig-btn-primary ig-link-btn-box">
                      Về Trang chủ
                    </Link>
                  </div>
                }
              />
            </Routes>
          </div>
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
              <p>
                <strong>Nguyễn Minh Anh:</strong> Giao diện SPA chuyển trang mượt quá!
              </p>
              <p>
                <strong>Võ Gia Huy:</strong> Bấm vào Bản đồ để xem ảnh bài đăng theo vị trí nha 📍
              </p>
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
        <NavLink
          to="/"
          end
          className={({ isActive }) => `ig-mobile-btn ${isActive ? "active" : ""}`}
          aria-label="Trang chủ"
        >
          🏠
        </NavLink>
        <NavLink
          to="/explore"
          className={({ isActive }) => `ig-mobile-btn ${isActive ? "active" : ""}`}
          aria-label="Khám phá"
        >
          🧭
        </NavLink>
        <NavLink
          to="/create"
          className={({ isActive }) => `ig-mobile-btn ${isActive ? "active" : ""}`}
          aria-label="Đăng bài"
        >
          ➕
        </NavLink>
        <NavLink
          to="/map"
          className={({ isActive }) => `ig-mobile-btn ${isActive ? "active" : ""}`}
          aria-label="Bản đồ"
        >
          📍
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) => `ig-mobile-btn ${isActive ? "active" : ""}`}
          aria-label="Hồ sơ"
        >
          👤
        </NavLink>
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
              onOpenMapLocation={handleOpenMapLocation}
            />
          </div>
        </div>
      )}

      {locationShareOpen && (
        <div
          className="location-share-screen"
          role="dialog"
          aria-modal="true"
          aria-label="Chia sẻ vị trí"
        >
          <div className="location-share-map">
            <MapView
              onLocationChange={handleChooseLocation}
              posts={posts}
              selectedLocation={selectedLocation}
              theme={theme}
            />
            <button
              type="button"
              className="location-share-back"
              onClick={() => setLocationShareOpen(false)}
              aria-label="Đóng"
            >
              ‹
            </button>
            <div className="location-share-title">📍 Chia sẻ vị trí</div>
            <button
              type="button"
              className="location-share-locate"
              onClick={() => {
                if (!navigator.geolocation) {
                  setLocationShareStatus("Trình duyệt không hỗ trợ lấy vị trí.");
                  return;
                }
                setLocationShareStatus("Đang lấy vị trí hiện tại…");
                navigator.geolocation.getCurrentPosition(
                  ({ coords }) => {
                    setSelectedLocation({ lng: coords.longitude, lat: coords.latitude });
                    setLocationShareStatus("Đã cập nhật vị trí hiện tại.");
                  },
                  () =>
                    setLocationShareStatus(
                      "Không lấy được vị trí. Hãy cho phép truy cập vị trí hoặc chọn điểm trên bản đồ."
                    ),
                  { enableHighAccuracy: true, timeout: 10000 }
                );
              }}
              aria-label="Lấy vị trí hiện tại"
            >
              ➤
            </button>
            <button
              type="button"
              className="location-share-bookmark"
              onClick={() =>
                setLocationShareStatus("Chạm vào bản đồ để chọn vị trí muốn chia sẻ.")
              }
              aria-label="Chọn vị trí trên bản đồ"
            >
              ⌖
            </button>
          </div>
          <section className="location-share-sheet">
            <div className="location-sheet-handle" />
            <h2>Chia sẻ vị trí với bạn bè</h2>
            <label className="location-search">
              <span aria-hidden="true">⌕</span>
              <input
                value={locationSearch}
                onChange={(event) => setLocationSearch(event.target.value)}
                placeholder="Tìm kiếm bạn bè…"
              />
            </label>
            {locationShareStatus && (
              <p className="location-share-status" role="status">
                {locationShareStatus}
              </p>
            )}
            <div className="location-friend-list">
              {uniqueAuthors
                .filter((name) => name.toLowerCase().includes(locationSearch.toLowerCase()))
                .map((name) => {
                  const authorPost = posts.find((post) => post.author === name);
                  const checked = locationRecipients.includes(name);
                  return (
                    <button
                      type="button"
                      className={`location-friend${checked ? " selected" : ""}`}
                      key={name}
                      onClick={() =>
                        setLocationRecipients((current) =>
                          checked
                            ? current.filter((item) => item !== name)
                            : [...current, name]
                        )
                      }
                    >
                      <Avatar src={authorPost?.avatar} name={name} className="ig-avatar-md" />
                      <span className="location-friend-name">{name}</span>
                      <span className="location-friend-check">{checked ? "✓" : "+"}</span>
                    </button>
                  );
                })}
              {uniqueAuthors.length === 0 && (
                <p className="location-share-status">Chưa có bạn bè để chia sẻ.</p>
              )}
            </div>
            <button
              type="button"
              className="ig-btn-primary location-share-submit"
              disabled={!locationRecipients.length}
              onClick={() => {
                if (!selectedLocation) {
                  setLocationShareStatus(
                    "Chọn vị trí trên bản đồ hoặc bấm nút định vị trước."
                  );
                  return;
                }
                setLocationShareStatus(
                  `Đã chọn chia sẻ vị trí với ${locationRecipients.length} người.`
                );
              }}
            >
              Chia sẻ vị trí{locationRecipients.length ? ` · ${locationRecipients.length}` : ""}
            </button>
          </section>
        </div>
      )}
    </div>
  );
}

export default App;
