export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  const getPageWindow = () => {
    const windowSize = 5;
    const half = Math.floor(windowSize / 2);
    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, start + windowSize - 1);
    if (end - start + 1 < windowSize) {
      start = Math.max(1, end - windowSize + 1);
    }
    const pages = [];
    for (let p = start; p <= end; p += 1) pages.push(p);
    return { pages, start, end };
  };

  const { pages, start, end } = getPageWindow();

  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Paginación">
      <ul className="pagination">
        <li className={`page-item ${canGoPrev ? "" : "disabled"}`}>
          <button
            className="page-link"
            onClick={() => canGoPrev && onPageChange(1)}
            disabled={!canGoPrev}
          >
            «
          </button>
        </li>
        <li className={`page-item ${canGoPrev ? "" : "disabled"}`}>
          <button
            className="page-link"
            onClick={() => canGoPrev && onPageChange(currentPage - 1)}
            disabled={!canGoPrev}
          >
            Anterior
          </button>
        </li>

        {start > 1 && (
          <li className="page-item disabled">
            <span className="page-link">…</span>
          </li>
        )}

        {pages.map((p) => (
          <li key={p} className={`page-item ${p === currentPage ? "active" : ""}`}>
            <button className="page-link" onClick={() => onPageChange(p)}>
              {p}
            </button>
          </li>
        ))}

        {end < totalPages && (
          <li className="page-item disabled">
            <span className="page-link">…</span>
          </li>
        )}

        <li className={`page-item ${canGoNext ? "" : "disabled"}`}>
          <button
            className="page-link"
            onClick={() => canGoNext && onPageChange(currentPage + 1)}
            disabled={!canGoNext}
          >
            Siguiente
          </button>
        </li>
        <li className={`page-item ${canGoNext ? "" : "disabled"}`}>
          <button
            className="page-link"
            onClick={() => canGoNext && onPageChange(totalPages)}
            disabled={!canGoNext}
          >
            »
          </button>
        </li>
      </ul>
    </nav>
  );
}


