export type FilterCategory = 'Кузовные детали' | 'Оптика' | 'Двигатели';

export interface Vehicle {
  id: number;
  brand: string;
  model: string;
  engine: string;
}

export interface PriceRange {
  min: number;
  max: number;
}

export interface FilterData {
  brands: string[];
  selectedBrand: string;
  models: Vehicle[];
  selectedModel: string;
  categories: FilterCategory[];
  selectedCategories: FilterCategory[];
  price: PriceRange;
  inStock: boolean;
}

export const MAX_PRICE = 100000;
