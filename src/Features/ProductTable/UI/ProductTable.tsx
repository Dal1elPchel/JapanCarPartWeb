import { useEffect, useState } from 'react';
import { ArrowUp, ChevronLeft, ChevronRight } from 'lucide-react';

import { ProductTableCard } from '@/Entities/Product/index.ts';
import { productsMock } from '@/Entities/Product/mocks.ts';
import { Button } from '@/Shared/UI/index.ts';
import styles from './ProductTable.module.scss';

interface ProductTableProps {
  pageSize: number;
}

const ProductTable = ({ pageSize }: ProductTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const itemsPerPage = Math.max(1, pageSize);
  const pageCount = Math.ceil(productsMock.length / itemsPerPage);
  const activePage = Math.min(currentPage, Math.max(pageCount, 1));
  const firstProductIndex = (activePage - 1) * itemsPerPage;
  const visibleProducts = productsMock.slice(firstProductIndex, firstProductIndex + itemsPerPage);
  const firstVisiblePage = Math.max(1, Math.min(activePage - 2, pageCount - 4));
  const lastVisiblePage = Math.min(pageCount, firstVisiblePage + 4);
  const pageNumbers = Array.from(
    { length: lastVisiblePage - firstVisiblePage + 1 },
    (_, index) => firstVisiblePage + index,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [pageSize]);

  useEffect(() => {
    const updateScrollButtonVisibility = () => {
      setShowScrollTop(window.scrollY > 320);
    };

    window.addEventListener('scroll', updateScrollButtonVisibility, { passive: true });
    updateScrollButtonVisibility();

    return () => window.removeEventListener('scroll', updateScrollButtonVisibility);
  }, []);

  const scrollToTop = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';

    window.scrollTo({ top: 0, behavior });
  };

  const changePage = (page: number) => {
    setCurrentPage(page);
    scrollToTop();
  };

  return (
    <section className={styles.productTable} aria-label="Карточки запчастей и пагинация">
      <div key={activePage} className={styles.productTableGrid}>
        {visibleProducts.map((product) => (
          <ProductTableCard key={product.id} product={product} />
        ))}
      </div>

      {pageCount > 0 && (
        <nav className={styles.productTablePagination} aria-label="Страницы каталога">
          <Button
            className={styles.productTablePageButton}
            type="button"
            aria-label="Предыдущая страница"
            disabled={activePage === 1}
            icon={<ChevronLeft aria-hidden="true" />}
            onClick={() => changePage(Math.max(1, activePage - 1))}
          >
            {''}
          </Button>

          {pageNumbers.map((page) => (
            <Button
              key={page}
              className={styles.productTablePageButton}
              accent={activePage === page}
              type="button"
              aria-label={`Страница ${page}`}
              aria-current={activePage === page ? 'page' : undefined}
              onClick={() => changePage(page)}
            >
              {page}
            </Button>
          ))}

          <Button
            className={styles.productTablePageButton}
            type="button"
            aria-label="Следующая страница"
            disabled={activePage === pageCount}
            icon={<ChevronRight aria-hidden="true" />}
            onClick={() => changePage(Math.min(pageCount, activePage + 1))}
          >
            {''}
          </Button>
        </nav>
      )}

      <Button
        className={`${styles.productTableScrollTopButton} ${
          showScrollTop ? styles.productTableScrollTopButtonVisible : ''
        }`}
        accent
        type="button"
        aria-label="Прокрутить страницу вверх"
        aria-hidden={!showScrollTop}
        tabIndex={showScrollTop ? 0 : -1}
        icon={<ArrowUp aria-hidden="true" />}
        onClick={scrollToTop}
      >
        {''}
      </Button>
    </section>
  );
};

export default ProductTable;
