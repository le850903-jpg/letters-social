import { useState } from "react";

function Footer() {
  const [feedback, setFeedback] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const cleaned = feedback.trim();
    if (!cleaned) {
      setError("Vui lòng nhập nội dung góp ý.");
      setStatus("");
      return;
    }
    setError("");
    setStatus(`Cảm ơn bạn đã góp ý: "${cleaned}"`);
    setFeedback("");
  }

  return (
    <footer className="ig-footer-feedback">
      <form className="ig-feedback-form" onSubmit={handleSubmit}>
        <label htmlFor="feedback-input">Góp ý cho Letters Social Mini:</label>
        <div className="ig-feedback-row">
          <input
            id="feedback-input"
            type="text"
            placeholder="Nhập góp ý của bạn..."
            value={feedback}
            maxLength={120}
            onChange={(e) => {
              setFeedback(e.target.value);
              if (error) setError("");
            }}
          />
          <button type="submit" className="ig-btn-primary ig-btn-sm">
            Gửi góp ý
          </button>
        </div>
        {error && <p className="ig-feedback-error" role="alert">{error}</p>}
        {status && <p className="ig-feedback-ok" role="status">{status}</p>}
      </form>
      <p className="ig-footer-copy">© 2026 | Letters Social Mini 4.0 · React REST API</p>
    </footer>
  );
}

export default Footer;
