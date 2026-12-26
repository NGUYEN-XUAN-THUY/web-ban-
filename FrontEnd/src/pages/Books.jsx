
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";

import books from "../data/books";
import BookCard from "../components/BookCard";
import "../styles/books.css";

function Books() {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("Tất cả");
  const [price, setPrice] = useState("Tất cả");
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);

  const categories = [
    "Văn học",
    "Kinh tế",
    "Kỹ năng sống",
    "Thiếu nhi",
    "Công nghệ",
    "Ngoại ngữ",
    "Lịch sử"
  ];

  // Lọc và sắp xếp sách
  const filteredBooks = useMemo(() => {
    let result = books.filter((book) => {
      const search = keyword.toLowerCase();

      const matchKeyword =
        book.name.toLowerCase().includes(search) ||
        book.author.toLowerCase().includes(search);

      const matchCategory =
        category === "Tất cả" ||
        book.category === category;

      let matchPrice = true;

      if (price === "under100") {
        matchPrice = book.price < 100000;
      } else if (price === "100to200") {
        matchPrice =
          book.price >= 100000 &&
          book.price <= 200000;
      } else if (price === "over200") {
        matchPrice = book.price > 200000;
      }

      const matchStock = !inStock || book.stock > 0;

      return (
        matchKeyword &&
        matchCategory &&
        matchPrice &&
        matchStock
      );
    });

    if (sort === "priceAsc") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "priceDesc") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "bestseller") {
      result.sort((a, b) => b.sold - a.sold);
    }

    return result;
  }, [keyword, category, price, inStock, sort]);

  // Phân trang
  const itemsPerPage = 8;
  const totalPages = Math.ceil(
    filteredBooks.length / itemsPerPage
  );

  const currentBooks = filteredBooks.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  function resetFilters() {
    setKeyword("");
    setCategory("Tất cả");
    setPrice("Tất cả");
    setInStock(false);
    setSort("default");
    setPage(1);
  }

  return (
    <main className="container books-page">

      <div className="breadcrumb">
        <Link to="/">Trang chủ</Link>
        <span>/</span>
        <span>Sách</span>
      </div>

      <div className="books-title">
        <div>
          <h1>Tất cả sách</h1>
          <p>
            Hiển thị {filteredBooks.length} đầu sách
          </p>
        </div>
      </div>

      <div className="books-layout">

        {/* BỘ LỌC */}
        <aside className="filter-sidebar">

          <h3>
            <SlidersHorizontal size={19} />
            Bộ lọc
          </h3>

          <div className="filter-group">
            <h4>Thể loại</h4>

            <label>
              <input
                type="radio"
                name="category"
                checked={category === "Tất cả"}
                onChange={() => {
                  setCategory("Tất cả");
                  setPage(1);
                }}
              />
              Tất cả
            </label>

            {categories.map((item) => (
              <label key={item}>
                <input
                  type="radio"
                  name="category"
                  checked={category === item}
                  onChange={() => {
                    setCategory(item);
                    setPage(1);
                  }}
                />
                {item}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Mức giá</h4>

            {[
              ["Tất cả", "Tất cả"],
              ["Dưới 100.000đ", "under100"],
              ["100.000đ – 200.000đ", "100to200"],
              ["Trên 200.000đ", "over200"]
            ].map(([label, value]) => (
              <label key={value}>
                <input
                  type="radio"
                  name="price"
                  checked={price === value}
                  onChange={() => {
                    setPrice(value);
                    setPage(1);
                  }}
                />
                {label}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <label className="stock-filter">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => {
                  setInStock(e.target.checked);
                  setPage(1);
                }}
              />
              Chỉ hiện sách còn hàng
            </label>
          </div>

          <button
            className="filter-button"
            onClick={() => setPage(1)}
          >
            Áp dụng bộ lọc
          </button>

          <button
            className="reset-button"
            onClick={resetFilters}
          >
            Xóa bộ lọc
          </button>

        </aside>

        {/* DANH SÁCH SÁCH */}
        <section className="books-content">

          <div className="books-toolbar">

            <div className="search-box">
              <Search size={18} />

              <input
                type="text"
                placeholder="Tìm sách, tác giả..."
                value={keyword}
                onChange={(e) => {
                  setKeyword(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
            >
              <option value="default">Mặc định</option>
              <option value="priceAsc">
                Giá thấp đến cao
              </option>
              <option value="priceDesc">
                Giá cao đến thấp
              </option>
              <option value="bestseller">
                Bán chạy nhất
              </option>
            </select>

          </div>

          {currentBooks.length > 0 ? (
            <div className="book-grid">
              {currentBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                />
              ))}
            </div>
          ) : (
            <div className="empty-books">
              <h3>Không tìm thấy sách</h3>
              <p>Hãy thử thay đổi từ khóa hoặc bộ lọc.</p>
              <button onClick={resetFilters}>
                Xóa bộ lọc
              </button>
            </div>
          )}

          {/* PHÂN TRANG */}
          {totalPages > 1 && (
            <div className="pagination">

              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                ‹
              </button>

              {Array.from(
                { length: totalPages },
                (_, i) => i + 1
              ).map((number) => (
                <button
                  key={number}
                  className={
                    page === number ? "active" : ""
                  }
                  onClick={() => setPage(number)}
                >
                  {number}
                </button>
              ))}

              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
              >
                ›
              </button>

            </div>
          )}

        </section>

      </div>
    </main>
  );
}

export default Books;
