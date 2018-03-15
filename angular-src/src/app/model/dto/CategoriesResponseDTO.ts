import { Category } from '../domain/Category';

export interface CategoriesResponseDTO {
    success: boolean,
    categories: Category[]
}