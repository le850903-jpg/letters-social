import { Link, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm.jsx";

export default function CreatePostPage({
  currentUser,
  onAddPost,
  sending,
  sendError,
  attachedLocation,
  onClearAttachedLocation,
  theme,
  posts,
}) {
  const navigate = useNavigate();

  return (
    <section className="ig-page-shell">
      <div className="ig-page-banner">
        <div>
          <h2>Đăng bài mới</h2>
          <p>
            {attachedLocation
              ? `Vị trí từ Bản đồ đã sẵn sàng gắn vào bài viết (${Number(attachedLocation.lat).toFixed(4)}, ${Number(attachedLocation.lng).toFixed(4)}).`
              : "Chưa chọn tọa độ từ bản đồ — bạn có thể chọn nhanh bên dưới hoặc mở trang Bản đồ."}
          </p>
        </div>
        <Link to="/map" className="ig-btn-secondary ig-btn-sm ig-link-btn-box">
          🗺 Chọn trên /map
        </Link>
      </div>

      <PostForm
        currentUser={currentUser}
        onAddPost={onAddPost}
        onClose={() => navigate("/")}
        sending={sending}
        sendError={sendError}
        attachedLocation={attachedLocation}
        onClearAttachedLocation={onClearAttachedLocation}
        theme={theme}
        posts={posts}
      />
    </section>
  );
}
