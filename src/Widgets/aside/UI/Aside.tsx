import { CarFront, CircleDollarSign, PackageCheck, Shapes } from 'lucide-react';

import { Checkbox, Select, TextField } from '../../../Shared/UI/index.ts';
import { MAX_PRICE } from '../data/FilterData.ts';
import { useFilterStore } from '../filterStore/filterStore.ts';
import styles from './Aside.module.scss';

const Aside = () => {
  const filters = useFilterStore();
  const availableModels = [
    ...new Set(
      filters.models
        .filter((vehicle) => vehicle.brand === filters.selectedBrand)
        .map((vehicle) => vehicle.model),
    ),
  ];
  const updateMinPrice = (value: number) => {
    filters.setPrice({
      min: Math.min(Math.max(value, 0), filters.price.max),
      max: filters.price.max,
    });
  };
  const updateMaxPrice = (value: number) => {
    filters.setPrice({
      min: filters.price.min,
      max: Math.max(Math.min(value, MAX_PRICE), filters.price.min),
    });
  };

  return (
    <aside className={styles.filtersSidebar} aria-label="Фильтры каталога">
      <div className={styles.filtersSidebarPanel}>
        <section className={styles.filtersSidebarSection}>
          <h2 className={styles.filtersSidebarTitle}>
            <CarFront aria-hidden="true" />
            Подбор по автомобилю
          </h2>

          <div className={styles.filtersSidebarFields}>
            <Select
              label="Марка"
              value={filters.selectedBrand}
              onChange={(event) => filters.setSelectedBrand(event.target.value)}
              options={filters.brands.map((brand) => ({ value: brand, label: brand }))}
            />

            <Select
              label="Модель"
              value={filters.selectedModel}
              disabled={!filters.selectedBrand}
              onChange={(event) => filters.setSelectedModel(event.target.value)}
              options={availableModels.map((model) => ({ value: model, label: model }))}
            />
          </div>
        </section>

        <section className={styles.filtersSidebarSection}>
          <h2 className={styles.filtersSidebarTitle}>
            <Shapes aria-hidden="true" />
            Категории
          </h2>

          <div className={styles.filtersSidebarCategories}>
            {filters.categories.map((category) => (
              <Checkbox
                key={category}
                label={category}
                checked={filters.selectedCategories.includes(category)}
                onChange={() => filters.toggleCategory(category)}
              />
            ))}
          </div>
        </section>

        <section className={styles.filtersSidebarSection}>
          <h2 className={styles.filtersSidebarTitle}>
            <CircleDollarSign aria-hidden="true" />
            Цена, ₽
          </h2>

          <div className={styles.filtersSidebarPriceFields}>
            <TextField
              label="От"
              aria-label="Минимальная цена"
              type="number"
              min={0}
              max={filters.price.max}
              placeholder="0"
              value={filters.price.min || ''}
              onChange={(event) => {
                const value = event.currentTarget.valueAsNumber;
                updateMinPrice(Number.isNaN(value) ? 0 : value);
              }}
            />
            <TextField
              label="До"
              aria-label="Максимальная цена"
              type="number"
              min={filters.price.min}
              max={MAX_PRICE}
              placeholder="100 000"
              value={filters.price.max === MAX_PRICE ? '' : filters.price.max}
              onChange={(event) => {
                const value = event.currentTarget.valueAsNumber;
                updateMaxPrice(Number.isNaN(value) ? MAX_PRICE : value);
              }}
            />
          </div>

          <div className={styles.filtersSidebarRange}>
            <input
              aria-label="Минимальная цена диапазона"
              type="range"
              min={0}
              max={MAX_PRICE}
              step={500}
              value={filters.price.min}
              onChange={(event) => updateMinPrice(Number(event.target.value))}
            />
            <input
              aria-label="Максимальная цена диапазона"
              type="range"
              min={0}
              max={MAX_PRICE}
              step={500}
              value={filters.price.max}
              onChange={(event) => updateMaxPrice(Number(event.target.value))}
            />
          </div>
        </section>

        <section className={`${styles.filtersSidebarSection} ${styles.filtersSidebarSectionLast}`}>
          <h2 className={styles.filtersSidebarTitle}>
            <PackageCheck aria-hidden="true" />
            Наличие
          </h2>
          <Checkbox
            label="В наличии"
            checked={filters.inStock}
            onChange={(event) => filters.setInStock(event.target.checked)}
          />
        </section>
      </div>
    </aside>
  );
};

export default Aside;
