import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <section className="ig-page-shell">
      <article className="ig-info-card">
        <h2>Giới thiệu Letters Social Mini 5.0</h2>
        <p>
          Letters Social Mini là dự án thực hành môn Ứng dụng Web bằng React,
          kết hợp giao diện mạng xã hội hiện đại và các kỹ thuật SPA từng bước.
        </p>
        <p>
          <strong>Đã học &amp; tích hợp:</strong> Component, Props, State, Form &amp; Validation,
          Conditional Rendering, useEffect &amp; Cleanup, REST API (GET/POST),
          Mapbox GL JS + Geocoder và React Router (SPA).
        </p>
        <p>
          <strong>Trang web trực tuyến:</strong>{" "}
          <a
            href="https://le850903-jpg.github.io/letters-social/"
            target="_blank"
            rel="noopener noreferrer"
            className="ig-external-link"
          >
            https://le850903-jpg.github.io/letters-social/ ↗
          </a>
        </p>

        <div className="ig-info-actions">
          <a
            href="https://le850903-jpg.github.io/letters-social/"
            target="_blank"
            rel="noopener noreferrer"
            className="ig-btn-primary ig-btn-sm ig-link-btn-box"
          >
            Mở trang GitHub Pages ↗
          </a>
          <Link to="/" className="ig-btn-secondary ig-btn-sm ig-link-btn-box">
            Xem bảng tin
          </Link>
          <Link to="/map" className="ig-btn-secondary ig-btn-sm ig-link-btn-box">
            Mở bản đồ cộng đồng
          </Link>
          <Link to="/profile" className="ig-btn-secondary ig-btn-sm ig-link-btn-box">
            Hồ sơ nhà phát triển
          </Link>
        </div>
      </article>
    </section>
  );
}
