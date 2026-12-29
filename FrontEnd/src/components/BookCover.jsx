function BookCover({ book, className, children, loading = "lazy" }) {
  return (
    <div className={className} style={{ backgroundColor: book.color }}>
      <img
        src={book.cover}
        alt={`Bìa sách ${book.name}`}
        loading={loading}
        onError={(event) => { event.currentTarget.style.display = "none"; }}
      />
      {children}
    </div>
  );
}

export default BookCover;
