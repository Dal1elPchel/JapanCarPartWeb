import { HttpClient } from '@/Shared/api/index.ts';
import type { Category, Vehicle } from '../model/types.ts';

export const getCars = () => HttpClient.get<Vehicle[]>('api/cars');

export const getCategories = () => HttpClient.get<Category[]>('api/categories');
