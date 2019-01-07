import Category from '../models/domain/Category';
import AddCategoryDTO from '../Domain/Dtos/Categories/AddCategoryDTO';

interface ICategoryService {
    addCategory(newCategory: AddCategoryDTO): Promise<any>;
    setPostCategory(postId: number, categoryId: number): Promise<any>;
    getPostCategories(): Promise<Category[]>;
}

export default ICategoryService;