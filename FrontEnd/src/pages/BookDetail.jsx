
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ShoppingCart,
  Star,
  Truck,
  ShieldCheck,
  Minus,
  Plus
} from "lucide-react";

import books from "../data/books";
import BookCard from "../components/BookCard";
import "../styles/books.css";

function BookDetail() {
  const { id } = useParams();

  const book = books.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);

  if (!book) {
    return (
      <div className="container empty-books">
        <h2>Không tìm thấy sách</h2>
        <Link to="/books">Quay lại danh sách sách</Link>
      </div>
    );
  }

  const relatedBooks = books.filter(
    (item) =>
      item.category === book.category &&
      item.id !== book.id
  );

  function addToCart() {
    alert(
      `Đã thêm ${quantity} cuốn "${book.name}" vào giỏ hàng!`
    );
  }

  function buyNow() {
    addToCart();
    // Chuyển sang giỏ hàng khi hoàn thiện chức năng giỏ hàng.
  }

  return (
    <main className="container detail-page">

      {/* BREADCRUMB */}
      <div className="breadcrumb">
        <Link to="/">Trang chủ</Link>
        <span>/</span>
        <Link to="/books">Sách</Link>
        <span>/</span>
        <span>{book.name}</span>
      </div>

      {/* THÔNG TIN SÁCH */}
      <section className="detail-container">

        <div className="detail-image">

          <div
            className="detail-book-cover"
            style={{
              backgroundColor: book.color
            }}
          >
            <h2>{book.name}</h2>
            <p>{book.author}</p>
          </div>

        </div>

        <div className="detail-information">

          <span className="book-category">
            {book.category}
          </span>

          <h1>{book.name}</h1>

          <p className="detail-author">
            Tác giả: <strong>{book.author}</strong>
          </p>

          <div className="detail-rating">
            <Star
              size={18}
              fill="#e6aa34"
              color="#e6aa34"
            />

            <strong>{book.rating}</strong>

            <span>
              {book.reviews} đánh giá
            </span>

            <span>
              Đã bán {book.sold.toLocaleString("vi-VN")}
            </span>
          </div>

          <div className="detail-price">
            <strong>
              {book.price.toLocaleString("vi-VN")}đ
            </strong>

            {book.oldPrice && (
              <del>
                {book.oldPrice.toLocaleString("vi-VN")}đ
              </del>
            )}

            {book.oldPrice && (
              <span className="discount">
                Giảm {Math.round(
                  (1 - book.price / book.oldPrice) * 100
                )}%
              </span>
            )}
          </div>

          <p className="stock-status">
            {book.stock > 0
              ? `Còn hàng (${book.stock} cuốn)`
              : "Hết hàng"}
          </p>

          {/* SỐ LƯỢNG */}
          <div className="quantity-section">

            <span>Số lượng</span>

            <div className="quantity-control">

              <button
                disabled={quantity <= 1}
                onClick={() =>
                  setQuantity(quantity - 1)
                }
              >
                <Minus size={16} />
              </button>

              <span>{quantity}</span>

              <button
                disabled={quantity >= book.stock}
                onClick={() =>
                  setQuantity(quantity + 1)
                }
              >
                <Plus size={16} />
              </button>

            </div>

          </div>

          {/* BUTTON */}
          <div className="detail-actions">

            <button
              className="add-cart-button"
              disabled={book.stock === 0}
              onClick={addToCart}
            >
              <ShoppingCart size={19} />
              Thêm vào giỏ hàng
            </button>

            <button
              className="buy-now-button"
              disabled={book.stock === 0}
              onClick={buyNow}
            >
              Mua ngay
            </button>

          </div>

          {/* CAM KẾT */}
          <div className="detail-benefits">

            <div>
              <Truck size={22} />
              <span>Giao hàng toàn quốc</span>
            </div>

            <div>
              <ShoppingCart size={22} />
              <span>Thanh toán linh hoạt</span>
            </div>

            <div>
              <ShieldCheck size={22} />
              <span>Đổi trả dễ dàng</span>
            </div>

          </div>

        </div>

      </section>

      {/* GIỚI THIỆU */}
      <section className="book-description">

        <div>
          <h2>Giới thiệu sách</h2>
          <p>{book.description}</p>
        </div>

        <div>
          <h2>Thông tin chi tiết</h2>

          <table>
            <tbody>
              <tr>
                <td>Tác giả</td>
                <td>{book.author}</td>
              </tr>

              <tr>
                <td>Thể loại</td>
                <td>{book.category}</td>
              </tr>

              <tr>
                <td>Nhà xuất bản</td>
                <td>{book.publisher}</td>
              </tr>

              <tr>
                <td>Số trang</td>
                <td>{book.pages}</td>
              </tr>

              <tr>
                <td>Tình trạng</td>
                <td>
                  {book.stock > 0 ? "Còn hàng" : "Hết hàng"}
                </td>
              </tr>
            </tbody>
          </table>

        </div>

      </section>

      {/* ĐÁNH GIÁ */}
      <section className="review-section">

        <h2>Đánh giá của độc giả</h2>

        <div className="review-summary">
          <strong>{book.rating}/5</strong>
          <span>★★★★★</span>
          <p>{book.reviews} đánh giá</p>
        </div>

        <div className="review-card">
          <div className="review-heading">
            <strong>Minh Anh</strong>
            <span>★★★★★</span>
          </div>

          <p>
            Sách rất hay, nội dung ý nghĩa.
            Chất lượng giấy tốt và đóng gói cẩn thận.
          </p>

          <small>12/12/2026</small>
        </div>

        <div className="review-card">
          <div className="review-heading">
            <strong>Quốc Bảo</strong>
            <span>★★★★★</span>
          </div>

          <p>
            Nội dung dễ hiểu, rất đáng để đọc.
          </p>

          <small>10/12/2026</small>
        </div>

      </section>

      {/* SÁCH LIÊN QUAN */}
      {relatedBooks.length > 0 && (
        <section className="related-books">

          <h2>Có thể bạn cũng thích</h2>

          <div className="book-grid">
            {relatedBooks.map((item) => (
              <BookCard
                key={item.id}
                book={item}
              />
            ))}
          </div>

        </section>
      )}

    </main>
  );
}

export default BookDetail;
