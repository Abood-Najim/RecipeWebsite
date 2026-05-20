import { Pagination as BSPagination } from 'react-bootstrap'
import './Pagination.css'

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null

  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= maxVisible; i++) {
          pages.push(i)
        }
      } else if (currentPage >= totalPages - 2) {
        for (let i = totalPages - maxVisible + 1; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        for (let i = currentPage - 2; i <= currentPage + 2; i++) {
          pages.push(i)
        }
      }
    }
    return pages
  }

  return (
    <div className="pagination-wrapper">
      <BSPagination className="custom-pagination">
        <BSPagination.Prev 
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="rounded-pill me-2"
        >
          ← Previous
        </BSPagination.Prev>
        
        {getPageNumbers().map(pageNum => (
          <BSPagination.Item
            key={pageNum}
            active={pageNum === currentPage}
            onClick={() => onPageChange(pageNum)}
            className="rounded-circle mx-1"
          >
            {pageNum}
          </BSPagination.Item>
        ))}
        
        <BSPagination.Next 
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="rounded-pill ms-2"
        >
          Next →
        </BSPagination.Next>
      </BSPagination>
    </div>
  )
}

export default Pagination