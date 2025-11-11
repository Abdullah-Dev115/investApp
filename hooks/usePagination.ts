// created by AI
import { useCallback, useEffect, useState } from 'react';

export const usePagination = (items: any[], itemsPerPage: number = 10) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = items.slice(startIndex, endIndex);

  const goToPage = useCallback(
    (page: number) => {
      if (page >= 1 && page <= Math.ceil(items.length / itemsPerPage)) {
        setCurrentPage(page);
      }
    },
    [items.length, itemsPerPage],
  );

  useEffect(() => {
    if (items.length === 0) {
      setCurrentPage(1);
    } else if (currentPage > Math.ceil(items.length / itemsPerPage)) {
      setCurrentPage(Math.ceil(items.length / itemsPerPage));
    }
  }, [items.length, itemsPerPage, currentPage]);

  return {
    currentPage,
    totalPages,
    currentItems,
    goToPage,
    totalItems: items.length,
    itemsPerPage,
  };
};
