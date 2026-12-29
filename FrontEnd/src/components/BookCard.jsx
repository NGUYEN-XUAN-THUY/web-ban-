import { Link } from "react-router-dom";
import BookCover from "./BookCover";

function BookCard({ book }) {
  const addToCart = () => {
    if (!book.stock) return;
    let cart = [];
    try {
      cart = JSON.parse(localStorage.getItem("cart") || "[]");
      if (!Array.isArray(cart)) cart = [];
    } catch {
      cart = [];
    }
    const currentBook = cart.find((item) => item.id === book.id);
    if (currentBook) currentBook.quantity += 1;
    else cart.push({ ...book, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  return (
    <article className="book-card">
      <Link to={`/books/${book.id}`} aria-label={`Xem ${book.name}`}>
        <BookCover book={book} className="book-cover" />
      </Link>
      <div className="book-info">
        <h3><Link to={`/books/${book.id}`}>{book.name}</Link></h3>
        <p>{book.author}</p>
        <div className="book-price">
          <strong>{book.price.toLocaleString("vi-VN")}đ</strong>
          {book.oldPrice && <del>{book.oldPrice.toLocaleString("vi-VN")}đ</del>}
        </div>
        <button className="book-card-add" onClick={addToCart} disabled={!book.stock}>
          {book.stock ? "Thêm vào giỏ" : "Hết hàng"}
        </button>
      </div>
    </article>
  );
}

export default BookCard;
