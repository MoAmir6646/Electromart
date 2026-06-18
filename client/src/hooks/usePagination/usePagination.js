import { useState } from 'react';
import { PAGE_SIZE } from '../../utils/constants';

export const usePagination = (items, pageSize = PAGE_SIZE) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(items.length / pageSize);
  const start = (currentPage - 1) * pageSize;
  const end = start + pageSize;
  const paginatedItems = items.slice(start, end);

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  return { currentPage, totalPages, paginatedItems, goToPage, pageSize };
};