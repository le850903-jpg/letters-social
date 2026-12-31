import { useEffect, useState } from "react";
import Avatar from "./Avatar";
import MapView from "./MapView";
import { SAMPLE_IMAGES, SAMPLE_VIDEOS, VIETNAM_SPOTS } from "../data/posts";

function sanitizeText(value) {
  return value.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();
}

function PostForm({
  currentUser,
  onAddPost,
  onClose,
  sending = false,
  sendError = "",
  attachedLocation = null,
  onClearAttachedLocation,
  theme = "dark",
  posts = [],
}) {
  const [content, setContent] = useState("");
  const [locationName, setLocationName] = useState("");
  const [pickedCoords, setPickedCoords] = useState(null);
  const [showInlineMap, setShowInlineMap] = useState(false);
  const [topic, setTopic] = useState("Học tập");
  const [mediaType, setMediaType] = useState("image");
  const [imageUrl, setImageUrl] = useState(SAMPLE_IMAGES[0].url);
  const [videoUrl, setVideoUrl] = useState(SAMPLE_VIDEOS[0].url);
  const [localObjectUrl, setLocalObjectUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (localObjectUrl) {
        URL.revokeObjectURL(localObjectUrl);
      }
    };
  }, [localObjectUrl]);

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (localObjectUrl) {
      URL.revokeObjectURL(localObjectUrl);
    }
    const url = URL.createObjectURL(file);
    setLocalObjectUrl(url);
    if (mediaType === "video") {
      setVideoUrl(url);
    } else {
      setMediaType("image");
      setImageUrl(url);
    }
    if (error) setError("");
  }

  function handleReset() {
    setContent("");
    setLocationName("");
    setPickedCoords(null);
    onClearAttachedLocation?.();
    setShowInlineMap(false);
    setTopic("Học tập");
    setMediaType("image");
    setImageUrl(SAMPLE_IMAGES[0].url);
    setVideoUrl(SAMPLE_VIDEOS[0].url);
    setLocalObjectUrl("");
    setError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const cleanContent = sanitizeText(content);

    if (!cleanContent) {
      setError("Vui lòng nhập nội dung bài viết (không được để trống).");
      return;
    }

    if (cleanContent.length < 3) {
      setError("Nội dung bài viết cần ít nhất 3 ký tự.");
      return;
    }

    const cleanLocationName = sanitizeText(locationName);
    const finalCoords = pickedCoords ?? attachedLocation;

    const ok = await onAddPost({
      author: currentUser.name,
      topic,
      category: topic,
      content: cleanContent,
      location: finalCoords
        ? { lng: finalCoords.lng, lat: finalCoords.lat }
        : cleanLocationName || currentUser.subtitle || "Lớp Ứng dụng Web",
      locationName: finalCoords ? cleanLocationName || finalCoords.name || "Vị trí đã chọn" : "",
      mediaType,
      imageUrl: mediaType === "image" ? imageUrl.trim() || SAMPLE_IMAGES[0].url : "",
      videoUrl: mediaType === "video" ? videoUrl.trim() || SAMPLE_VIDEOS[0].url : "",
    });

    // Bài tập nâng cao B: chỉ reset form khi POST thành công.
    if (ok) {
      handleReset();
    }
  }

  const activeCoords = pickedCoords ?? attachedLocation;

  return (
    <section className="ig-create-view">
      <div className="ig-create-grid">
        <form className="ig-post-form" onSubmit={handleSubmit}>
          <div className="ig-form-header">
            <div>
              <h2>Tạo bài viết mới</h2>
              <p className="ig-form-subtitle">
                Đăng ảnh kèm vị trí trên bản đồ & gửi qua REST API
              </p>
            </div>
            <button
              type="button"
              className="ig-icon-close"
              onClick={onClose}
              aria-label="Đóng form"
            >
              ✕
            </button>
          </div>

          <div className="ig-posting-as">
            <span className="ig-ring">
              <Avatar name={currentUser.name} src={currentUser.avatar} className="ig-avatar-sm" />
            </span>
            <div>
              <strong>{currentUser.name}</strong>
              <span>Đang đăng bằng tài khoản hiện tại</span>
            </div>
          </div>

          {sending && (
            <p className="ig-form-status" role="status">
              Đang gửi bài viết...
            </p>
          )}
          {(error || sendError) && (
            <p className="ig-form-error" role="alert">
              {error || sendError}
            </p>
          )}

          <div className="ig-media-tabs" role="tablist" aria-label="Loại nội dung">
            <button
              type="button"
              className={`ig-media-tab ${mediaType === "image" ? "active" : ""}`}
              onClick={() => setMediaType("image")}
            >
              🖼 Ảnh
            </button>
            <button
              type="button"
              className={`ig-media-tab ${mediaType === "video" ? "active" : ""}`}
              onClick={() => setMediaType("video")}
            >
              🎬 Video
            </button>
            <button
              type="button"
              className={`ig-media-tab ${mediaType === "text" ? "active" : ""}`}
              onClick={() => setMediaType("text")}
            >
              ✍ Thẻ chữ
            </button>
          </div>

          <label className="ig-field">
            <span>Nội dung bài viết ({content.length}/200)</span>
            <textarea
              rows={3}
              placeholder="Hôm nay bạn đang ở đâu? Thêm #hashtag..."
              value={content}
              maxLength={200}
              onChange={(e) => {
                setContent(e.target.value);
                if (error) setError("");
              }}
            />
          </label>

          <div className="ig-form-row-2">
            <label className="ig-field">
              <span>Chủ đề</span>
              <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option value="Học tập">Học tập</option>
                <option value="Công nghệ">Công nghệ</option>
                <option value="Chia sẻ">Chia sẻ</option>
              </select>
            </label>

            <label className="ig-field">
              <span>Tên địa điểm</span>
              <input
                type="text"
                placeholder="Ví dụ: Phố cổ Hội An"
                value={locationName}
                maxLength={50}
                onChange={(e) => setLocationName(e.target.value)}
              />
            </label>
          </div>

          {/* Location Picker (Quick spots + inline Mapbox) */}
          <div className="ig-field">
            <span>Gắn vị trí lên bản đồ</span>
            <div className="ig-preset-chips">
              {VIETNAM_SPOTS.map((spot) => {
                const isSelected =
                  activeCoords &&
                  Math.abs(activeCoords.lat - spot.lat) < 0.001 &&
                  Math.abs(activeCoords.lng - spot.lng) < 0.001;
                return (
                  <button
                    key={spot.label}
                    type="button"
                    className={`ig-preset-chip ${isSelected ? "active" : ""}`}
                    onClick={() => {
                      setPickedCoords({ lng: spot.lng, lat: spot.lat, name: spot.label });
                      setLocationName(spot.label);
                    }}
                  >
                    📍 {spot.label}
                  </button>
                );
              })}
              <button
                type="button"
                className={`ig-preset-chip ${showInlineMap ? "active" : ""}`}
                onClick={() => setShowInlineMap((v) => !v)}
              >
                {showInlineMap ? "Ẩn bản đồ chọn" : "🗺 Chọn trên bản đồ"}
              </button>
            </div>

            {activeCoords && (
              <div className="ig-attached-location">
                <span>
                  📍 {locationName.trim() || activeCoords.name || "Tọa độ đã chọn"}:{" "}
                  {Number(activeCoords.lat).toFixed(4)}, {Number(activeCoords.lng).toFixed(4)}
                </span>
                <button
                  type="button"
                  className="ig-link-btn-muted"
                  onClick={() => {
                    setPickedCoords(null);
                    onClearAttachedLocation?.();
                  }}
                >
                  Bỏ vị trí
                </button>
              </div>
            )}

            {showInlineMap && (
              <div className="ig-inline-map-box">
                <MapView
                  posts={posts}
                  selectedLocation={activeCoords}
                  theme={theme}
                  onLocationChange={(loc) => {
                    setPickedCoords(loc);
                    if (loc.name && !locationName.trim()) {
                      setLocationName(loc.name.split(",")[0]);
                    }
                  }}
                />
              </div>
            )}
          </div>

          {mediaType === "image" && (
            <div className="ig-field">
              <span>Ảnh bài viết (URL hoặc tải lên từ máy)</span>
              <input
                type="url"
                placeholder="Dán link ảnh hoặc chọn từ máy"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
              <div className="ig-media-tools">
                <label className="ig-file-btn">
                  📷 Chọn ảnh từ máy
                  <input type="file" accept="image/*" onChange={handleFileChange} hidden />
                </label>
                <div className="ig-preset-chips">
                  {SAMPLE_IMAGES.map((sample) => (
                    <button
                      key={sample.label}
                      type="button"
                      className={`ig-preset-chip ${imageUrl === sample.url ? "active" : ""}`}
                      onClick={() => setImageUrl(sample.url)}
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {mediaType === "video" && (
            <div className="ig-field">
              <span>Video (.mp4 / .webm)</span>
              <input
                type="url"
                placeholder="Dán link video hoặc chọn từ máy"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
              />
              <div className="ig-media-tools">
                <label className="ig-file-btn">
                  🎥 Chọn video từ máy
                  <input type="file" accept="video/*" onChange={handleFileChange} hidden />
                </label>
                <div className="ig-preset-chips">
                  {SAMPLE_VIDEOS.map((sample) => (
                    <button
                      key={sample.label}
                      type="button"
                      className={`ig-preset-chip ${videoUrl === sample.url ? "active" : ""}`}
                      onClick={() => setVideoUrl(sample.url)}
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="ig-form-actions">
            <button type="submit" className="ig-btn-primary" disabled={sending}>
              {sending ? "Đang gửi..." : "Đăng bài"}
            </button>
            <button
              type="button"
              className="ig-btn-secondary"
              onClick={handleReset}
              disabled={sending}
            >
              Xóa form
            </button>
            <button type="button" className="ig-btn-ghost" onClick={onClose}>
              Hủy
            </button>
          </div>
        </form>

        {/* Live Instagram Post Preview */}
        <div className="ig-preview-wrap" aria-label="Xem trước bài viết Instagram">
          <p className="ig-preview-label">Xem trước bài đăng</p>
          <article className="ig-card ig-preview-card">
            <div className="ig-card-header">
              <div className="ig-card-user">
                <span className="ig-ring">
                  <Avatar name={currentUser.name} src={currentUser.avatar} className="ig-avatar-sm" />
                </span>
                <div>
                  <strong>{currentUser.name}</strong>
                  <span className="ig-card-sub">
                    {activeCoords
                      ? `📍 ${locationName.trim() || activeCoords.name || "Có vị trí đính kèm"} (${Number(activeCoords.lat).toFixed(4)}, ${Number(activeCoords.lng).toFixed(4)})`
                      : locationName.trim() || currentUser.subtitle}
                  </span>
                </div>
              </div>
              <span className="ig-badge">{topic}</span>
            </div>

            <div className="ig-media-box">
              {mediaType === "image" && imageUrl ? (
                <img src={imageUrl} alt="Xem trước" className="ig-media-el" />
              ) : mediaType === "video" && videoUrl ? (
                <video
                  key={videoUrl}
                  src={videoUrl}
                  className="ig-media-el"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ) : (
                <div className="ig-quote-canvas">
                  <span className="ig-quote-tag">#{topic}</span>
                  <p>{content.trim() || "Nội dung bài viết của bạn sẽ hiển thị tại đây..."}</p>
                </div>
              )}
            </div>

            <div className="ig-card-body">
              <div className="ig-caption">
                <strong>{currentUser.name}</strong>{" "}
                <span>{content.trim() || "Viết chú thích cho bài viết..."}</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default PostForm;
