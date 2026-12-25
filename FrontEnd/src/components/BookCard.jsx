
import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <div className="book-card">

      <Link to={`/books/${book.id}`}>
        <div
          className="book-cover"
          style={{ backgroundColor: book.color }}
        >
          <span>{book.name}</span>
          <small>{book.author}</small>
        </div>
      </Link>

      <div className="book-info">
        <h3>{book.name}</h3>
        <p>{book.author}</p>

        <div className="book-price">
          <strong>
            {book.price.toLocaleString("vi-VN")}đ
          </strong>

          {book.oldPrice && (
            <del>
              {book.oldPrice.toLocaleString("vi-VN")}đ
            </del>
          )}
        </div>
      </div>

    </div>
  );
}

export default BookCard;
