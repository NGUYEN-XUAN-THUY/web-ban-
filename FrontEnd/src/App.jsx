
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import Footer from "./components/Footer";

import "./styles/global.css";
import "./styles/customer.css";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/books"
          element={<h1>Danh sách sách</h1>}
        />

        <Route
          path="/books/:id"
          element={<h1>Chi tiết sách</h1>}
        />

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
      </Routes>

      <Footer />
      
    </BrowserRouter>
  );
}

export default App;
