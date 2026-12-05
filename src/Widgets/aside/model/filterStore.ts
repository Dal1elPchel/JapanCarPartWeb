import { create } from 'zustand';

import type { FilterData, PriceRange } from './types.ts';
import { MAX_PRICE } from './types.ts';

interface FilterStore extends FilterData {
  setSelectedBrand: (brand: string) => void;
  setSelectedModel: (model: string) => void;
  setSelectedCategories: (categoryIds: number[]) => void;
  clearCategories: () => void;
  setPrice: (price: PriceRange) => void;
  setInStock: (inStock: boolean) => void;
  resetFilters: () => void;
}

const initialFilterData: FilterData = {
  selectedBrand: '',
  selectedModel: '',
  selectedCategories: [],
  price: { min: 0, max: MAX_PRICE },
  inStock: false,
};

export const useFilterStore = create<FilterStore>((set) => ({
  ...initialFilterData,

  setSelectedBrand: (brand) => {
    set({ selectedBrand: brand, selectedModel: '' });
  },

  setSelectedModel: (model) => {
    set({ selectedModel: model });
  },

  clearCategories: () => set({ selectedCategories: [] }),

  setSelectedCategories: (categoryIds) => {
    set({ selectedCategories: [...new Set(categoryIds)] });
  },

  setPrice: (price) => {
    if (!Number.isFinite(price.min) || !Number.isFinite(price.max)) return;

    const min = Math.max(0, Math.min(price.min, MAX_PRICE));
    const max = Math.min(MAX_PRICE, Math.max(price.max, min));
    set({ price: { min, max } });
  },

  setInStock: (inStock) => set({ inStock }),

  resetFilters: () => set({ ...initialFilterData, selectedCategories: [] }),
}));
