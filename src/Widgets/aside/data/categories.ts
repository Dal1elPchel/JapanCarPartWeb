export interface Category {
  id: number;
  name: string;
  parentCategoryId: number | null;
}

export const categories: Category[] = [
  { id: 1, name: 'Кузовные детали', parentCategoryId: null },
  { id: 2, name: 'Оптика', parentCategoryId: null },
  { id: 3, name: 'Двигатели', parentCategoryId: null },
];
