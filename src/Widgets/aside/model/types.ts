export interface Vehicle {
  id: number;
  brand: string;
  model: string;
  engine: string;
}

export interface Category {
  id: number;
  name: string;
  parentCategoryId: number | null;
}

export interface PriceRange {
  min: number;
  max: number;
}

export interface FilterData {
  selectedBrand: string;
  selectedModel: string;
  selectedCategories: number[];
  price: PriceRange;
  inStock: boolean;
}

export const MAX_PRICE = 300000;
