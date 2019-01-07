import AddCategoryDTO from '../Domain/Dtos/Categories/AddCategoryDTO';
import Category from '../Domain/Models/Category';

interface ICategoryService {
    addCategory(newCategory: AddCategoryDTO): Promise<any>;
    setPostCategory(postId: number, categoryId: number): Promise<any>;
    getPostCategories(): Promise<Category[]>;
}

export default ICategoryService;