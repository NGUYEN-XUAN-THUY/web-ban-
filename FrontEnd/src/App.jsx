
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";

import "./styles/global.css";
import "./styles/customer.css";
import "./styles/books.css";

function App() {
  return (
    <BrowserRouter>

      <Header />

      <Routes>

        {/* Trang chủ */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Danh sách sách */}
        <Route
          path="/books"
          element={<Books />}
        />

        {/* Chi tiết sách */}
        <Route
          path="/books/:id"
          element={<BookDetail />}
        />

        {/* Các trang sẽ xây dựng ở giai đoạn sau */}
        <Route
          path="/cart"
          element={<h1>Giỏ hàng</h1>}
        />

        <Route
          path="/promotions"
          element={<h1>Khuyến mãi</h1>}
        />

        <Route
          path="/authors"
          element={<h1>Tác giả</h1>}
        />

        <Route
          path="/login"
          element={<h1>Đăng nhập</h1>}
        />

        <Route
          path="*"
          element={<h1>404 - Không tìm thấy trang</h1>}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
