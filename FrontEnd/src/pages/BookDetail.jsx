
import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import books from "../data/books";
import BookCover from "../components/BookCover";

function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const book = books.find(
    (item) => item.id === Number(id)
  );

  const [quantity, setQuantity] = useState(1);
  const [favorite, setFavorite] = useState(false);

  if (!book) {
    return (
      <div className="container">
        <h2>Không tìm thấy sách</h2>
        <Link to="/books">Quay lại danh sách sách</Link>
      </div>
    );
  }

  const addToCart = () => {
    if (!book.stock) return;

    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingBook = cart.find(
      (item) => item.id === book.id
    );

    if (existingBook) {
      existingBook.quantity += quantity;
    } else {
      cart.push({
        ...book,
        quantity
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    alert("Đã thêm sách vào giỏ hàng!");
  };

  const formatPrice = (price) =>
    price.toLocaleString("vi-VN") + "đ";

  const relatedBooks = books
    .filter((item) => item.id !== book.id)
    .slice(0, 5);

  const isMainBook = book.id === 1;

  return (
    <main className="detail-page">

      <div className="container">

        {/* BREADCRUMB */}
        <div className="detail-breadcrumb">
          <Link to="/">Trang chủ</Link>
          {" / "}
          <Link to="/books">Sách</Link>
          {" / "}
          <span>{book.category}</span>
          {" / "}
          <span>{book.name}</span>
        </div>

        {/* PRODUCT INFORMATION */}
        <section className="product-detail">

          {/* BOOK COVER */}
          <BookCover book={book} className="detail-cover" loading="eager" />

          {/* BOOK INFORMATION */}
          <div className="detail-information">

            <div className="detail-badges">
              <span>{book.category}</span>

              {book.oldPrice && (
                <span className="discount-badge">
                  Giảm{" "}
                  {Math.round(
                    (1 - book.price / book.oldPrice) * 100
                  )}%
                </span>
              )}
            </div>

            <h1>{book.name}</h1>

            <p className="detail-author">
              Tác giả: <strong>{book.author}</strong>
            </p>

            <div className="detail-rating">
              <span>★★★★★</span>
              <strong>4,8</strong>
              <small>· 126 đánh giá · Đã bán 1.240</small>
            </div>

            <div className="detail-price">
              <strong>{formatPrice(book.price)}</strong>

              {book.oldPrice && (
                <del>{formatPrice(book.oldPrice)}</del>
              )}
            </div>

            <p className="stock-status">
              {book.stock
                ? "Còn hàng · Giao trong 2–4 ngày"
                : "Hết hàng"}
            </p>

            <div className="quantity-row">
              <span>Số lượng</span>

              <div className="quantity-control">
                <button
                  onClick={() =>
                    setQuantity(Math.max(1, quantity - 1))
                  }
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="detail-actions">

              <button
                className="add-cart-button"
                onClick={addToCart}
                disabled={!book.stock}
              >
                Thêm vào giỏ hàng
              </button>

              <button
                className="buy-now-button"
                disabled={!book.stock}
                onClick={() => {
                  addToCart();
                  navigate("/cart");
                }}
              >
                Mua ngay
              </button>

              <button
                className={`favorite-button ${
                  favorite ? "selected" : ""
                }`}
                onClick={() => setFavorite(!favorite)}
                aria-label="Yêu thích"
              >
                <Heart size={18} fill={favorite ? "currentColor" : "none"} />
              </button>

            </div>

            {/* PAYMENT INFORMATION */}
            <div className="detail-benefits">

              <div>
                <strong>Thanh toán linh hoạt</strong>
                <p>MoMo, ZaloPay, QR hoặc COD</p>
              </div>

              <div>
                <strong>Đổi trả dễ dàng</strong>
                <p>Theo chính sách của cửa hàng</p>
              </div>

            </div>

          </div>

        </section>

        {/* DESCRIPTION AND SPECIFICATIONS */}
        <section className="detail-description">

          <div className="book-introduction">

            <h2>Giới thiệu sách</h2>

            {isMainBook ? (
              <>
                <p>
                  Santiago, một chàng chăn cừu trẻ người
                  Andalusia, hai lần mơ thấy một kho báu
                  ở chân Kim tự tháp. Anh bán đàn cừu,
                  vượt biển sang châu Phi và bắt đầu
                  hành trình đi tìm điều mà số phận đã
                  gọi tên mình.
                </p>

                <p>
                  Cuốn tiểu thuyết ngắn, dễ đọc, hợp với
                  những ai đang đứng trước một ngã rẽ
                  và cần một lý do để bước tiếp.
                </p>
              </>
            ) : (
              <p>
                {book.name} là một tác phẩm của
                {` ${book.author}`}, thuộc thể loại
                {` ${book.category}`}.
              </p>
            )}

          </div>

          <div className="book-specifications">

            <h2>Thông tin chi tiết</h2>

            <div>
              <span>Tác giả</span>
              <strong>{book.author}</strong>
            </div>

            <div>
              <span>Thể loại</span>
              <strong>
                {isMainBook ? "Văn học nước ngoài" : book.category}
              </strong>
            </div>

            <div>
              <span>Hình thức</span>
              <strong>Bìa mềm</strong>
            </div>

            <div>
              <span>Ngôn ngữ</span>
              <strong>Tiếng Việt</strong>
            </div>

            <div>
              <span>Số trang</span>
              <strong>{isMainBook ? "228" : "Chưa cập nhật"}</strong>
            </div>

            <div>
              <span>Mã sách</span>
              <strong>
                SKU-{String(book.id).padStart(4, "0")}
              </strong>
            </div>

          </div>

        </section>

        {/* CUSTOMER REVIEWS */}
        <section className="detail-reviews">

          <div className="review-heading">
            <h2>Đánh giá của độc giả</h2>

            <button
              onClick={() =>
                alert("Vui lòng đăng nhập để viết đánh giá")
              }
            >
              Viết đánh giá
            </button>
          </div>

          <div className="review-grid">

            <div className="review-card">
              <div className="review-top">
                <strong>Minh Anh</strong>
                <span>★★★★★</span>
              </div>

              <p>
                Đọc một mạch trong buổi tối.
                Câu chữ nhẹ nhưng đọng lại rất lâu.
              </p>

              <small>12/11/2026</small>
            </div>

            <div className="review-card">
              <div className="review-top">
                <strong>Quốc Bảo</strong>
                <span>★★★★★</span>
              </div>

              <p>
                Sách đóng gói cẩn thận, giấy đẹp,
                bìa không bị cong góc.
              </p>

              <small>03/11/2026</small>
            </div>

            <div className="review-card">
              <div className="review-top">
                <strong>Thu Hà</strong>
                <span>★★★★☆</span>
              </div>

              <p>
                Nội dung hay, hợp để tặng bạn bè.
                Mong có thêm bản bìa cứng.
              </p>

              <small>28/10/2026</small>
            </div>

          </div>

        </section>

        {/* RELATED BOOKS */}
        <section className="related-books">

          <div className="related-heading">
            <h2>Có thể bạn cũng thích</h2>
            <Link to="/books">Xem tất cả</Link>
          </div>

          <div className="related-grid">

            {relatedBooks.map((item) => (
              <Link
                to={`/books/${item.id}`}
                key={item.id}
                className="related-card"
              >
                <BookCover book={item} className="related-cover" />

                <h3>{item.name}</h3>
                <p>{item.author}</p>
                <strong className="related-price">
                  {formatPrice(item.price)}
                </strong>
              </Link>
            ))}

          </div>

        </section>

      </div>

    </main>
  );
}

export default BookDetail;
