import { ChevronLeft, ChevronRight } from "lucide-react";

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  return <nav className="books-pagination" aria-label="Phân trang">
    <button aria-label="Trang trước" disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}><ChevronLeft size={17} /></button>
    {pages.map((page) => <button key={page} className={currentPage === page ? "active" : ""} aria-current={currentPage === page ? "page" : undefined} onClick={() => onPageChange(page)}>{page}</button>)}
    <button aria-label="Trang sau" disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}><ChevronRight size={17} /></button>
  </nav>;
}

export default Pagination;
