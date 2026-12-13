import { useEffect, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { useGetAllProducts } from '@/Entities/Product/index.ts';
import { useFilterStore } from '@/Widgets/aside/model/filterStore.ts';
import { MAX_PRICE } from '@/Widgets/aside/model/types.ts';
import { Aside } from '@/Widgets/aside/index.ts';
import { PartsCatalog } from '@/Widgets/PartsCatalog/index.ts';
import styles from './HomePage.module.scss';

const HomePage = () => {
  const [pageSize, setPageSize] = useState(20);
  const [pagination, setPagination] = useState({ page: 1, context: '' });
  const filters = useFilterStore(
    useShallow((state) => ({
      searchName: state.searchName,
      selectedBrand: state.selectedBrand,
      selectedModel: state.selectedModel,
      selectedCategories: state.selectedCategories,
      price: state.price,
      setSearchName: state.setSearchName,
    })),
  );
  const [debouncedSearch, setDebouncedSearch] = useState(filters.searchName.trim());

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(filters.searchName.trim());
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [filters.searchName]);

  const paginationContext = JSON.stringify([
    pageSize,
    debouncedSearch,
    filters.selectedBrand,
    filters.selectedModel,
    filters.selectedCategories,
    filters.price,
  ]);
  const currentPage = pagination.context === paginationContext ? pagination.page : 1;
  const requestParams = {
    Page: currentPage,
    PageSize: pageSize,
    ...(filters.selectedBrand ? { Brand: filters.selectedBrand } : {}),
    ...(filters.selectedModel ? { Model: filters.selectedModel } : {}),
    ...(filters.selectedCategories.length > 0 ? { CategoryIds: filters.selectedCategories } : {}),
    ...(filters.price.min > 0 ? { MinPrice: filters.price.min } : {}),
    ...(filters.price.max < MAX_PRICE ? { MaxPrice: filters.price.max } : {}),
    ...(debouncedSearch ? { Name: debouncedSearch } : {}),
  };
  const productQuery = useGetAllProducts(requestParams);
  const products = productQuery.data?.items ?? [];
  const pageCount = Math.ceil((productQuery.data?.total ?? 0) / pageSize);

  useEffect(() => {
    if (pagination.context !== paginationContext) {
      setPagination({ page: 1, context: paginationContext });
    }
  }, [pagination.context, paginationContext]);

  const handlePageChange = (page: number) => {
    setPagination({ page, context: paginationContext });
    scrollToTop();
  };

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
  };

  const scrollToTop = () => {
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';

    window.scrollTo({ top: 0, behavior });
  };

  return (
    <main className={styles.homePage}>
      <Aside />
      <PartsCatalog
        products={products}
        searchName={filters.searchName}
        currentPage={currentPage}
        pageSize={pageSize}
        pageCount={pageCount}
        isLoading={productQuery.isPending || productQuery.isPlaceholderData}
        isError={productQuery.isError}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        onSearchChange={filters.setSearchName}
        onScrollToTop={scrollToTop}
      />
    </main>
  );
};

export default HomePage;
