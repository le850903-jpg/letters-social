import { Link } from "react-router-dom";
import MapView from "../components/MapView.jsx";

export default function MapPage({
  posts,
  selectedLocation,
  focusLocation,
  onChooseLocation,
  onUseLocationForPost,
  onOpenLocationShare,
  onSelectPost,
  theme,
}) {
  const locatedCount = posts.filter(
    (p) => p.location && typeof p.location === "object"
  ).length;

  return (
    <section className="ig-page-shell">
      <div className="map-panel map-page-panel">
        <div className="map-panel-head">
          <div>
            <h2>Bản đồ cộng đồng</h2>
            <p className="map-hint">
              Đang hiển thị {locatedCount} bài đăng có vị trí trên bản đồ (nhấn ghim ảnh để xem bài).
            </p>
          </div>
          <div className="map-panel-actions">
            <button
              type="button"
              className="ig-btn-primary ig-btn-sm"
              onClick={onOpenLocationShare}
            >
              Chia sẻ vị trí
            </button>
            <Link to="/create" className="ig-btn-secondary ig-btn-sm ig-link-btn-box">
              + Đăng bài
            </Link>
          </div>
        </div>

        <MapView
          onLocationChange={onChooseLocation}
          posts={posts}
          selectedLocation={selectedLocation}
          focusLocation={focusLocation}
          onSelectPost={onSelectPost}
          theme={theme}
        />

        {selectedLocation ? (
          <div className="map-selected-row">
            <p className="map-coords">
              Đã chọn: {selectedLocation.lat.toFixed(5)},{" "}
              {selectedLocation.lng.toFixed(5)}
              {selectedLocation.name ? ` · ${selectedLocation.name}` : ""}
            </p>
            <button
              type="button"
              className="ig-btn-primary ig-btn-sm"
              onClick={() => onUseLocationForPost(selectedLocation)}
            >
              Sử dụng vị trí này cho bài đăng
            </button>
          </div>
        ) : (
          <p className="map-hint">
            Nhấn bản đồ hoặc tìm địa điểm trên Geocoder để chọn vị trí.
          </p>
        )}
      </div>
    </section>
  );
}
