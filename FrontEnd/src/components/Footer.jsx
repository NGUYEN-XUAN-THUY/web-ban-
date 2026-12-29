import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">Nhà Sách Lá</Link>
            <p>Sách chọn lọc, giao toàn quốc.</p>
          </div>

          <nav className="footer-column" aria-label="Mua sắm">
            <h2>Mua sắm</h2>
            <Link to="/books">Tất cả sách</Link>
            <Link to="/promotions">Khuyến mãi</Link>
          </nav>

          <nav className="footer-column" aria-label="Hỗ trợ">
            <h2>Hỗ trợ</h2>
            <Link to="/orders">Tra cứu đơn</Link>
            <Link to="/return-policy">Đổi trả</Link>
          </nav>

          <div className="footer-column">
            <h2>Thanh toán</h2>
            <p>MoMo · ZaloPay</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Nhà Sách Lá. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
