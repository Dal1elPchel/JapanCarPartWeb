import { useEffect, useState } from 'react';
import { ArrowUp, ChevronLeft, ChevronRight } from 'lucide-react';

import { ProductTableCard, type Product } from '@/Entities/Product/index.ts';
import { Button } from '@/Shared/UI/index.ts';
import styles from './ProductTable.module.scss';

interface ProductTableProps {
  products: Product[];
  currentPage: number;
  pageCount: number;
  isLoading: boolean;
  isError: boolean;
  onPageChange: (page: number) => void;
  onScrollToTop: () => void;
}

const ProductTable = ({
  products,
  currentPage,
  pageCount,
  isLoading,
  isError,
  onPageChange,
  onScrollToTop,
}: ProductTableProps) => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const activePage = Math.min(currentPage, Math.max(pageCount, 1));
  const firstVisiblePage = Math.max(1, Math.min(activePage - 3, pageCount - 7));
  const lastVisiblePage = Math.min(pageCount, firstVisiblePage + 7);
  const pageNumbers = Array.from(
    { length: lastVisiblePage - firstVisiblePage + 1 },
    (_, index) => firstVisiblePage + index,
  );

  useEffect(() => {
    const updateScrollButtonVisibility = () => {
      setShowScrollTop(window.scrollY > 320);
    };

    window.addEventListener('scroll', updateScrollButtonVisibility, { passive: true });
    updateScrollButtonVisibility();

    return () => window.removeEventListener('scroll', updateScrollButtonVisibility);
  }, []);

  return (
    <section className={styles.productTable} aria-label="Карточки запчастей и пагинация">
      {isLoading && (
        <p className={styles.productTableMessage} role="status">
          Загружаем товары...
        </p>
      )}

      {isError && (
        <p className={styles.productTableMessage} role="alert">
          Не удалось загрузить товары. Попробуйте обновить страницу.
        </p>
      )}

      {!isLoading && !isError && products.length === 0 && (
        <p className={styles.productTableMessage} role="status">
          Товары не найдены.
        </p>
      )}

      {!isLoading && !isError && products.length > 0 && (
        <div key={activePage} className={styles.productTableGrid}>
          {products.map((product) => (
            <ProductTableCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {pageCount > 0 && (
        <nav className={styles.productTablePagination} aria-label="Страницы каталога">
          <Button
            className={styles.productTablePageButton}
            type="button"
            aria-label="Предыдущая страница"
            disabled={activePage === 1}
            icon={<ChevronLeft aria-hidden="true" />}
            onClick={() => onPageChange(Math.max(1, activePage - 1))}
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
              onClick={() => onPageChange(page)}
            >
              {page}
            </Button>
          ))}

          <Button
            className={styles.productTablePageButton}
            type="button"
            aria-label="Следующая страница"
            disabled={activePage >= pageCount}
            icon={<ChevronRight aria-hidden="true" />}
            onClick={() => onPageChange(Math.min(pageCount, activePage + 1))}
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
        onClick={onScrollToTop}
      >
        {''}
      </Button>
    </section>
  );
};

export default ProductTable;
