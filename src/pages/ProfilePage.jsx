import { useNavigate } from "react-router-dom";
import ProfileView from "../components/ProfileView.jsx";

export default function ProfilePage({
  currentUser,
  onUpdateUserName,
  posts,
  followedAuthors,
  onSelectPost,
}) {
  const navigate = useNavigate();

  return (
    <section className="ig-page-shell ig-profile-page">
      <div className="ig-dev-card">
        <h2>Hồ sơ nhà phát triển</h2>
        <div className="ig-dev-grid">
          <p>
            <strong>Họ tên:</strong> {currentUser.developerName || "Nguyễn Văn A"}
          </p>
          <p>
            <strong>Ngành:</strong> Lập trình Web
          </p>
          <p>
            <strong>Ứng dụng:</strong> Letters Social Mini 5.0
          </p>
          <p>
            <strong>Tài khoản hiển thị:</strong> @{currentUser.name}
          </p>
        </div>
        <small>Thông tin minh họa, chưa có đăng nhập.</small>
      </div>

      <ProfileView
        currentUser={currentUser}
        onUpdateUserName={onUpdateUserName}
        posts={posts}
        followedAuthors={followedAuthors}
        onSelectPost={onSelectPost}
        onGoCreate={() => navigate("/create")}
      />
    </section>
  );
}
