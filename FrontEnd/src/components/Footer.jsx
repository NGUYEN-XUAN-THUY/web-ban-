
import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-content">

          {/* Thông tin cửa hàng */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              Nhà Sách Lá
            </Link>

            <p>
              Sách chọn lọc, giao toàn quốc,
              thanh toán linh hoạt.
            </p>

            <div className="footer-social">
              <a href="#facebook" aria-label="Facebook">
                <Mail size={20} />
              </a>

              <a href="#instagram" aria-label="Instagram">
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Mua sắm */}
          <div className="footer-column">
            <h3>Mua sắm</h3>

            <Link to="/books">Tất cả sách</Link>
            <Link to="/promotions">Khuyến mãi</Link>
            <Link to="/cart">Giỏ hàng</Link>
          </div>

          {/* Hỗ trợ */}
          <div className="footer-column">
            <h3>Hỗ trợ</h3>

            <Link to="/orders">Tra cứu đơn hàng</Link>
            <Link to="/return-policy">Chính sách đổi trả</Link>
            <Link to="/contact">Liên hệ</Link>
          </div>

          {/* Thanh toán */}
          <div className="footer-column">
            <h3>Thanh toán</h3>

            <p>MoMo · ZaloPay</p>
            <p>Chuyển khoản QR · COD</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © 2026 Nhà Sách Lá. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
