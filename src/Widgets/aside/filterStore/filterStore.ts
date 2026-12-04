import { create } from 'zustand';

import type { FilterCategory, FilterData, PriceRange } from '../data/FilterData.ts';
import { MAX_PRICE } from '../data/FilterData.ts';
import { mockVehicles } from '../data/mockVehicles.ts';

interface FilterStore extends FilterData {
  setSelectedBrand: (brand: string) => void;
  setSelectedModel: (model: string) => void;
  toggleCategory: (category: FilterCategory) => void;
  setPrice: (price: PriceRange) => void;
  setInStock: (inStock: boolean) => void;
}

const initialFilterData: FilterData = {
  brands: [...new Set(mockVehicles.map((vehicle) => vehicle.brand))],
  selectedBrand: '',
  models: mockVehicles,
  selectedModel: '',
  categories: ['Кузовные детали', 'Оптика', 'Двигатели'],
  selectedCategories: [],
  price: { min: 0, max: MAX_PRICE },
  inStock: false,
};

export const useFilterStore = create<FilterStore>((set, get) => ({
  ...initialFilterData,

  setSelectedBrand: (brand) => {
    const isKnownBrand = get().brands.includes(brand);
    set({ selectedBrand: isKnownBrand ? brand : '', selectedModel: '' });
  },

  setSelectedModel: (model) => {
    const { selectedBrand, models } = get();
    const isAvailableModel = models.some(
      (vehicle) => vehicle.brand === selectedBrand && vehicle.model === model,
    );

    set({ selectedModel: isAvailableModel ? model : '' });
  },

  toggleCategory: (category) => {
    const { categories, selectedCategories } = get();
    if (!categories.includes(category)) return;

    set({
      selectedCategories: selectedCategories.includes(category)
        ? selectedCategories.filter((selected) => selected !== category)
        : [...selectedCategories, category],
    });
  },

  setPrice: (price) => {
    if (!Number.isFinite(price.min) || !Number.isFinite(price.max)) return;

    const min = Math.max(0, Math.min(price.min, MAX_PRICE));
    const max = Math.min(MAX_PRICE, Math.max(price.max, min));
    set({ price: { min, max } });
  },

  setInStock: (inStock) => set({ inStock }),
}));
