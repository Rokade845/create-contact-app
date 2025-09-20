import React from 'react';

const Pagination = ({ pagination, onPageChange }) => {
  const { currentPage, totalPages, hasPrev, hasNext } = pagination;

  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  return (
    <div className="pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={!hasPrev}
        className="pagination-btn"
      >
        ← Previous
      </button>

      <div className="pagination-numbers">
        {currentPage > 1 && (
          <button
            onClick={() => onPageChange(1)}
            className="pagination-number"
          >
            1
          </button>
        )}
        
        {currentPage > 3 && <span className="pagination-dots">...</span>}
        
        {getPageNumbers().map(pageNum => (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={`pagination-number ${currentPage === pageNum ? 'active' : ''}`}
          >
            {pageNum}
          </button>
        ))}
        
        {currentPage < totalPages - 2 && <span className="pagination-dots">...</span>}
        
        {currentPage < totalPages && (
          <button
            onClick={() => onPageChange(totalPages)}
            className="pagination-number"
          >
            {totalPages}
          </button>
        )}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!hasNext}
        className="pagination-btn"
      >
        Next →
      </button>
    </div>
  );
};

export default Pagination;