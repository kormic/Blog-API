import AddCategoryDTO from '../Domain/Dtos/Categories/AddCategoryDTO';
import Category from '../Domain/Models/Category';

interface ICategoryRepository {
    addCategory(newCategory: AddCategoryDTO): Promise<any>;
    setPostCategory(postId: number, categoryId: number): Promise<any>;
    getPostCategories(): Promise<Category[]>;
}

export default ICategoryRepository;