import './PartsCatalog.scss';

import { useState } from 'react';

import { ProductTable } from '../../../Features/ProductTable/index.ts';
import { SearchInput, Select } from '../../../Shared/UI/index.ts';

const PartsCatalog = () => {
  const [pageSize, setPageSize] = useState('15');

  return (
    <section className="parts-catalog" aria-labelledby="parts-catalog-title">
      <div className="parts-catalog__toolbar">
        <h1 id="parts-catalog-title">Каталог запчастей</h1>

        <div className="parts-catalog__controls">
          <SearchInput
            className="parts-catalog__search"
            placeholder="Поиск по названию, артикулу..."
          />

          <div className="parts-catalog__page-size">
            <span>На странице:</span>
            <Select
              aria-label="Карточек на странице"
              value={pageSize}
              onChange={(event) => setPageSize(event.target.value)}
              options={[
                { value: '15', label: '15' },
                { value: '25', label: '25' },
                { value: '40', label: '40' },
                { value: '50', label: '50' },
              ]}
            />
          </div>
        </div>
      </div>

      <div className="parts-catalog__content">
        <ProductTable />
      </div>
    </section>
  );
};

export default PartsCatalog;
