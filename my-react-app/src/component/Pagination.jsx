import React from 'react';
import './Pagination.css';

const Pagination = ({ totalPages, currentPage, onPageChange }) => {
    if (totalPages <= 1) { return null; }

    // 👇 THIS IS THE MISSING LOGIC
    const getPageNumbers = () => {
        const pageNumbers = [];
        const maxPagesToShow = 3; // How many page numbers to show at once
        const halfPages = Math.floor(maxPagesToShow / 2);

        if (totalPages <= maxPagesToShow) {
            // If total pages are 5 or less, show all of them
            for (let i = 1; i <= totalPages; i++) {
                pageNumbers.push(i);
            }
        } else {
            let startPage, endPage;
            if (currentPage <= halfPages + 1) {
                // If on the first few pages
                startPage = 1;
                endPage = maxPagesToShow;
            } else if (currentPage + halfPages >= totalPages) {
                // If on the last few pages
                startPage = totalPages - maxPagesToShow + 1;
                endPage = totalPages;
            } else {
                // If in the middle
                startPage = currentPage - halfPages;
                endPage = currentPage + halfPages;
            }

            if (startPage > 1) {
                pageNumbers.push(1);
                if (startPage > 2) {
                    pageNumbers.push('...');
                }
            }

            for (let i = startPage; i <= endPage; i++) {
                pageNumbers.push(i);
            }

            if (endPage < totalPages) {
                if (endPage < totalPages - 1) {
                    pageNumbers.push('...');
                }
                pageNumbers.push(totalPages);
            }
        }
        return pageNumbers;
    };

    const pageNumbers = getPageNumbers();

    return (
        <div className="pagination-container">
            <button 
                onClick={() => onPageChange(currentPage - 1)} 
                disabled={currentPage === 1} 
                className="pagination-button"
            >
                {"<"}
            </button>
            
            {pageNumbers.map((number, index) => 
                typeof number === 'number' ? (
                    <button 
                        key={index} 
                        onClick={() => onPageChange(number)} 
                        className={`pagination-button ${currentPage === number ? 'active' : ''}`}
                    >
                        {number}
                    </button>
                ) : (
                    <span key={index} className="pagination-ellipsis">{number}</span>
                )
            )}
            
            <button 
                onClick={() => onPageChange(currentPage + 1)} 
                disabled={currentPage === totalPages} 
                className="pagination-button"
            >
                {">"}
            </button>
        </div>
    );
};

export default Pagination;