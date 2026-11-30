export interface Car {
  id: number;
  brand: string;
  model: string;
  engine: string;
}

export const cars: Car[] = [
  { id: 3, brand: 'Toyota', model: 'Almera', engine: '1.5 л' },
  { id: 1, brand: 'Toyota', model: 'Carina', engine: '1.5 л' },
  { id: 2, brand: 'Toyota', model: 'Corona', engine: '1.8 л' },
];
