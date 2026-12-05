import type { Category, Vehicle } from '@/Widgets/aside/model/types.ts';

export interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
  description: string;
  position: string | null;
  images: string[];
  categories: Category[];
  cars: Vehicle[];
}
