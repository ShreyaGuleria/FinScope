import './Pagination.css';

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = totalPages <= 7
    ? Array.from({ length: totalPages }, (_, index) => index + 1)
    : [1, ...Array.from({ length: 3 }, (_, index) => (
      Math.min(Math.max(currentPage - 1, 2), totalPages - 3) + index
    )), totalPages];

  return (
    <nav className="pagination" aria-label="Pagination">
      <button type="button" className="pagination__btn" disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)} aria-label="Previous page">
        ‹
      </button>
      {pages.map((page, index) => (
        <span className="pagination__item" key={page}>
          {index > 0 && page - pages[index - 1] > 1 && <span aria-hidden="true">…</span>}
          <button type="button" className="pagination__btn" aria-label={`Page ${page}`}
            aria-current={page === currentPage ? 'page' : undefined} onClick={() => onPageChange(page)}>
            {page}
          </button>
        </span>
      ))}
      <button type="button" className="pagination__btn" disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)} aria-label="Next page">
        ›
      </button>
    </nav>
  );
}
