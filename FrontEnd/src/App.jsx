import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";
import ScrollToTop from "./components/ScrollToTop";
import CustomerLayout from "./layouts/CustomerLayout";

import "./styles/global.css";
import "./styles/customer.css";
function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<CustomerLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/cart" element={<h1>Giỏ hàng</h1>} />
          <Route path="/promotions" element={<h1>Khuyến mãi</h1>} />
          <Route path="/authors" element={<h1>Tác giả</h1>} />
          <Route path="/login" element={<h1>Đăng nhập</h1>} />
          <Route path="*" element={<h1>404 - Không tìm thấy trang</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
