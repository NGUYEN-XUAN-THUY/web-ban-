import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { Search, ShoppingCart, User } from "lucide-react";

function getCartCount() {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]")
      .reduce((total, item) => total + Number(item.quantity || 0), 0);
  } catch {
    return 0;
  }
}

function Header() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [cartCount, setCartCount] = useState(getCartCount);

  useEffect(() => {
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  useEffect(() => {
    const updateCartCount = () => setCartCount(getCartCount());
    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("storage", updateCartCount);
    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  const submitSearch = (event) => {
    event.preventDefault();
    const term = query.trim();
    navigate(term ? `/books?q=${encodeURIComponent(term)}` : "/books");
  };

  const navClass = ({ isActive }) => isActive ? "nav-link active" : "nav-link";

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo" aria-label="Nhà Sách Lá, trang chủ">Nhà Sách Lá</Link>

        <nav className="nav-menu" aria-label="Điều hướng chính">
          <NavLink to="/" end className={navClass}>Trang chủ</NavLink>
          <NavLink to="/books" className={navClass}>Sách</NavLink>
          <NavLink to="/promotions" className={navClass}>Khuyến mãi</NavLink>
          <NavLink to="/authors" className={navClass}>Tác giả</NavLink>
        </nav>

        <form className="header-search" role="search" onSubmit={submitSearch}>
          <input
            aria-label="Tìm sách, tác giả"
            type="search"
            placeholder="Tìm sách, tác giả…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <button type="submit" aria-label="Tìm kiếm"><Search size={19} /></button>
        </form>

        <div className="header-actions">
          <Link to="/cart" className="header-icon-link" aria-label={`Giỏ hàng${cartCount ? `, ${cartCount} sản phẩm` : ""}`}>
            <ShoppingCart size={21} />
            {cartCount > 0 && <span className="cart-count">{cartCount > 99 ? "99+" : cartCount}</span>}
          </Link>
          <Link to="/login" className="header-icon-link" aria-label="Tài khoản"><User size={21} /></Link>
          <Link to="/login" className="login-button">Đăng nhập</Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
