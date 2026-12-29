import { Link } from "react-router-dom";
import books from "../data/books";
import BookCard from "../components/BookCard";
import BookCover from "../components/BookCover";
import ServiceFeatures from "../components/ServiceFeatures";
function Home() {
  const taggedBestsellers = books.filter((book) => book.bestseller);
  const bestsellers = (taggedBestsellers.length ? taggedBestsellers : books).slice(0, 10);
  const newBooks = [...books].reverse().slice(0, 10);

  const categories = [
    "Văn học",
    "Kinh tế",
    "Kỹ năng sống",
    "Thiếu nhi",
    "Công nghệ",
    "Ngoại ngữ",
    "Lịch sử",
  ];

  return (
    <main>
      {/* Banner */}
      <section className="hero">
        <div className="container hero-content">
          <div>
            <h1>Tìm cuốn sách tiếp theo của bạn</h1>

            <p>
              Văn học, kinh tế, kỹ năng, thiếu nhi... Đặt online, thanh toán qua
              MoMo, ZaloPay hoặc khi nhận hàng.
            </p>

            <Link to="/books" className="primary-button">
              Xem tất cả sách
            </Link>

            <Link to="/promotions" className="secondary-button">
              Sách khuyến mãi
            </Link>
          </div>

          <div className="hero-books">
            {books.slice(0, 3).map((book) => (
              <Link
                key={book.id}
                to={`/books/${book.id}`}
              >
                <BookCover book={book} className="hero-book" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Danh mục */}
      <section className="container categories">
        {categories.map((category) => (
          <Link to="/books" key={category} className="category-item">
            {category}
          </Link>
        ))}
      </section>

      {/* Sách bán chạy */}
      <section className="container book-section">
        <div className="section-heading">
          <h2>Sách bán chạy</h2>
          <Link to="/books">Xem tất cả</Link>
        </div>

        <div className="book-grid">
          {bestsellers.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      <ServiceFeatures />
      
      {/* Sách mới */}
      <section className="container book-section">
        <div className="section-heading">
          <h2>Sách mới lên kệ</h2>
          <Link to="/books">Xem tất cả</Link>
        </div>

        <div className="book-grid">
          {newBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
