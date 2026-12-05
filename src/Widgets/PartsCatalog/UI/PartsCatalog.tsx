import { ProductTable } from '@/Features/ProductTable/index.ts';
import type { Product } from '@/Entities/Product/index.ts';
import { SearchInput, Select } from '@/Shared/UI/index.ts';
import styles from './PartsCatalog.module.scss';

interface PartsCatalogProps {
  products: Product[];
  currentPage: number;
  pageSize: number;
  pageCount: number;
  isLoading: boolean;
  isError: boolean;
  searchName: string;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onSearchChange: (search: string) => void;
  onScrollToTop: () => void;
}

const PartsCatalog = ({
  products,
  currentPage,
  pageSize,
  pageCount,
  isLoading,
  isError,
  searchName,
  onPageChange,
  onPageSizeChange,
  onSearchChange,
  onScrollToTop,
}: PartsCatalogProps) => {
  return (
    <section className={styles.partsCatalog} aria-labelledby="parts-catalog-title">
      <div className={styles.partsCatalogToolbar}>
        <h1 id="parts-catalog-title">Каталог запчастей</h1>

        <div className={styles.partsCatalogControls}>
          <SearchInput
            className={styles.partsCatalogSearch}
            placeholder="Поиск по названию..."
            value={searchName}
            onChange={(event) => onSearchChange(event.currentTarget.value)}
          />

          <div className={styles.partsCatalogPageSize}>
            <span>На странице:</span>
            <Select
              className={styles.partsCatalogSelect}
              aria-label="Карточек на странице"
              value={String(pageSize)}
              onChange={(event) => onPageSizeChange(Number(event.target.value))}
              options={[
                { value: '20', label: '20' },
                { value: '30', label: '30' },
                { value: '40', label: '40' },
                { value: '50', label: '50' },
              ]}
            />
          </div>
        </div>
      </div>

      <div className={styles.partsCatalogContent}>
        <ProductTable
          products={products}
          currentPage={currentPage}
          pageCount={pageCount}
          isLoading={isLoading}
          isError={isError}
          onPageChange={onPageChange}
          onScrollToTop={onScrollToTop}
        />
      </div>
    </section>
  );
};

export default PartsCatalog;
