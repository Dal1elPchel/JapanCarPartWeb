import { useState } from 'react';

import { ProductTable } from '@/Features/ProductTable/index.ts';
import { SearchInput, Select } from '@/Shared/UI/index.ts';
import styles from './PartsCatalog.module.scss';

const PartsCatalog = () => {
  const [pageSize, setPageSize] = useState(20);

  return (
    <section className={styles.partsCatalog} aria-labelledby="parts-catalog-title">
      <div className={styles.partsCatalogToolbar}>
        <h1 id="parts-catalog-title">Каталог запчастей</h1>

        <div className={styles.partsCatalogControls}>
          <SearchInput
            className={styles.partsCatalogSearch}
            placeholder="Поиск по названию, артикулу..."
          />

          <div className={styles.partsCatalogPageSize}>
            <span>На странице:</span>
            <Select
              className={styles.partsCatalogSelect}
              aria-label="Карточек на странице"
              value={String(pageSize)}
              onChange={(event) => setPageSize(Number(event.target.value))}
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
        <ProductTable pageSize={pageSize} />
      </div>
    </section>
  );
};

export default PartsCatalog;
