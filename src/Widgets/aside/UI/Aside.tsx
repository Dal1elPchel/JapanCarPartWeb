import { useState } from 'react';
import type { ReactNode } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { CarFront, ChevronDown, CircleDollarSign, RotateCcw, Shapes } from 'lucide-react';

import { Button, Checkbox, Select, TextField } from '@/Shared/UI/index.ts';
import { useCarList, useCategoryList } from '../model/filterQueries.ts';
import { useFilterStore } from '../model/filterStore.ts';
import { MAX_PRICE } from '../model/types.ts';
import type { Category } from '../model/types.ts';
import styles from './Aside.module.scss';

const Aside = () => {
  const [isCategoriesExpanded, setIsCategoriesExpanded] = useState(true);
  const filters = useFilterStore(
    useShallow((state) => ({
      selectedBrand: state.selectedBrand,
      selectedModel: state.selectedModel,
      selectedCategories: state.selectedCategories,
      price: state.price,
      setSelectedBrand: state.setSelectedBrand,
      setSelectedModel: state.setSelectedModel,
      setSelectedCategories: state.setSelectedCategories,
      clearCategories: state.clearCategories,
      setPrice: state.setPrice,
      resetFilters: state.resetFilters,
    })),
  );
  const carQuery = useCarList();
  const categoryQuery = useCategoryList();
  const vehicles = carQuery.data ?? [];
  const categories = categoryQuery.data ?? [];
  const rootCategories = categories.filter(
    (category) =>
      category.parentCategoryId === null ||
      !categories.some((parent) => parent.id === category.parentCategoryId),
  );
  const brands = [...new Set(vehicles.map((vehicle) => vehicle.brand))];
  const models = [
    ...new Set(
      vehicles
        .filter((vehicle) => vehicle.brand === filters.selectedBrand)
        .map((vehicle) => vehicle.model),
    ),
  ];
  const hasSelectedFilters =
    filters.selectedBrand !== '' ||
    filters.selectedModel !== '' ||
    filters.selectedCategories.length > 0 ||
    filters.price.min > 0 ||
    filters.price.max < MAX_PRICE;

  const renderCategory = (category: Category): ReactNode => {
    const subcategories = categories.filter((item) => item.parentCategoryId === category.id);

    return (
      <div className={styles.filtersSidebarCategory} key={category.id}>
        <Checkbox
          label={category.name}
          checked={filters.selectedCategories.includes(category.id)}
          disabled={categoryQuery.isError || !isCategoriesExpanded}
          onChange={() => toggleCategory(category)}
        />
        {subcategories.length > 0 && (
          <div className={styles.filtersSidebarSubcategories}>
            {subcategories.map((subcategory) => renderCategory(subcategory))}
          </div>
        )}
      </div>
    );
  };

  const toggleCategory = (category: Category) => {
    const nextSelectedCategories = new Set(filters.selectedCategories);
    const descendants = (parentId: number): number[] => {
      const children = categories.filter((item) => item.parentCategoryId === parentId);

      return children.flatMap((child) => [child.id, ...descendants(child.id)]);
    };
    const categoryTreeIds = [category.id, ...descendants(category.id)];

    if (nextSelectedCategories.has(category.id)) {
      categoryTreeIds.forEach((id) => nextSelectedCategories.delete(id));
    } else {
      categoryTreeIds.forEach((id) => nextSelectedCategories.add(id));
    }

    let parentId = category.parentCategoryId;

    while (parentId !== null) {
      const parent = categories.find((item) => item.id === parentId);
      const siblings = categories.filter((item) => item.parentCategoryId === parentId);
      const areAllChildrenSelected = siblings.every((item) => nextSelectedCategories.has(item.id));

      if (areAllChildrenSelected) {
        nextSelectedCategories.add(parentId);
      } else {
        nextSelectedCategories.delete(parentId);
      }

      parentId = parent?.parentCategoryId ?? null;
    }

    filters.setSelectedCategories([...nextSelectedCategories]);
  };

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
              disabled={carQuery.isPending || carQuery.isError}
              onChange={(event) => filters.setSelectedBrand(event.target.value)}
              options={brands.map((brand) => ({ value: brand, label: brand }))}
            />

            <Select
              label="Модель"
              value={filters.selectedModel}
              disabled={!filters.selectedBrand || carQuery.isPending || carQuery.isError}
              onChange={(event) => filters.setSelectedModel(event.target.value)}
              options={models.map((model) => ({ value: model, label: model }))}
            />

            {carQuery.isError && (
              <p className={styles.filtersSidebarStatus}>
                Не удалось загрузить список автомобилей.
              </p>
            )}
          </div>
        </section>

        <section className={styles.filtersSidebarSection}>
          <h2 className={styles.filtersSidebarTitle}>
            <button
              className={styles.filtersSidebarAccordionButton}
              type="button"
              aria-expanded={isCategoriesExpanded}
              aria-controls="aside-categories-list"
              onClick={() => setIsCategoriesExpanded((expanded) => !expanded)}
            >
              <Shapes aria-hidden="true" />
              <span>Категории</span>
              <ChevronDown
                className={`${styles.filtersSidebarAccordionIcon} ${
                  isCategoriesExpanded ? styles.filtersSidebarAccordionIconExpanded : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </h2>

          <div
            className={`${styles.filtersSidebarAccordion} ${
              isCategoriesExpanded ? styles.filtersSidebarAccordionExpanded : ''
            }`}
            id="aside-categories-list"
            aria-hidden={!isCategoriesExpanded}
          >
            <div className={styles.filtersSidebarAccordionContent}>
              <div className={styles.filtersSidebarCategories}>
                {categoryQuery.isPending && (
                  <p className={styles.filtersSidebarStatus}>Загрузка категорий...</p>
                )}
                {categoryQuery.isError && (
                  <p className={styles.filtersSidebarStatus}>Не удалось загрузить категории.</p>
                )}
                {rootCategories.map(renderCategory)}
                {filters.selectedCategories.length > 0 && (
                  <Button
                    className={styles.filtersSidebarClearCategories}
                    type="button"
                    onClick={filters.clearCategories}
                  >
                    Сбросить категории
                  </Button>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.filtersSidebarSection}>
          <h2 className={styles.filtersSidebarTitle}>
            <CircleDollarSign aria-hidden="true" />
            Цена, ₽
          </h2>

          <div className={styles.filtersSidebarPriceFields}>
            <TextField
              className={styles.filtersSidebarPriceField}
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
              className={styles.filtersSidebarPriceField}
              label="До"
              aria-label="Максимальная цена"
              type="number"
              min={filters.price.min}
              max={MAX_PRICE}
              placeholder={MAX_PRICE.toLocaleString('ru-RU')}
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

        <Button
          className={styles.filtersSidebarClearButton}
          type="button"
          disabled={!hasSelectedFilters}
          icon={<RotateCcw aria-hidden="true" />}
          onClick={filters.resetFilters}
        >
          Очистить фильтры
        </Button>
      </div>
    </aside>
  );
};

export default Aside;
