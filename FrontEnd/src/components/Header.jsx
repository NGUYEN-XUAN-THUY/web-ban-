import { Link } from "react-router-dom";
import { Search, ShoppingCart, User } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          Nhà Sách Lá
        </Link>

        <nav className="nav-menu">
          <Link to="/">Trang Chủ</Link>
          <Link to="/books">Sách</Link>
          <Link to="/promotions">Khuyến Mãi</Link>
          <Link to="/authors">Tác Giả</Link>
        </nav>

        <div className="header-search">
          <input
            type="text"
            placeholder="Tìm kiếm sách,..."
          />
          <Search size={20} />
        </div>

        <div className="header-actions">
          <Link to="/cart">
            <ShoppingCart size={22} />
          </Link>

          <Link to="/login">
            <User size={22} />
          </Link>

          <Link to="/login" className="login-button">
            Đăng nhập
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;