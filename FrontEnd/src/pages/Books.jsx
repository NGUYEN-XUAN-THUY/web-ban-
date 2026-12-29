import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import books from "../data/books";
import Pagination from "../components/Pagination";
import BookCover from "../components/BookCover";

const categories = ["Văn học", "Kinh tế", "Kỹ năng sống", "Thiếu nhi", "Công nghệ", "Ngoại ngữ", "Lịch sử"];
const PAGE_SIZE = 8;

function Books() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [price, setPrice] = useState("all");
  const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => { setPage(1); }, [query]);

  const filteredBooks = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("vi");
    const result = books.filter((book) => {
      const matchesQuery = !term || [book.name, book.author, book.category].some((value) => value.toLocaleLowerCase("vi").includes(term));
      const matchesCategory = !selectedCategories.length || selectedCategories.includes(book.category);
      const matchesPrice = price === "all" || (price === "under100" && book.price < 100000) || (price === "100to200" && book.price >= 100000 && book.price <= 200000) || (price === "over200" && book.price > 200000);
      return matchesQuery && matchesCategory && matchesPrice && (!inStock || book.stock);
    });
    if (sort === "priceAsc") result.sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => (b.rating || 4.8) - (a.rating || 4.8));
    return result;
  }, [query, selectedCategories, price, inStock, sort]);

  const pageCount = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageBooks = filteredBooks.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const toggleCategory = (category) => {
    setPage(1);
    setSelectedCategories((current) => current.includes(category) ? current.filter((item) => item !== category) : [...current, category]);
  };
  const clearFilters = () => { setSelectedCategories([]); setPrice("all"); setInStock(false); setPage(1); };

  return (
    <main className="books-page">
      <div className="container">
        <nav className="books-breadcrumb" aria-label="Đường dẫn"><Link to="/">Trang chủ</Link><span>/</span><span>Sách</span></nav>
        <div className="books-heading">
          <div><p className="books-eyebrow">KHÁM PHÁ TỦ SÁCH</p><h1>{query ? `Kết quả cho “${query}”` : "Tất cả sách"}</h1><p>Hiển thị {filteredBooks.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0}–{Math.min(currentPage * PAGE_SIZE, filteredBooks.length)} trong {filteredBooks.length} đầu sách</p></div>
          <div className="books-toolbar">
            <button className="mobile-filter-toggle" onClick={() => setMobileFiltersOpen(true)}><SlidersHorizontal size={16} /> Bộ lọc</button>
            <label htmlFor="book-sort">Sắp xếp</label>
            <select id="book-sort" value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }}>
              <option value="newest">Mới nhất</option><option value="rating">Đánh giá cao</option><option value="priceAsc">Giá thấp đến cao</option><option value="priceDesc">Giá cao đến thấp</option>
            </select>
          </div>
        </div>

        <div className="books-layout">
          <aside className={`filter-sidebar ${mobileFiltersOpen ? "filter-sidebar-open" : ""}`} aria-label="Bộ lọc sách">
            <div className="filter-title"><h2>Bộ lọc</h2><button className="filter-close" aria-label="Đóng bộ lọc" onClick={() => setMobileFiltersOpen(false)}><X size={19} /></button></div>
            <div className="filter-group"><h3>Thể loại</h3>{categories.map((category) => <label className="filter-option" key={category}><input type="checkbox" checked={selectedCategories.includes(category)} onChange={() => toggleCategory(category)} />{category}</label>)}</div>
            <div className="filter-group"><h3>Mức giá</h3>{[["all", "Tất cả mức giá"], ["under100", "Dưới 100.000đ"], ["100to200", "100.000đ – 200.000đ"], ["over200", "Trên 200.000đ"]].map(([value, label]) => <label className="filter-option" key={value}><input type="radio" name="price" checked={price === value} onChange={() => { setPrice(value); setPage(1); }} />{label}</label>)}</div>
            <label className="filter-option filter-stock"><input type="checkbox" checked={inStock} onChange={(event) => { setInStock(event.target.checked); setPage(1); }} />Chỉ hiện sách còn hàng</label>
            <button className="filter-clear" onClick={clearFilters}>Xóa bộ lọc</button>
            <button className="filter-done" onClick={() => setMobileFiltersOpen(false)}>Xem {filteredBooks.length} kết quả</button>
          </aside>
          {mobileFiltersOpen && <button className="filter-backdrop" aria-label="Đóng bộ lọc" onClick={() => setMobileFiltersOpen(false)} />}

          <section className="books-result" aria-live="polite">
            {query && <div className="search-result-note"><Search size={15} /> Đang tìm “{query}” <button onClick={() => { setSearchParams({}); setPage(1); }}>Xóa tìm kiếm</button></div>}
            {pageBooks.length ? <div className="books-grid">{pageBooks.map((book) => <Link to={`/books/${book.id}`} className="catalog-card" key={book.id}>
              <BookCover book={book} className="catalog-cover">{book.oldPrice && <span className="catalog-discount">-{Math.round((1 - book.price / book.oldPrice) * 100)}%</span>}{!book.stock && <span className="out-of-stock">Hết hàng</span>}</BookCover>
              <div className="catalog-rating"><span>★★★★★</span> {book.rating || "4,8"}</div><h2>{book.name}</h2><p>{book.author}</p><div className="catalog-price"><strong>{book.price.toLocaleString("vi-VN")}đ</strong>{book.oldPrice && <del>{book.oldPrice.toLocaleString("vi-VN")}đ</del>}</div>
            </Link>)}</div> : <div className="empty-books"><span className="empty-books-icon"><Search size={23} /></span><h2>Chưa tìm thấy cuốn sách phù hợp</h2><p>Thử từ khóa khác hoặc xóa bớt bộ lọc để xem thêm sách.</p><button onClick={() => { clearFilters(); setSearchParams({}); }}>Xem tất cả sách</button></div>}
            {filteredBooks.length > PAGE_SIZE && <Pagination currentPage={currentPage} totalPages={pageCount} onPageChange={setPage} />}
          </section>
        </div>
      </div>
    </main>
  );
}

export default Books;
