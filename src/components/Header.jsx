function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <span className="brand-icon" aria-hidden="true">♪</span>
          <div>
            <h1>Letters Social Mini</h1>
            <p>Bảng tin lớp Ứng dụng Web</p>
          </div>
        </div>
        <div className="header-tabs" aria-hidden="true">
          <span className="tab">Đang theo dõi</span>
          <span className="tab active">Dành cho bạn</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
