import { Link } from "react-router-dom";

export default function HelpPage() {
  return (
    <section className="ig-page-shell">
      <article className="ig-info-card">
        <h2>Trợ giúp &amp; Hướng dẫn sử dụng</h2>
        <ul className="ig-help-list">
          <li>
            <strong>Trang chủ (<code>/</code>):</strong> Xem bảng tin, lọc theo chủ đề, lọc bài đã thích, tải lại bài từ JSONPlaceholder API và thả tim/bình luận.
          </li>
          <li>
            <strong>Đăng bài (<code>/create</code>):</strong> Tạo bài viết mới kèm ảnh, video hoặc vị trí chọn từ bản đồ rồi gửi POST lên API.
          </li>
          <li>
            <strong>Bản đồ (<code>/map</code>):</strong> Xem vị trí các bài đăng dưới dạng ghim ảnh/avatar, tìm địa điểm bằng Geocoder hoặc chọn tọa độ để gắn vào bài đăng mới.
          </li>
          <li>
            <strong>Hồ sơ (<code>/profile</code>):</strong> Xem thông tin nhà phát triển, đổi tên tài khoản hiển thị và lọc bài viết của tôi / đã thích / đã lưu.
          </li>
          <li>
            <strong>Lưu ý lưu trữ (Bài tập D):</strong> Khi chuyển trang trong SPA, bài viết và lượt Like được giữ nguyên trong State của <code>App</code>. Nếu nhấn <strong>F5 / Refresh</strong> toàn trang, dữ liệu mới thêm sẽ mất vì ứng dụng Front-end chưa nối Database thật và JSONPlaceholder chỉ mô phỏng POST.
          </li>
        </ul>

        <div className="ig-info-actions">
          <Link to="/" className="ig-btn-primary ig-btn-sm ig-link-btn-box">
            Quay về Trang chủ
          </Link>
          <Link to="/create" className="ig-btn-secondary ig-btn-sm ig-link-btn-box">
            Thử đăng bài
          </Link>
        </div>
      </article>
    </section>
  );
}
