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
  searchName: string;
  selectedBrand: string;
  selectedModel: string;
  selectedCategories: number[];
  price: PriceRange;
}

export const MAX_PRICE = 300000;
